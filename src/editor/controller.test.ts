import { describe, test, expect, vi, afterEach } from "vitest";
import { DOCUMENT_VERSION, emptyDocument, parseProject, type Doc } from "../model/project";
vi.mock("./core", () => ({
  Core: class {
    document = emptyDocument();
    revision = 0;
    past: Doc[] = [];
    future: Doc[] = [];
    async request(op: string, revision: number, next?: Doc) {
      if (revision !== this.revision) throw Error("Stale revision");
      if (op === "preview") return { document: next, revision: this.revision };
      if (op === "commit" || op === "load") {
        parseProject(JSON.stringify(next));
        if (JSON.stringify(next) !== JSON.stringify(this.document)) {
          this.past.push(this.document);
          this.document = next!;
          this.future = [];
          this.revision++;
        }
      }
      if (op === "undo" && this.past.length) {
        this.future.push(this.document);
        this.document = this.past.pop()!;
        this.revision++;
      }
      if (op === "redo" && this.future.length) {
        this.past.push(this.document);
        this.document = this.future.pop()!;
        this.revision++;
      }
      return {
        document: this.document,
        revision: this.revision,
        canUndo: !!this.past.length,
        canRedo: !!this.future.length,
      };
    }
  },
}));
vi.mock("./persistence", () => ({
  ProjectFiles: class {},
  recovery: vi.fn(async () => undefined),
  conflictCopyName: (name: string) => `copy of ${name}`,
}));
import { Controller } from "./controller";
import type { TransformTool } from "./toolSessions";
import { worldPoints } from "../model/geometry";
function editor() {
  const e = new Controller();
  e.ready = true;
  e.grid = false;
  e.objects = false;
  return e;
}
/** Open a transform session directly, without the selection checks of activateTransform. */
function openTransform(e: Controller, tool: TransformTool) {
  e.transform = { tool, original: e.document, draft: null, numericBasis: null, mirror: { axis: null, line: null, hover: null } };
}
afterEach(() => vi.useRealTimers());
test("a competing commit cancels Offset and preserves the property edit", async () => {
  const e=editor();
  const shape={id:"piece",name:"Piece",kind:"rectangle" as const,points:[{x:0,y:0},{x:80,y:40}],radius:0,rotation:0};
  await e.commit({...emptyDocument(),shapes:[shape]});
  e.selected=[shape.id];
  e.activateOffset();
  await e.commit({...e.document,shapes:[{...shape,name:"Edited"}]});
  await e.applyOffset();
  expect(e.offsetActive).toBe(false);
  expect(e.document.shapes).toHaveLength(1);
  expect(e.document.shapes[0].name).toBe("Edited");
});
test("Offset previews copies, commits one undo step, and leaves the source unchanged", async () => {
  const e = editor();
  const shape = { id: "piece", name: "Piece", kind: "rectangle" as const,
    points: [{x:0,y:0},{x:80,y:40}], radius:0, rotation:0 };
  await e.commit({ ...emptyDocument(), shapes: [shape] });
  e.selected = [shape.id];
  e.activateOffset();
  expect(e.offsetActive).toBe(true);
  expect(e.preview?.shapes).toHaveLength(2);
  e.setOffsetDistance(-3);
  expect(e.offset?.error).toBe("");
  expect(e.preview?.shapes[1].points[0]).toEqual({x:3,y:3});
  e.setOffsetDistance(-30);
  expect(e.offset?.draft).toBeNull();
  expect(e.offset?.error).toMatch(/Piece:/);
  e.setOffsetDistance(-3);
  await e.applyOffset();
  expect(e.document.shapes).toHaveLength(2);
  expect(e.document.shapes[0]).toEqual(shape);
  expect(e.selected).toEqual([e.document.shapes[1].id]);
  expect(e.canUndo).toBe(true);
  await e.transact("undo");
  expect(e.document.shapes).toHaveLength(1);
});
test("Offset cancel and unsupported selections make no document changes", () => {
  const e = editor();
  const line = { id: "line", name: "Line", kind: "line" as const,
    points: [{x:0,y:0},{x:20,y:0}], radius:0, rotation:0 };
  e.document = { ...emptyDocument(), shapes: [line] };
  e.selected = [line.id];
  e.activateOffset();
  e.cancel();
  expect(e.document.shapes).toEqual([line]);
  expect(e.preview).toBeNull();
  e.document.shapes.push({ ...line, id: "text", kind: "text", text: "T", fontSize: 10 });
  e.selected = [line.id, "text"];
  expect(e.canOffset).toBe(false);
});
test("Offset does not copy or alter stitching on its source", async () => {
  const { stitchEdges, insideStitchSide } = await import("../model/stitchGeometry");
  const { defaultStitchSettings } = await import("../model/stitch");
  const e = editor();
  const shape = { id: "piece", name: "Piece", kind: "rectangle" as const,
    points: [{x:0,y:0},{x:80,y:40}], radius:0, rotation:0 };
  const group = { id: "stitches", shapeId: shape.id,
    edges: [stitchEdges(shape)[0].key], side: insideStitchSide(shape),
    closed: false, settings: { ...defaultStitchSettings } };
  await e.commit({ ...emptyDocument(), shapes: [shape], stitchGroups: [group] });
  e.selected = [shape.id];
  e.activateOffset();
  await e.applyOffset();
  expect(e.document.stitchGroups).toEqual([group]);
  expect(e.document.shapes[0]).toEqual(shape);
  expect(e.document.shapes[1].id).not.toBe(group.shapeId);
});
test("Offset copies multiple objects beside their sources in the object tree", async () => {
  const e = editor();
  const shapes = ["a", "b"].map((id, index) => ({ id, name: id, kind: "rectangle" as const,
    points: [{x:index * 100,y:0},{x:index * 100 + 80,y:40}], radius:0, rotation:0 }));
  await e.commit({ ...emptyDocument(), shapes,
    objectTree: [{ kind: "group", id: "folder", name: "Folder", children: [{kind:"object",id:"a"}] }, {kind:"object",id:"b"}] });
  e.selected = ["a", "b"];
  e.activateOffset();
  await e.applyOffset();
  expect(e.document.shapes).toHaveLength(4);
  expect(e.selected).toHaveLength(2);
  expect(e.tree[0]).toMatchObject({kind:"group", children:[{kind:"object"},{kind:"object",id:"a"}]});
  if (e.tree[0].kind !== "group") throw Error("Expected group");
  expect(e.selected).toContain(e.tree[0].children[0].id);
  expect(e.tree[1]).toMatchObject({kind:"object"});
  expect(e.selected).toContain(e.tree[1].id);
  expect(e.tree[2]).toEqual({kind:"object",id:"b"});
});
test("dragging an offset preview changes the shared distance and release keeps it pending", async () => {
  const e = editor();
  const shapes = [0, 100].map((x, i) => ({ id: `piece-${i}`, name: `Piece ${i}`, kind: "rectangle" as const,
    points: [{x,y:0},{x:x+80,y:40}], radius:0, rotation:0 }));
  await e.commit({ ...emptyDocument(), shapes });
  e.selected = shapes.map(s => s.id);
  e.activateOffset();
  const start = e.screen({x:40,y:-3}), end = e.screen({x:40,y:-7});
  e.pointerDown(start, 0, false, false);
  e.pointerMove(end, false);
  e.pointerUp(end);
  expect(e.offsetDistance).toBeCloseTo(7);
  expect(e.offset?.draft?.shapes).toHaveLength(4);
  expect(e.document.shapes).toHaveLength(2);
  e.pointerDown(e.screen({x:40,y:-7}), 0, false, false);
  e.pointerMove(e.screen({x:40,y:-9}), false);
  e.pauseGesture();
  expect(e.offsetDistance).toBeCloseTo(7);
  await e.applyOffset();
  expect(e.document.shapes).toHaveLength(4);
});
test("offset drag follows grid snapping and Alt bypasses it", async () => {
  const e = editor();
  e.grid = true; e.gridSize = 5;
  const shape = { id:"piece", name:"Piece", kind:"rectangle" as const,
    points:[{x:0,y:0},{x:80,y:40}], radius:0, rotation:0 };
  await e.commit({ ...emptyDocument(), shapes:[shape] });
  e.selected = [shape.id]; e.activateOffset();
  const start = e.screen({x:40,y:-3}), end = e.screen({x:40,y:-6});
  e.pointerDown(start,0,false,false); e.pointerMove(end,false); e.pointerUp(end);
  expect(e.offsetDistance).toBeCloseTo(5);
  e.pointerDown(e.screen({x:40,y:-5}),0,false,false);
  e.pointerMove(e.screen({x:40,y:-6}),true);
  e.pointerUp(e.screen({x:40,y:-6}),true);
  expect(e.offsetDistance).toBeCloseTo(6);
});
test("cancel discards drawing and transforms without document changes", () => {
  const e = editor();
  e.setTool("rectangle");
  e.pointerDown({ x: 100, y: 100 }, 0, false, false);
  e.pointerUp();
  expect(e.pending).toHaveLength(1);
  e.cancel();
  expect(e.pending).toHaveLength(0);
  expect(e.document.shapes).toHaveLength(0);
  expect(e.canUndo).toBe(false);
});
test("one drawing gesture creates one transaction", async () => {
  vi.useFakeTimers();
  const e = editor();
  e.setTool("rectangle");
  e.pointerDown({ x: 100, y: 100 }, 0, false, false);
  e.pointerUp();
  e.pointerDown({ x: 400, y: 310 }, 0, false, false);
  e.pointerUp();
  await vi.waitFor(() => expect(e.document.shapes).toHaveLength(1));
  expect(e.revision).toBe(1);
  await e.transact("undo");
  expect(e.document.shapes).toHaveLength(0);
});
test("invalid geometry is not committed", async () => {
  const e = editor();
  e.setTool("rectangle");
  e.finish([
    { x: 0, y: 0 },
    { x: 0, y: 10 },
  ]);
  await Promise.resolve();
  expect(e.revision).toBe(0);
  expect(e.message).toContain("positive");
});
test("snapping uses screen-space tolerance and alt override", () => {
  const e = editor();
  e.grid = true;
  e.zoom = 3;
  expect(e.snap({ x: 0.3, y: 0.2 })).toEqual({ x: 0, y: 0 });
  expect(e.snap({ x: 0.3, y: 0.2 }, true)).toEqual({ x: 0.3, y: 0.2 });
  e.grid = false;
  e.objects = true;
  e.document = {
    version: 5,
    shapes: [
      {
        id: "a",
        name: "line",
        kind: "line",
        points: [
          { x: 10, y: 10 },
          { x: 20, y: 20 },
        ],
        rotation: 0,
        radius: 0,
      },
    ],
  };
  expect(e.snap({ x: 10.2, y: 10.2 })).toEqual({ x: 10, y: 10 });
});
test("cursor anchored zoom preserves world coordinates", () => {
  const e = editor(),
    pixel = { x: 200, y: 300 },
    before = e.world(pixel);
  e.wheel(pixel, 0, -100, true);
  expect(e.world(pixel).x).toBeCloseTo(before.x);
  expect(e.world(pixel).y).toBeCloseTo(before.y);
});
const shape = {
  id: "a",
  name: "Rectangle",
  kind: "rectangle" as const,
  points: [
    { x: 0, y: 0 },
    { x: 40, y: 30 },
  ],
  radius: 0,
  rotation: 0,
};
const click = (e: Controller, p: { x: number; y: number }) => {
  e.pointerDown(p, 0, false, false);
  e.pointerUp(p);
};
test("drag places a sticky rectangle and initial polyline drag ends a line", async () => {
  const e = editor();
  e.setMode("rectangle");
  e.pointerDown({ x: 100, y: 120 }, 0, false, false);
  e.pointerMove({ x: 200, y: 220 }, false);
  e.pointerUp({ x: 200, y: 220 });
  await e.transactionQueue;
  expect(e.document.shapes).toHaveLength(1);
  expect(e.mode).toBe("rectangle");
  e.setMode("polyline");
  e.pointerDown({ x: 300, y: 320 }, 0, false, false);
  e.pointerMove({ x: 400, y: 420 }, false);
  e.pointerUp({ x: 400, y: 420 });
  await e.transactionQueue;
  expect(e.document.shapes).toHaveLength(2);
  expect(e.pending).toHaveLength(0);
  expect(e.document.shapes[1].points).toHaveLength(2);
});
test.each(["polyline", "curve", "control-curve"] as const)(
  "%s double click adds no closing anchors and rejects short paths",
  async (mode) => {
    vi.useFakeTimers();
    const e = editor();
    e.setMode(mode);
    e.pendingHandles = Array.from({ length: 3 }, () => ({
      incoming: { x: -5, y: -10 },
      outgoing: { x: 5, y: 10 },
    }));
    e.pending = [
      { x: 0, y: 0 },
      { x: 20, y: 0 },
      { x: 20, y: 20 },
    ];
    click(e, { x: 200, y: 200 });
    e.polylineClick(1);
    click(e, { x: 200, y: 200 });
    e.polylineClick(2);
    await e.transactionQueue;
    expect(e.document.shapes[0].points).toEqual([
      { x: 0, y: 0 },
      { x: 20, y: 0 },
      { x: 20, y: 20 },
      { x: 0, y: 0 },
    ]);
    if (mode === "control-curve") {
      expect(e.document.shapes[0].handles).toHaveLength(4);
      expect(e.document.shapes[0].handles![3]).toEqual(
        e.document.shapes[0].handles![0],
      );
    }
    expect(e.pending).toHaveLength(0);
    e.pending = [
      { x: 0, y: 0 },
      { x: 20, y: 0 },
    ];
    click(e, { x: 300, y: 200 });
    e.polylineClick(1);
    click(e, { x: 300, y: 200 });
    e.polylineClick(2);
    expect(e.pending).toHaveLength(2);
    expect(e.message).toContain("three anchors");
  },
);
test("right click flushes last anchor without appending cursor", async () => {
  vi.useFakeTimers();
  const e = editor();
  e.setMode("polyline");
  e.pending = [{ x: 0, y: 0 }];
  click(e, { x: 140, y: 100 });
  e.pointerMove({ x: 300, y: 300 }, false);
  e.pointerDown({ x: 300, y: 300 }, 2, false, false);
  await e.transactionQueue;
  expect(e.document.shapes[0].points).toEqual([
    { x: 0, y: 0 },
    { x: 20, y: 0 },
  ]);
});
test("Shift polyline constraint survives grid snapping", () => {
  const e = editor();
  e.grid = true;
  e.setMode("polyline");
  e.pending = [{ x: 0.2, y: 0.3 }];
  e.pointerMove(e.screen({ x: 10, y: 8 }), false, false, true);
  expect(e.cursor.x - 0.2).toBeCloseTo(e.cursor.y - 0.3);
});
test("Ctrl interior selection and geometric crossing marquee", () => {
  const e = editor();
  e.document = { version: 5, shapes: [shape] };
  const p = e.screen({ x: 20, y: 15 });
  e.pointerDown(p, 0, false, false);
  e.pointerUp();
  expect(e.selected).toEqual([]);
  e.pointerDown(p, 0, false, false, true);
  e.pointerUp();
  expect(e.selected).toEqual(["a"]);
  e.selected = [];
  e.pointerDown(e.screen({ x: -10, y: -10 }), 0, false, false, true);
  e.pointerMove(e.screen({ x: 5, y: 5 }), false, true);
  e.pointerUp(undefined, false, false, true);
  expect(e.selected).toEqual(["a"]);
});
test.each([
  [false, false, false, 13],
  [false, true, false, 10],
  [false, false, true, 15],
  [true, true, true, 13.2],
])(
  "rotation quantization and one commit",
  async (alt, ctrl, shift, expected) => {
    const e = editor();
    e.document = { version: 5, shapes: [shape] };
    e.selected = ["a"];
    e.activateTransform("rotate");
    const handle = e.handles().find((h) => h.kind === "rotate")!,
      pivot = { x: 20, y: 15 },
      startAngle = Math.atan2(
        handle.point.y - pivot.y,
        handle.point.x - pivot.x,
      ),
      r = 50,
      t = startAngle + (13.2 * Math.PI) / 180;
    e.pointerDown(e.screen(handle.point), 0, false, false);
    e.pointerMove(
      e.screen({ x: pivot.x + r * Math.cos(t), y: pivot.y + r * Math.sin(t) }),
      alt,
      ctrl,
      shift,
    );
    expect(e.preview!.shapes[0].rotation).toBeCloseTo(expected);
    e.pointerUp();
    expect(e.revision).toBe(0);
    await e.applyTransform();
    await e.transactionQueue;
    expect(e.revision).toBe(1);
  },
);
test("live property changes commit once, cancel restores, queued fields retain latest changes", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.beginProperty();
  await e.edit("a", { rotation: 10 });
  await e.edit("a", { rotation: 20 });
  expect(e.document.shapes[0].rotation).toBe(0);
  expect(e.preview!.shapes[0].rotation).toBe(20);
  await e.finishProperty();
  expect(e.revision).toBe(2);
  await e.transact("undo");
  expect(e.document.shapes[0].rotation).toBe(0);
  e.beginProperty();
  await e.edit("a", { rotation: 40 });
  await e.finishProperty(true);
  expect(e.document.shapes[0].rotation).toBe(0);
  expect(e.preview).toBeNull();
  e.beginProperty();
  await e.edit("a", { rotation: 50 });
  const first = e.finishProperty();
  e.beginProperty();
  await e.edit("a", { name: "Next" });
  await e.finishProperty();
  await first;
  expect(e.document.shapes[0].rotation).toBe(50);
  expect(e.document.shapes[0].name).toBe("Next");
});
test("configured grid and outline snap use actual geometry", () => {
  const e = editor();
  e.grid = true;
  e.gridSize = 10;
  expect(e.snap({ x: 9, y: 11 })).toEqual({ x: 10, y: 10 });
  e.grid = false;
  e.objects = true;
  e.document = { version: 5, shapes: [shape] };
  expect(e.snap({ x: 7, y: 0.5 }).y).toBeCloseTo(0);
  e.gesture = {
    kind: "move",
    start: { x: 0, y: 0 },
    end: { x: 0, y: 0 },
    original: e.document,
    selection: ["a"],
    pivot: { x: 0, y: 0 },
  };
  expect(e.snap({ x: 7, y: 0.5 })).toEqual({ x: 7, y: 0.5 });
});
test("late property validation cannot resurrect a finished or cancelled preview", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  const original = e.core.request.bind(e.core);
  let resolve!: (value: any) => void;
  vi.spyOn(e.core, "request").mockImplementation((op, revision, next) =>
    op === "preview"
      ? new Promise((r) => {
          resolve = r;
        })
      : original(op, revision, next),
  );
  e.beginProperty();
  const pending = e.edit("a", { rotation: 25 });
  const oldPreview = e.preview!;
  await e.finishProperty(true);
  resolve({
    document: oldPreview,
    revision: e.revision,
    canUndo: true,
    canRedo: false,
  });
  await pending;
  expect(e.preview).toBeNull();
  expect(e.document.shapes[0].rotation).toBe(0);
});
test("invalid property geometry keeps last valid live state", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.beginProperty();
  await e.edit("a", { rotation: 12 });
  await e.edit("a", {
    points: [
      { x: 0, y: 0 },
      { x: 0, y: 10 },
    ],
  });
  expect(e.preview!.shapes[0].rotation).toBe(12);
  await e.finishProperty();
  expect(e.document.shapes[0].rotation).toBe(12);
  expect(e.revision).toBe(2);
});
test("move snapping aligns shape anchor instead of pointer grab offset", async () => {
  const e = editor();
  e.document = {
    version: 5,
    shapes: [
      shape,
      {
        ...shape,
        id: "b",
        points: [
          { x: 100, y: 0 },
          { x: 140, y: 30 },
        ],
      },
    ],
  };
  e.objects = true;
  e.selected = ["a"];
  e.activateTransform("move");
  e.pointerDown(e.screen({ x: 10, y: 0 }), 0, false, false);
  e.pointerMove(e.screen({ x: 69, y: 0 }), false);
  expect(e.preview!.shapes[0].points[1].x).toBeCloseTo(100);
  e.cancel();
  expect(e.document.shapes[0].points[1].x).toBe(40);
});
test("saved baseline follows undo and cancelled/failed saves", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  Object.assign(e.files, { save: vi.fn(async () => ({ outcome: "downloaded", name: e.name })) });
  await e.save();
  expect(e.dirty).toBe(false);
  await e.edit("a", { name: "Changed" });
  expect(e.dirty).toBe(true);
  await e.transact("undo");
  expect(e.dirty).toBe(false);
  await e.edit("a", { name: "Again" });
  Object.assign(e.files, { save: vi.fn(async () => ({ outcome: "cancelled", name: e.name })) });
  await e.save();
  expect(e.dirty).toBe(true);
  Object.assign(e.files, {
    save: vi.fn(async () => {
      throw Error("disk full");
    }),
  });
  await e.save();
  expect(e.dirty).toBe(true);
});
test("save completing after new edits does not mark them saved", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  let finish!: (v: { outcome: string; name: string }) => void;
  Object.assign(e.files, {
    save: vi.fn(
      () =>
        new Promise((r) => {
          finish = r;
        }),
    ),
  });
  const saving = e.save();
  await vi.waitFor(() => expect(finish).toBeDefined());
  await e.edit("a", { name: "After save started" });
  finish({ outcome: "downloaded", name: e.name });
  await saving;
  expect(e.dirty).toBe(true);
  await e.transact("undo");
  expect(e.dirty).toBe(false);
});
test("cursor movement preserves the UI snapshot and clears snap feedback on leave", async () => {
  const e = editor();
  e.setMode("rectangle");
  const snapshot = e.uiSnapshot();
  e.pointerMove({ x: 180, y: 210 }, false);
  expect(e.uiSnapshot()).toBe(snapshot);
  e.grid = true;
  e.snap({ x: 1.1, y: 1 });
  expect(e.snapKind).toBe("grid");
  e.leavePointer();
  expect(e.snapTarget).toBeNull();
  expect(e.snapKind).toBeNull();
});
test("baseline comparison ignores worker JSON key ordering", async () => {
  const e = editor();
  e.document = { shapes: [], version: 6 };
  e.notify();
  expect(e.dirty).toBe(false);
});

test("selection is inert and transform previews apply once or cancel completely", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.selected = ["a"];
  e.pointerDown(e.screen({ x: 0, y: 15 }), 0, false, false);
  e.pointerMove(e.screen({ x: 10, y: 15 }), true);
  e.pointerUp();
  expect(e.preview).toBeNull();
  expect(e.handles().filter(h => h.kind === "vertex")).toHaveLength(4);
  const revision = e.revision;
  e.activateTransform("scale");
  e.setTransformValues({ sx: 2, sy: 0.5 });
  expect(e.document.shapes[0].transform).toBeUndefined();
  expect(e.preview!.shapes[0].transform!.a).toBe(2);
  e.setTransformValues({ sx: 3 });
  expect(e.revision).toBe(revision);
  await e.applyTransform();
  expect(e.revision).toBe(revision + 1);
  expect(e.document.shapes[0].transform!.a).toBe(3);
  e.activateTransform("move");
  e.setTransformValues({ x: 12 });
  e.cancel();
  expect(e.preview).toBeNull();
  expect(e.revision).toBe(revision + 1);
  await e.transact("undo");
  expect(e.document.shapes[0].transform).toBeUndefined();
});
test("invalid factors prevent apply and switching tools discards previews", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.selected = ["a"];
  e.activateTransform("scale");
  e.setTransformValues({ sx: 0 });
  expect(e.transformValid).toBe(false);
  await e.applyTransform();
  expect(e.revision).toBe(1);
  e.setTransformValues({ sx: 2 });
  e.activateTransform("rotate");
  expect(e.preview).toBeNull();
  expect(e.transformValues.angle).toBe(0);
  e.setTransformValues({ angle: 20 });
  e.beginProperty();
  expect(e.transformTool).toBe("rotate");
  expect(e.preview).not.toBeNull();
});
test("late transform validation cannot restore a cancelled session", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.selected = ["a"];
  const request = e.core.request.bind(e.core);
  let resolve!: (v: any) => void;
  e.core.request = vi.fn((op, rev, doc) =>
    op === "preview"
      ? new Promise((r) => (resolve = r))
      : request(op, rev, doc),
  );
  e.activateTransform("move");
  e.setTransformValues({ x: 10 });
  const next = e.preview!;
  e.cancel();
  resolve({ document: next, revision: e.revision });
  await Promise.resolve();
  await Promise.resolve();
  expect(e.preview).toBeNull();
  expect(e.document.shapes[0].points).toEqual(shape.points);
});

test("repeated move drags accumulate and constrained local motion survives snapping", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [{ ...shape, rotation: 30 }] });
  e.selected = ["a"];
  e.activateTransform("move");
  e.setOrientation("local");
  for (let i = 0; i < 2; i++) {
    const h = e.handles().find((h) => h.axis === "x")!;
    e.pointerDown(e.screen(h.point), 0, false, true);
    e.pointerMove(
      e.screen({
        x: h.point.x + 10 * Math.cos(Math.PI / 6),
        y: h.point.y + 10 * Math.sin(Math.PI / 6),
      }),
      true,
    );
    e.pointerUp();
  }
  expect(e.transformValues.x).toBeCloseTo(20);
  expect(e.transformValues.y).toBeCloseTo(0);
  expect(e.revision).toBe(1);
  await e.applyTransform();
  expect(e.revision).toBe(2);
});
test("multi-selection stretching uses one world pivot and pivot changes preserve the preview", async () => {
  const e = editor();
  await e.commit({
    version: 5,
    shapes: [shape, { ...shape, id: "b", rotation: 45 }],
  });
  e.selected = ["a", "b"];
  e.activateTransform("scale");
  e.setTransformValues({ sx: 2, sy: 0.5 });
  const before = JSON.stringify(e.preview);
  e.setPivot({ x: 0, y: 0 });
  expect(JSON.stringify(e.preview)).toBe(before);
  e.setTransformValues({ sx: 1.5, sy: 1 });
  expect(e.preview!.shapes.every((s) => s.transform)).toBe(true);
  e.cancel();
  expect(e.document.shapes.every((s) => !s.transform)).toBe(true);
});

test("outside clicks and interrupted drags keep transform sessions active", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.selected = ["a"];
  e.activateTransform("rotate");
  e.setTransformValues({ angle: 30 });
  expect(e.gizmoAngle).toBeCloseTo(30);
  const preview = e.preview;
  e.pointerDown(e.screen({ x: 500, y: 500 }), 0, false, false);
  e.pointerUp();
  expect(e.preview).toBe(preview);
  expect(e.transformTool).toBe("rotate");
  e.pauseGesture();
  expect(e.preview).toBe(preview);
  e.beginProperty();
  expect(e.transformTool).toBe("rotate");
  await e.applyTransform();
  e.activateTransform("move");
  expect(e.transformOrientation).toBe("local");
  expect(e.gizmoAngle).toBeCloseTo(30);
  e.setOrientation("world");
  expect(e.gizmoAngle).toBe(0);
});

test("arrow shafts are draggable at different zoom levels and local orientations", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [{ ...shape, rotation: 35 }] });
  e.selected = ["a"];
  e.activateTransform("move");
  for (const zoom of [1, 8]) {
    e.zoom = zoom;
    for (const axis of ["x", "y"]) {
      const h = e.handles().find((h) => h.axis === axis)!;
      const p = {
        x: e.transformPivot.x + (h.point.x - e.transformPivot.x) * 0.5,
        y: e.transformPivot.y + (h.point.y - e.transformPivot.y) * 0.5,
      };
      expect(e.handleAt(p)?.axis).toBe(axis);
    }
  }
});
test("move snap feedback keeps a stable source anchor and respects axis constraints", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  e.selected = ["a"];
  e.grid = true;
  e.activateTransform("move");
  const h = e.handles().find((h) => !h.axis)!;
  e.pointerDown(e.screen(h.point), 0, false, false);
  e.pointerMove(e.screen({ x: h.point.x + 1, y: h.point.y + 1 }), false);
  const source = e.gesture!.snapAnchor;
  expect(source).toBeDefined();
  e.pointerMove(e.screen({ x: h.point.x + 1.1, y: h.point.y + 1.1 }), false);
  expect(e.gesture!.snapAnchor).toBe(source);
  e.cancel();
  e.activateTransform("move");
  const x = e.handles().find((h) => h.axis === "x")!;
  e.pointerDown(e.screen(x.point), 0, false, false);
  e.pointerMove(e.screen({ x: x.point.x + 2, y: x.point.y + 1 }), false);
  expect(e.snapTarget).toBeNull();
});

test("curve drawing previews stay outside history and completion is one transaction", async () => {
  const e = editor();
  e.setMode("curve");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 10, y: 20 });
  e.addPoint({ x: 30, y: 0 });
  expect(e.document.shapes).toHaveLength(0);
  expect(e.constructionPreview?.kind).toBe("curve");
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  expect(e.document.shapes[0].points).toHaveLength(3);
  await e.transact("undo");
  expect(e.document.shapes).toHaveLength(0);
});
test("control curve drag creates mirrored handles, click creates corners, switching cancels", async () => {
  const e = editor();
  e.setMode("control-curve");
  const a = { x: 100, y: 100 },
    b = { x: 160, y: 150 },
    end = { x: 300, y: 200 };
  e.pointerDown(a, 0, false, false);
  e.pointerMove(b, true);
  e.pointerUp(b, true);
  expect(e.pendingHandles[0].incoming.x).toBe(-e.pendingHandles[0].outgoing.x);
  expect(e.pendingHandles[0].outgoing.x).not.toBe(0);
  e.pointerDown(end, 0, false, true);
  e.pointerUp(end, true);
  expect(e.pendingHandles[1].outgoing).toEqual({ x: 0, y: 0 });
  e.pointerDown(end, 2, false, true);
  await vi.waitFor(() => expect(e.revision).toBe(1));
  expect(e.document.shapes[0].kind).toBe("control-curve");
  e.addPoint({ x: 10, y: 20 });
  e.setMode("rectangle");
  expect(e.pending).toHaveLength(0);
  expect(e.pendingHandles).toHaveLength(0);
  expect(e.revision).toBe(1);
});
test("curve duplicate clicks and invalid short paths do not create extra anchors or commits", async () => {
  const e = editor();
  e.setMode("curve");
  e.addPoint({ x: 0, y: 0 });
  e.finish();
  expect(e.revision).toBe(0);
  e.addPoint({ x: 10, y: 10 });
  e.addPoint({ x: 10, y: 10 });
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  expect(e.document.shapes[0].points).toHaveLength(2);
});
test.each([false, true])("selected Bézier handles mirror when edited and cancellation restores original (Shift=%s)", async (shift) => {
  const e = editor();
  e.setMode("control-curve");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 100, y: 0 });
  e.pendingHandles[0] = {
    incoming: { x: -10, y: 0 },
    outgoing: { x: 10, y: 0 },
  };
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  const original = JSON.stringify(e.document);
  const h = e
    .handles()
    .find((h) => h.vertex === 0 && h.handleSide === "outgoing")!;
  e.pointerDown(e.screen(h.point), 0, false, false);
  e.pointerMove(e.screen({ x: 20, y: 30 }), true, false, shift);
  expect(e.preview!.shapes[0].handles![0]).toEqual({
    incoming: { x: -10, y: 0 },
    outgoing: { x: 20, y: 30 },
  });
  e.cancel();
  expect(JSON.stringify(e.document)).toBe(original);
  expect(e.revision).toBe(1);
  e.pointerDown(e.screen(h.point), 0, false, false);
  e.pointerMove(e.screen({ x: 20, y: 30 }), true, false, shift);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  await e.transact("undo");
  expect(JSON.stringify(e.document)).toBe(original);
});

test("curve anchor editing preserves attached handle vectors and commits once", async () => {
  const e = editor();
  e.setMode("control-curve");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 100, y: 0 });
  e.pendingHandles[0] = {
    incoming: { x: -10, y: -20 },
    outgoing: { x: 10, y: 20 },
  };
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  e.pointerDown(e.screen({ x: 0, y: 0 }), 0, false, false);
  e.pointerMove(e.screen({ x: 15, y: 10 }), true);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.document.shapes[0].points[0]).toEqual({ x: 15, y: 10 });
  expect(e.document.shapes[0].handles![0]).toEqual({
    incoming: { x: -10, y: -20 },
    outgoing: { x: 10, y: 20 },
  });
});

test.each(["curve", "control-curve"] as const)(
  "%s retains the Move gizmo alongside editable points",
  async (mode) => {
    const e = editor();
    e.setMode(mode);
    e.addPoint({ x: 0, y: 0 });
    e.addPoint({ x: 100, y: 40 });
    e.finish();
    await vi.waitFor(() => expect(e.revision).toBe(1));
    e.activateTransform("move");
    const handles = e.handles();
    expect(handles.filter((h) => h.kind === "move")).toHaveLength(3);
    expect(handles.some((h) => h.kind === "move" && h.axis === "x")).toBe(true);
    expect(handles.some((h) => h.kind === "move" && h.axis === "y")).toBe(true);
    expect(
      handles.filter((h) => h.kind === "vertex" && !h.handleSide),
    ).toHaveLength(2);
    const x = handles.find((h) => h.kind === "move" && h.axis === "x")!;
    e.pointerDown(e.screen(x.point), 0, false, true);
    e.pointerMove(e.screen({ x: x.point.x + 10, y: x.point.y + 20 }), true);
    e.pointerUp();
    expect(e.transformValues.x).toBeCloseTo(10);
    expect(e.transformValues.y).toBeCloseTo(0);
    await e.applyTransform();
    expect(e.document.shapes[0].points[0]).toEqual({ x: 10, y: 0 });
    expect(e.revision).toBe(2);
  },
);

test("Alt-click inserts once in Select and can drag existing anchors", async () => {
  const e = editor();
  e.setMode("polyline");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 100, y: 0 });
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  const id = e.document.shapes[0].id;
  e.selected = [];
  e.pointerDown(e.screen({ x: 50, y: 0 }), 0, false, true);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.mode).toBe("select");
  expect(e.selected).toEqual([id]);
  expect(e.document.shapes[0].points).toHaveLength(3);
  e.pointerDown(e.screen({ x: 50, y: 0 }), 0, false, true);
  expect(e.gesture?.kind).toBe("vertex");
  e.pointerUp();
  expect(e.revision).toBe(2);
  e.pointerDown(e.screen({ x: 50, y: 0 }), 0, false, true);
  e.pointerMove(e.screen({ x: 50, y: 20 }), true);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(3));
  expect(e.document.shapes[0].points).toHaveLength(3);
  expect(e.document.shapes[0].points[1]).toEqual({ x: 50, y: 20 });
  e.pointerDown(e.screen({ x: 50, y: 100 }), 0, false, true);
  expect(e.gesture).toBeNull();
  expect(e.revision).toBe(3);
  expect(e.selected).toEqual([id]);
});

test("anchor indicator follows Alt eligibility without committing", async () => {
  const e = editor();
  e.setMode("polyline");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 100, y: 0 });
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  e.pointerMove(e.screen({ x: 50, y: 2 }), false);
  expect(e.anchorIndicator).toBeNull();
  e.setAnchorModifier(true);
  expect(e.anchorIndicator!.x).toBeCloseTo(50, 4);
  expect(e.anchorIndicator!.y).toBeCloseTo(0);
  expect(e.revision).toBe(1);
  e.setAnchorModifier(false);
  expect(e.anchorIndicator).toBeNull();
  e.pointerMove(e.screen({ x: 0, y: 0 }), true);
  expect(e.anchorIndicator).toBeNull();
  e.pointerMove(e.screen({ x: 50, y: 0 }), true);
  e.leavePointer();
  expect(e.anchorIndicator).toBeNull();
});

test("moving a closed curve seam keeps both endpoints linked", async () => {
  const e = editor();
  e.setMode("control-curve");
  for (const p of [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 100, y: 100 },
    { x: 0, y: 0 },
  ])
    e.addPoint(p);
  e.finish();
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  e.selected = [e.document.shapes[0].id];
  e.pointerDown(e.screen({ x: 0, y: 0 }), 0, false, false);
  e.pointerMove(e.screen({ x: 10, y: 10 }), true);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.document.shapes[0].points[0]).toEqual(
    e.document.shapes[0].points.at(-1),
  );
});

test("measurement modifier changes do not create document history", () => {
  const e = new Controller();
  const document = e.document;
  expect(e.measurementsVisible).toBe(false);
  e.setMeasurementModifier(true);
  expect(e.measurementsVisible).toBe(true);
  e.setMeasurementModifier(false);
  expect(e.measurementsVisible).toBe(false);
  expect(e.document).toBe(document);
});

test("hiding measurement objects is view-only and leaves saved visibility alone", () => {
  const e = new Controller();
  const measure = { id: "m", kind: "measurement", name: "M", points: [{ x: 0, y: 0 }, { x: 10, y: 0 }], radius: 0, rotation: 0, measurementOffset: 5 } as Doc["shapes"][number];
  const line = { id: "l", kind: "line", name: "L", points: [{ x: 0, y: 5 }, { x: 10, y: 5 }], radius: 0, rotation: 0 } as Doc["shapes"][number];
  e.document = { ...emptyDocument(), shapes: [measure, line] };
  const document = e.document;
  e.toggleMeasurementObjects();
  expect(e.measurementObjectsHidden).toBe(true);
  expect(e.isHidden("m")).toBe(true);
  expect(e.isObjectHidden("m")).toBe(false);
  expect(e.isHidden("l")).toBe(false);
  expect(e.document).toBe(document);
  e.toggleMeasurementObjects();
  expect(e.isHidden("m")).toBe(false);
});

test("every grouped mode cycles both ways and remembers its last variant", async () => {
  const { variants } = await import("./construction");
  const e = editor();
  for (const group of Object.keys(variants) as (keyof typeof variants)[]) {
    const modes = variants[group];
    e.setMode(modes[0]);
    for (let i = 0; i < modes.length; i++) {
      expect(e.mode).toBe(modes[i]);
      e.cycle(group);
    }
    expect(e.mode).toBe(modes[0]);
    e.cycle(group, -1);
    expect(e.mode).toBe(modes[modes.length - 1]);
    e.setMode("select");
    e.cycle(group);
    expect(e.mode).toBe(modes[modes.length - 1]);
  }
});

test("object center snap shows both reference axes and clears on bypass", () => {
  const e = editor();
  e.objects = true;
  e.document.shapes = [
    {
      id: "center",
      name: "Rectangle",
      kind: "rectangle",
      points: [
        { x: 10, y: 10 },
        { x: 50, y: 30 },
      ],
      rotation: 0,
      radius: 0,
    },
  ];
  expect(e.snap({ x: 30.1, y: 20.1 })).toEqual({ x: 30, y: 20 });
  expect(e.smartGuides.map((g) => [g.axis, g.coordinate, g.objectId])).toEqual([
    ["x", 30, "center"],
    ["y", 20, "center"],
  ]);
  e.snap({ x: 30, y: 20 }, true);
  expect(e.smartGuides).toEqual([]);
  expect(e.snap({ x: 30.1, y: 60 })).toEqual({ x: 30, y: 60 });
  expect(e.smartGuides).toHaveLength(1);
  e.objects = false;
  e.grid = false;
  expect(e.snap({ x: 30.1, y: 60 })).toEqual({ x: 30.1, y: 60 });
  e.snap({ x: 30, y: 20 });
  expect(e.smartGuides).toEqual([]);
});

test.each(["rectangle", "rectangle-center", "ellipse", "polygon-box"] as const)(
  "Shift makes %s square",
  (mode) => {
    const e = editor();
    e.setMode(mode);
    e.pending = [{ x: 2, y: 3 }];
    const p = e.drawingPoint({ x: -8, y: 7 }, true, true);
    expect(p).toEqual({ x: -8, y: 13 });
  },
);
test.each([
  "circle",
  "circle-two",
  "polygon",
  "ellipse-center",
  "arc",
  "arc-three",
  "curve",
  "control-curve",
] as const)("Shift constrains %s direction", (mode) => {
  const e = editor();
  e.setMode(mode);
  e.pending = [{ x: 0, y: 0 }];
  const p = e.drawingPoint({ x: 10, y: 8 }, true, true);
  expect(p.x).toBeCloseTo(p.y);
  expect(Math.hypot(p.x, p.y)).toBeCloseTo(Math.hypot(10, 8));
});

test.each(["rectangle", "rectangle-center"] as const)(
  "Shift couples one dimension in %s",
  (mode) => {
    const e = editor();
    e.setMode(mode);
    e.pending = [{ x: 0, y: 0 }];
    e.measurementLocks = { Width: 20 };
    const point = e.drawingPoint({ x: 30, y: 40 }, true, true);
    const p = e.constrainMeasurement(point);
    expect(Math.abs(p.x)).toBe(Math.abs(p.y));
    expect(p.x).toBe(mode === "rectangle-center" ? 10 : 20);
    e.measurementLocks.Height = 30;
    expect(e.constrainMeasurement(point).y).toBe(
      mode === "rectangle-center" ? 15 : 30,
    );
  },
);
test("Shift release refreshes rectangle without pointer movement", () => {
  const e = editor();
  e.setMode("rectangle");
  e.pending = [{ x: 0, y: 0 }];
  e.pointerMove(e.screen({ x: 30, y: 40 }), true, false, true);
  expect(e.cursor.x).toBe(e.cursor.y);
  e.setDrawingModifier(false);
  expect(e.cursor.x).toBeCloseTo(30);
  expect(e.cursor.y).toBeCloseTo(40);
});

test("ruler guideline persists after release with final modifier increments", async () => {
  const e = editor();
  e.rulers = true;
  e.objects = false;
  e.width = 800;
  e.height = 600;
  e.pan = { x: 0, y: 0 };
  e.zoom = 1;
  const idleUi = e.uiSnapshot();
  e.pointerDown({ x: 100, y: 10 }, 0, false, false);
  expect(e.uiSnapshot()).not.toBe(idleUi);
  const draggingUi = e.uiSnapshot();
  e.pointerMove({ x: 100, y: 123.4 }, false);
  expect(e.uiSnapshot()).toBe(draggingUi);
  expect(e.guideDrag?.coordinate).toBe(123);
  e.updateGuideModifiers(false, true, false);
  expect(e.guideDrag?.coordinate).toBe(120);
  e.updateGuideModifiers(false, false, true);
  expect(e.guideDrag?.coordinate).toBe(125);
  e.pointerUp({ x: 100, y: 127.3 }, true);
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(e.document.guides?.[0].coordinate).toBe(127.3);
});

test("guideline snaps explain object alignment and clear feedback", () => {
  const e = editor();
  e.objects = true;
  e.zoom = 1;
  e.pan = { x: 0, y: 0 };
  e.document.shapes = [
    {
      id: "r",
      name: "Rectangle 1",
      kind: "rectangle",
      points: [
        { x: 100, y: 100 },
        { x: 200, y: 200 },
      ],
      radius: 0,
      rotation: 0,
    },
  ];
  e.guideDrag = { id: "g", axis: "y", coordinate: 0 };
  e.pointerMove({ x: 500, y: 151 }, false);
  expect(e.guideSnapLabel).toBe("Horizontal center · Rectangle 1");
  expect(e.snapTarget?.y).toBe(150);
  e.updateGuideModifiers(true, false, false);
  expect(e.guideSnapLabel).toBe("");
  expect(e.snapTarget).toBeNull();
});

test.each(["x", "y"] as const)(
  "Shift changes %s guideline increments without refreshing the drawing preview",
  (axis) => {
    const e = editor();
    e.setMode("rectangle");
    e.objects = false;
    e.rulers = true;
    e.pan = { x: 0, y: 0 };
    e.zoom = 1;
    // Seed a previous drawing position, distinct from the guideline drag.
    e.pointerMove({ x: 40, y: 60 }, false);
    e.pointerDown(
      axis === "x" ? { x: 10, y: 100 } : { x: 100, y: 10 },
      0,
      false,
      false,
    );
    e.pointerMove({ x: 123.4, y: 123.4 }, false);
    expect(e.guideDrag?.coordinate).toBe(123);
    // Match Viewport's keydown/keyup order with a stationary pointer.
    for (const shift of [true, false, true]) {
      e.updateGuideModifiers(false, false, shift);
      e.setAnchorModifier(false);
      e.setDrawingModifier(shift);
      e.setMeasurementModifier(false);
      expect(e.guideDrag?.coordinate).toBe(shift ? 125 : 123);
      expect(e.pending).toEqual([]);
    }
  },
);

test("corner drag previews independently, survives Ctrl release and cancels", () => {
  const e = editor();
  e.document = {
    version: 7,
    shapes: [
      {
        id: "r",
        name: "Rectangle",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 40, y: 20 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  };
  e.selected = ["r"];
  expect(e.cornerHandles()).toHaveLength(0);
  openTransform(e, "corner");
  const h = e.cornerHandles()[0];
  e.pointerDown(e.screen(h.point), 0, false, false, true);
  expect(e.gesture?.kind).toBe("corner");
  e.setMeasurementModifier(false);
  e.pointerMove(
    e.screen({ x: h.point.x + 3, y: h.point.y + 3 }),
    false,
    false,
    false,
  );
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBeGreaterThan(0);
  expect(e.document.shapes[0].cornerRadii).toBeUndefined();
  e.pointerMove(
    e.screen({ x: h.point.x + 3, y: h.point.y + 3 }),
    true,
    false,
    true,
  );
  expect(e.preview?.shapes[0].cornerRadii).toBeUndefined();
  expect(e.preview?.shapes[0].radius).toBeCloseTo(10);
  e.cancel();
  expect(e.preview).toBeNull();
  expect(e.document.shapes[0].radius).toBe(0);
});

test("selecting a corner preserves a fractional radius without dragging", () => {
  const e = editor();
  e.document = {
    version: 7,
    shapes: [
      {
        id: "r",
        name: "Rectangle",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 40, y: 20 },
        ],
        radius: 2.3,
        rotation: 0,
      },
    ],
  };
  e.selected = ["r"];
  openTransform(e, "corner");
  const h = e.cornerHandles()[0];
  e.pointerDown(e.screen(h.point), 0, false, false, true);
  e.updateCornerModifiers(false, false, false);
  expect(e.preview?.shapes[0].radius).toBeCloseTo(2.3);
  expect(e.preview?.shapes[0].cornerRadii).toBeUndefined();
  expect(e.selectedCorner).toEqual({ shapeId: "r", index: 0 });
  e.cancel();
});

test("corner tool accumulates edits and applies one undoable transaction", async () => {
  const e = editor();
  const doc: Doc = {
    version: 7,
    shapes: [
      {
        id: "r",
        name: "Rectangle",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 40, y: 20 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  };
  await e.transact("load", doc);
  e.selected = ["r"];
  await e.activateTransform("corner");
  e.selectedCorner = { shapeId: "r", index: 0 };
  e.setCornerValue(4);
  e.selectedCorner = { shapeId: "r", index: 1 };
  e.setCornerValue(6);
  expect(e.document.shapes[0].cornerRadii).toBeUndefined();
  expect(e.preview?.shapes[0].cornerRadii?.slice(0, 2)).toEqual([4, 6]);
  await e.applyTransform();
  expect(e.document.shapes[0].cornerRadii?.slice(0, 2)).toEqual([4, 6]);
  await e.transact("undo");
  expect(e.document.shapes[0].radius).toBe(0);
  expect(e.document.shapes[0].cornerRadii).toBeUndefined();
});

test("corner tool uses Ctrl over Shift and combines Alt with coarse steps", () => {
  const e = editor();
  e.document = {
    version: 7,
    shapes: [
      {
        id: "r",
        name: "Rectangle",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 200, y: 200 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  };
  e.selected = ["r"];
  openTransform(e, "corner");
  const h = e.cornerHandles()[0],
    p = e.screen({ x: h.point.x + 2, y: h.point.y + 2 });
  e.pointerDown(e.screen(h.point), 0, false, false);
  e.pointerMove(p, false, false, false);
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBe(7);
  e.pointerMove(p, false, false, true);
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBe(5);
  e.pointerMove(p, false, true, true);
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBe(10);
  e.pointerMove(p, true, true, true);
  expect(e.preview?.shapes[0].radius).toBe(10);
  expect(e.preview?.shapes[0].cornerRadii).toBeUndefined();
  e.cancel();
  expect(e.document.shapes[0].radius).toBe(0);
});

test("stitch previews, master settings, split, deletion and undo use document transactions", async () => {
  const e = editor();
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "stitched",
        name: "Rounded",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 40, y: 30 },
        ],
        radius: 8,
        rotation: 0,
      },
    ],
  });
  e.selected = ["stitched"];
  e.activateStitch();
  e.pointerMove(e.screen({ x: 0, y: 15 }), false);
  expect(e.stitch.hover?.edges).toEqual(["rectangle:2:edge:0"]);
  expect(e.stitchGroups).toHaveLength(0);
  e.stitchClick({ x: 0, y: 15 }, false);
  await vi.waitFor(() => expect(e.stitchGroups).toHaveLength(1));
  const first = e.stitchGroups[0];
  e.setStitchSettings({ ...first.settings, style: "round", roundDiameter: 2.3, flatLength: 4.1 });
  expect(e.stitchGroups[0].settings.roundDiameter).toBe(2.3);
  e.setStitchSettings({ ...e.stitchGroups[0].settings, roundDiameter: 3.2 });
  expect(e.stitchGroups[0].settings.roundDiameter).toBe(3.2);
  expect(e.stitchGroups[0].settings.flatLength).toBe(4.1);
  e.setStitchSettings({ ...first.settings, spacing: 5, style: "japanese" });
  expect(e.stitchGroups[0].settings.spacing).toBe(5);
  e.setStitchSettings({ ...first.settings, spacing: 5, style: "japanese" });
  await e.applyStitch();
  e.activateStitch();
  e.stitchClick({ x: 2.34314575, y: 2.34314575 }, false);
  await vi.waitFor(() => expect(e.stitchGroups).toHaveLength(2));
  e.stitchSelected = [first.id, e.stitchGroups[1].id];
  await e.mergeStitches();
  expect(e.stitchGroups).toHaveLength(1);
  expect(e.stitchGroups[0].edges).toHaveLength(2);
  expect(e.stitchGroups[0].settings.spacing).toBe(5);
  await e.splitStitches();
  expect(e.stitchGroups).toHaveLength(2);
  expect(e.stitchGroups.every((g) => g.settings.style === "japanese")).toBe(
    true,
  );
  await e.applyStitch();
  e.cancel();
  await e.commit({ ...e.document, shapes: [] });
  expect(e.stitchGroups).toHaveLength(0);
  await e.transact("undo");
  expect(e.stitchGroups).toHaveLength(2);
});

test("a stitched loop can open at a junction, split again, and duplicate with its source", async () => {
  const e = editor();
  const shape = {
    id: "loop",
    name: "Loop",
    kind: "rectangle" as const,
    points: [
      { x: 0, y: 0 },
      { x: 40, y: 30 },
    ],
    radius: 8,
    rotation: 0,
  };
  const { stitchEdges, stitchGeometry, insideStitchSide } =
    await import("../model/stitchGeometry");
  const { defaultStitchSettings } = await import("../model/stitch");
  const g = {
    id: "loop-stitch",
    shapeId: shape.id,
    edges: stitchEdges(shape).map((e) => e.key),
    side: insideStitchSide(shape),
    settings: { ...defaultStitchSettings },
    closed: true,
  };
  await e.commit({ ...emptyDocument(), shapes: [shape], stitchGroups: [g] });
  e.selected = [shape.id];
  e.activateStitch();
  e.stitchSelected = [g.id];
  await e.splitStitches(3);
  expect(e.stitchGroups).toHaveLength(1);
  expect(e.stitchGroups[0].closed).toBe(false);
  expect(e.stitchGroups[0].edges[0]).toBe(g.edges[3]);
  expect(stitchGeometry(e.document.shapes[0], e.stitchGroups[0]).closed).toBe(
    false,
  );
  await e.splitStitches(2);
  expect(e.stitchGroups).toHaveLength(2);
  await e.applyStitch();
  e.duplicate();
  await vi.waitFor(() => expect(e.document.shapes).toHaveLength(2));
  expect(e.stitchGroups).toHaveLength(4);
  expect(new Set(e.stitchGroups.map((g) => g.id)).size).toBe(4);
  expect(
    e.stitchGroups.filter((g) => g.shapeId === e.document.shapes[1].id),
  ).toHaveLength(2);
});

test("Shift placement joins both matching neighbors and refuses conflicting settings", async () => {
  const e = editor();
  const { stitchEdges, insideStitchSide } =
    await import("../model/stitchGeometry");
  const { defaultStitchSettings } = await import("../model/stitch");
  const shape = {
    id: "auto",
    name: "Auto",
    kind: "rectangle" as const,
    points: [
      { x: 0, y: 0 },
      { x: 40, y: 30 },
    ],
    radius: 8,
    rotation: 0,
  };
  const keys = stitchEdges(shape).map((e) => e.key);
  const base = {
    shapeId: shape.id,
    side: insideStitchSide(shape),
    settings: { ...defaultStitchSettings },
    closed: false,
  };
  await e.commit({
    ...emptyDocument(),
    shapes: [shape],
    stitchGroups: [
      { ...base, id: "first", edges: [keys[0]] },
      { ...base, id: "second", edges: [keys[2]] },
    ],
  });
  const target = { ...base, id: "preview", edges: [keys[1]] };
  const joined = e.stitchPlacement(target, true);
  expect(joined.next.edges).toEqual(keys.slice(0, 3));
  expect(joined.absorbed).toHaveLength(2);
  expect(e.stitchPlacement(target, false).absorbed).toHaveLength(0);
  await e.commit({
    ...e.document,
    stitchGroups: e.stitchGroups.map((g) =>
      g.id === "second" ? { ...g, settings: { ...g.settings, spacing: 5 } } : g,
    ),
  });
  expect(() => e.stitchPlacement(target, true)).toThrow("different settings");
  expect(e.stitchGroups).toHaveLength(2);
});

test("stitch session cancel restores the original and apply commits once", async () => {
  const e = editor();
  const shape = {
    id: "session",
    name: "Session",
    kind: "rectangle" as const,
    points: [
      { x: 0, y: 0 },
      { x: 40, y: 30 },
    ],
    radius: 0,
    rotation: 0,
  };
  await e.commit({ ...emptyDocument(), shapes: [shape] });
  const revision = e.revision;
  e.selected = [shape.id];
  e.activateStitch();
  e.stitchClick({ x: 0, y: 15 }, false);
  await vi.waitFor(() => expect(e.stitchGroups).toHaveLength(1));
  expect(e.revision).toBe(revision);
  e.cancel();
  expect(e.stitchGroups).toHaveLength(0);
  e.activateStitch();
  e.stitchClick({ x: 0, y: 15 }, false);
  await vi.waitFor(() => expect(e.stitchGroups).toHaveLength(1));
  await e.applyStitch();
  expect(e.stitchMode).toBe(true);
  expect(e.revision).toBe(revision + 1);
  expect(e.stitchGroups).toHaveLength(1);
  await e.transact("undo");
  expect(e.stitchGroups).toHaveLength(0);
});

test("rounded stitch preview survives repeated radius changes and cancels atomically", async () => {
  const e = editor();
  const shape = {
    id: "rounded",
    name: "Rounded",
    kind: "rectangle" as const,
    points: [
      { x: 0, y: 0 },
      { x: 40, y: 30 },
    ],
    radius: 0,
    rotation: 0,
  };
  const { defaultStitchSettings } = await import("../model/stitch");
  await e.commit({
    ...emptyDocument(),
    shapes: [shape],
    stitchGroups: [
      {
        id: "g",
        shapeId: shape.id,
        edges: [0, 1, 2, 3].map((i) => `rectangle:2:edge:${i}`),
        side: 1,
        closed: true,
        settings: { ...defaultStitchSettings },
      },
    ],
  });
  e.selected = [shape.id];
  await e.activateTransform("corner");
  e.selectedCorner = { shapeId: shape.id, index: 0 };
  for (const radius of [8, 0, 10, 8]) {
    e.setCornerValue(radius, true);
    expect(e.transformError).toBe("");
    expect(e.preview?.stitchGroups?.[0].edges).toHaveLength(radius ? 8 : 4);
  }
  e.cancel();
  expect(e.stitchGroups[0].edges).toHaveLength(4);
  await e.activateTransform("corner");
  e.selectedCorner = { shapeId: shape.id, index: 0 };
  e.setCornerValue(8, true);
  await e.applyTransform();
  expect(e.stitchGroups[0].edges).toHaveLength(8);
  await e.transact("undo");
  expect(e.stitchGroups[0].edges).toHaveLength(4);
});

test("visible stitch paths select at large inset and zoom without a selected parent", async () => {
  const e = editor();
  const { defaultStitchSettings } = await import("../model/stitch");
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "pick",
        name: "Pick",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 80, y: 60 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
    stitchGroups: [
      {
        id: "row",
        shapeId: "pick",
        edges: ["rectangle:2:edge:0"],
        side: 1,
        closed: false,
        settings: { ...defaultStitchSettings, inset: 10 },
      },
    ],
  });
  e.zoom = 10;
  e.selected = [];
  expect(e.stitchLineAt({ x: 10, y: 30 })?.id).toBe("row");
  e.pointerDown(e.screen({ x: 10, y: 30 }), 0, false, false);
  expect(e.stitchMode).toBe(true);
  expect(e.stitchSelected).toEqual(["row"]);
  expect(e.selected).toEqual(["pick"]);
  e.stitchClick({ x: 10, y: 30 }, true);
  expect(e.stitchSelected).toEqual([]);
  e.stitchClick({ x: 10, y: 30 }, false);
  expect(e.stitchSelected).toEqual(["row"]);
});

test("stitch placement accepts a wider screen-space distance at every zoom", async () => {
  const e = editor();
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "wide",
        name: "Wide",
        kind: "line",
        points: [
          { x: 0, y: 0 },
          { x: 100, y: 0 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  });
  e.selected = ["wide"];
  e.activateStitch();
  for (const zoom of [1, 3, 10]) {
    e.zoom = zoom;
    expect(e.stitchTarget({ x: 50, y: 20 / zoom })?.id).toBe("preview");
    expect(e.stitchTarget({ x: 50, y: 20 / zoom })?.side).toBe(1);
    expect(e.stitchTarget({ x: 50, y: -20 / zoom })?.side).toBe(-1);
    expect(e.stitchTarget({ x: 50, y: 26 / zoom })).toBeNull();
  }
  e.stitchClick({ x: 50, y: 20 / e.zoom }, false);
  await vi.waitFor(() => expect(e.stitchGroups).toHaveLength(1));
});

test("delayed recovery excludes pending stitching and inspector edits cannot change its source", async () => {
  vi.useFakeTimers();
  const e = editor();
  const shape = {
    id: "safe",
    name: "Safe",
    kind: "line" as const,
    points: [
      { x: 0, y: 0 },
      { x: 40, y: 0 },
    ],
    radius: 0,
    rotation: 0,
  };
  await e.commit({ ...emptyDocument(), shapes: [shape] });
  e.selected = [shape.id];
  e.activateStitch();
  e.stitchClick({ x: 20, y: 0 }, false);
  expect(e.stitchGroups).toHaveLength(1);
  await e.edit(shape.id, { name: "Changed" });
  expect(e.document.shapes[0].name).toBe("Safe");
  await vi.advanceTimersByTimeAsync(301);
  const { recovery } = await import("./persistence");
  // Other editor instances can still have recovery timers pending. Inspect only
  // writes for this document, rather than whichever editor happened to run last.
  const writes = vi.mocked(recovery).mock.calls.filter(([value]) =>
    value?.document.shapes.some(shape => shape.id === "safe"),
  );
  expect(writes.length).toBeGreaterThan(0);
  expect(writes.at(-1)![0]!.document.stitchGroups).toEqual([]);
  e.cancel();
});

test("path conversion cancels or commits as one transaction", async () => {
  const e = editor();
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "p",
        name: "Path",
        kind: "polyline",
        points: [
          { x: 0, y: 0 },
          { x: 40, y: 0 },
          { x: 40, y: 30 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  });
  e.selected = ["p"];
  e.activateStitch();
  await e.convertPathToStitch();
  expect(e.document.shapes[0].stitchOnly).toBe(true);
  expect(e.stitchGroups[0].edges).toHaveLength(2);
  expect(e.stitchGroups[0].settings.inset).toBe(0);
  e.cancel();
  expect(e.document.shapes[0].stitchOnly).toBeUndefined();
  expect(e.stitchGroups).toHaveLength(0);
  e.activateStitch();
  await e.convertPathToStitch();
  await e.applyStitch();
  expect(parseProject(JSON.stringify(e.document)).shapes[0].stitchOnly).toBe(
    true,
  );
  await e.transact("undo");
  expect(e.document.shapes[0].stitchOnly).toBeUndefined();
  expect(e.stitchGroups).toHaveLength(0);
});

test("trim activation and cancellation update the toolbar subscription", () => {
  const e = editor();
  e.document={...emptyDocument(),shapes:[{id:"a",name:"A",kind:"line",points:[{x:0,y:0},{x:10,y:0}],radius:0,rotation:0}]};
  e.selected=["a"];
  const initial = e.uiSnapshot();
  e.activateTrim();
  expect(e.trimMode).toBe(true);
  const active = e.uiSnapshot();
  expect(active).not.toBe(initial);
  e.pointerMove({ x: 100, y: 100 }, false);
  expect(e.uiSnapshot()).toBe(active);
  e.cancel();
  expect(e.trimMode).toBe(false);
  expect(e.uiSnapshot()).not.toBe(active);
});

test("mirror activation waits for a target and cancellation clears the preview", async () => {
  const e = editor();
  e.document.shapes = [shape];
  e.selected = [shape.id];
  const original = JSON.stringify(e.document);
  await e.activateTransform("mirror");
  expect(e.preview).toBeNull();
  expect(e.transformValid).toBe(false);
  e.setMirrorAxis("x");
  expect(e.preview).not.toBeNull();
  expect(JSON.stringify(e.document)).toBe(original);
  e.cancel();
  expect(e.preview).toBeNull();
  expect(e.transform).toBeNull();
  expect(JSON.stringify(e.document)).toBe(original);
});

test("stitch links combine equal counts and prune after unlink or deletion", async () => {
  const e = editor();
  const shapes = ["a", "b", "c"].map((id, i) => ({
    id, name: id, kind: "line" as const,
    points: [{x: 0, y: i * 20}, {x: 40, y: i * 20}],
    radius: 0, rotation: 0,
  }));
  await e.commit({...emptyDocument(), shapes, stitchGroups: shapes.map(s => ({
    id: s.id, shapeId: s.id, edges: ["line:2:edge:0"], side: 1,
    settings: {style: "round", spacing: 4, inset: 0, alignment: "center"}, closed: false,
  }))});
  e.stitchSelected = ["a", "b"];
  await e.linkStitches();
  expect(e.document.stitchLinks).toEqual([{id: 1, members: ["a", "b"]}]);
  e.stitchSelected = ["b", "c"];
  await e.linkStitches();
  expect(e.document.stitchLinks?.[0].members.sort()).toEqual(["a", "b", "c"]);
  e.stitchSelected = ["a"];
  await e.linkStitches(true);
  expect(e.document.stitchLinks?.[0].members.sort()).toEqual(["b", "c"]);
  e.stitchSelected = ["b"];
  await e.deleteStitches();
  expect(e.document.stitchLinks).toEqual([]);
});

test("linking rejects unequal hole counts without changing memberships", async () => {
  const e = editor();
  const shapes = ["a", "b"].map((id, i) => ({
    id, name: id, kind: "line" as const,
    points: [{x: 0, y: i * 20}, {x: 40 + i * 20, y: i * 20}],
    radius: 0, rotation: 0,
  }));
  await e.commit({...emptyDocument(), shapes, stitchGroups: shapes.map(s => ({
    id: s.id, shapeId: s.id, edges: ["line:2:edge:0"], side: 1,
    settings: {style: "round", spacing: 4, inset: 0, alignment: "center"}, closed: false,
  }))});
  e.stitchSelected = ["a", "b"];
  expect(e.stitchLinkReason).toContain("same number");
  await e.linkStitches();
  expect(e.stitch.error).toContain("same number");
  expect(e.document.stitchLinks).toEqual([]);
});

test("selected stitching reports pair differences and ignores no-op unlink", async () => {
  const e = editor();
  const shapes = ["a", "b", "c"].map((id, i) => ({
    id, name: id, kind: "line" as const,
    points: [{x: 0, y: i * 20}, {x: 40 + i * 4, y: i * 20}], radius: 0, rotation: 0,
  }));
  await e.commit({...emptyDocument(), shapes, stitchGroups: shapes.map(s => ({
    id: s.id, shapeId: s.id, edges: ["line:2:edge:0"], side: 1, closed: false,
    settings: {style: "round", spacing: 4, inset: 0, alignment: "center"},
  }))});
  e.stitchSelected = ["a"];
  expect(e.canUnlinkStitches).toBe(false);
  expect(e.stitchHoleInfo).toBe("11 holes");
  const commit = vi.spyOn(e, "commit");
  await e.linkStitches(true);
  expect(commit).not.toHaveBeenCalled();
  await e.commit({...e.document, stitchLinks: [{id: 1, members: ["a", "b"]}]});
  expect(e.canUnlinkStitches).toBe(true);
  expect(e.stitchHoleInfo).toBe("11 holes · 1 missing");
  e.stitchSelected = ["b"];
  expect(e.stitchHoleInfo).toBe("12 holes · 1 too many");
  await e.commit({...e.document, stitchLinks: [{id: 1, members: ["a", "b", "c"]}]});
  expect(e.stitchHoleInfo).toBe("12 holes");
});

test("renaming disconnects files and requires saving without changing geometry", () => {
  const e = editor();
  const document = e.document;
  e.files.handle = { name: e.name };
  e.rename("  Wallet  ");
  expect(e.name).toBe("Wallet.leather");
  expect(e.files.handle).toBeNull();
  expect(e.dirty).toBe(true);
  expect(e.document).toBe(document);
  e.rename(" ");
  expect(e.name).toBe("Wallet.leather");
  e.fileBusy = true;
  e.rename("Other");
  expect(e.name).toBe("Wallet.leather");
});

test('merge previews, cancels, and commits one selected object', async () => {
  const e = editor();
  const shape = (id: string, x: number) => ({id, name:id, kind:'rectangle' as const, points:[{x,y:0},{x:x+10,y:10}], radius:0, rotation:0});
  await e.commit({...e.document, shapes:[shape('a',0),shape('b',5)]});
  e.selected = ['a','b'];
  const original = JSON.stringify(e.document);
  e.activateMerge();
  expect(e.preview?.shapes).toHaveLength(1);
  expect(JSON.stringify(e.document)).toBe(original);
  e.cancel();
  expect(e.preview).toBeNull();
  expect(e.selected).toEqual(['a','b']);
  e.activateMerge();
  await e.applyTrim();
  expect(e.document.shapes).toHaveLength(1);
  expect(e.selected).toEqual(['a']);
  await e.transact('undo');
  expect(e.document.shapes).toHaveLength(2);
});

test("rectangle corner dragging converts only on commit and can be cancelled", async () => {
  const e = editor();
  e.setMode("rectangle");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 40, y: 30 });
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  const corner = e.handles().find(h => h.vertex === 0)!;
  e.pointerDown(e.screen(corner.point), 0, false, true);
  e.pointerUp();
  expect(e.document.shapes[0].kind).toBe("rectangle");
  e.pointerDown(e.screen(corner.point), 0, false, true);
  e.pointerMove(e.screen({ x: -10, y: -5 }), true);
  expect(e.preview!.shapes[0].kind).toBe("polyline");
  e.cancel();
  expect(e.document.shapes[0].kind).toBe("rectangle");
  e.pointerDown(e.screen(corner.point), 0, false, true);
  e.pointerMove(e.screen({ x: -10, y: -5 }), true);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.document.shapes[0].points[0]).toEqual({ x: -10, y: -5 });
  expect(e.document.shapes[0].points[4]).toEqual({ x: -10, y: -5 });
});

test("curved trim previews cancel, accumulate and commit as one undo step", async () => {
  const e = editor();
  const circle = {
    id: "circle",
    name: "Circle",
    kind: "circle" as const,
    points: [
      { x: 40, y: 40 },
      { x: 60, y: 40 },
    ],
    radius: 0,
    rotation: 0,
  };
  const line = {
    id: "cut",
    name: "Cut",
    kind: "line" as const,
    points: [
      { x: 40, y: 10 },
      { x: 40, y: 70 },
    ],
    radius: 0,
    rotation: 0,
  };
  const { stitchEdges } = await import("../model/stitchGeometry");
  await e.commit({
    ...emptyDocument(),
    shapes: [circle, line],
    stitchGroups: [
      {
        id: "stitch",
        shapeId: circle.id,
        edges: stitchEdges(circle).map((edge) => edge.key),
        side: 1,
        closed: true,
        settings: { style: "round", spacing: 4, inset: 2, alignment: "center" },
      },
    ],
  });
  const original = JSON.stringify(e.document);
  e.selected = [circle.id];
  e.activateTrim();
  e.pointerMove(e.screen({ x: 60, y: 40 }), false);
  expect(e.trim!.highlight!.length).toBeGreaterThan(2);
  const beforeCut = e.uiSnapshot();
  e.pointerDown(e.screen({ x: 60, y: 40 }), 0, false, false);
  expect(e.uiSnapshot()).not.toBe(beforeCut);
  expect(e.trim!.draft!.shapes[0].kind).toBe("arc");
  expect(e.trim!.draft!.stitchGroups ?? []).toHaveLength(0);
  const validDraft = e.uiSnapshot();
  e.transformError = "Invalid geometry";
  expect(e.uiSnapshot()).not.toBe(validDraft);
  e.transformError = "";
  expect(JSON.stringify(e.document)).toBe(original);
  e.cancel();
  expect(JSON.stringify(e.document)).toBe(original);
  e.activateTrim();
  e.pointerDown(e.screen({ x: 60, y: 40 }), 0, false, false);
  e.pointerDown(e.screen({ x: 20, y: 40 }), 0, false, false);
  expect(e.trim!.draft!.shapes).toHaveLength(1);
  await e.applyTrim();
  expect(e.document.shapes).toHaveLength(1);
  await e.transact("undo");
  expect(JSON.stringify(e.document)).toBe(original);
});

test("Trim synchronizes drawing mode and hides removed selection handles", async () => {
  const e = editor();
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "c",
        name: "Circle",
        kind: "circle",
        points: [
          { x: 40, y: 40 },
          { x: 60, y: 40 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  });
  e.setMode("circle");
  e.selected = ["c"];
  e.activateTrim();
  expect(e.mode).toBe("select");
  expect(e.tool).toBe("select");
  e.pointerDown(e.screen({ x: 60, y: 40 }), 0, false, false);
  expect(e.active).toHaveLength(0);
  expect(e.handles()).toEqual([]);
  e.cancel();
  expect(e.active).toHaveLength(1);
  expect(e.mode).toBe("select");
  e.activateTrim();
  e.pointerDown(e.screen({ x: 60, y: 40 }), 0, false, false);
  await e.applyTrim();
  expect(e.selected).toEqual([]);
  expect(e.mode).toBe("select");
});

test("clipboard preserves cursor offsets across viewports and snapshots copied geometry", async () => {
  const source = editor();
  await source.commit({ version: 11, shapes: [{
    id: "source", name: "Original", kind: "rectangle",
    points: [{ x: 10, y: 20 }, { x: 30, y: 40 }], radius: 0, rotation: 0,
  }] });
  source.selected = ["source"];
  source.pointerMove(source.screen({ x: 5, y: 7 }), false);
  const text = source.copyObjects()!;
  source.document.shapes[0].points[0].x = 99;
  const target = editor();
  target.pan = { x: -35, y: 82 };
  target.zoom = 7;
  target.pointerMove(target.screen({ x: -2.5, y: 12.5 }), false);
  await target.pasteObjects(text);
  expect(target.document.shapes[0].points).toEqual([
    { x: 2.5, y: 25.5 }, { x: 22.5, y: 45.5 },
  ]);
  expect(target.selected).toEqual([target.document.shapes[0].id]);
  expect(target.selected[0]).not.toBe("source");
  await target.pasteObjects(text);
  expect(target.document.shapes).toHaveLength(2);
  expect(target.document.shapes[1].id).not.toBe(target.document.shapes[0].id);
  await target.transact("undo");
  expect(target.document.shapes).toHaveLength(1);
});
test("clipboard ignores unrelated text and requires an idle editor with a canvas position", async () => {
  const e = editor();
  expect(e.copyObjects()).toBeNull();
  e.pointerMove({ x: 100, y: 100 }, false);
  await e.pasteObjects("ordinary text");
  expect(e.document.shapes).toHaveLength(0);
  e.leavePointer();
  expect(e.canUseClipboard).toBe(true);
  e.pointerMove({ x: 100, y: 100 }, false);
  e.busy = true;
  expect(e.canUseClipboard).toBe(false);
});

test("Select tool clipboard keeps the last canvas position after the pointer leaves", async () => {
  const e = editor();
  await e.commit({ version: DOCUMENT_VERSION, shapes: [{
    id: "source", name: "Original", kind: "rectangle",
    points: [{ x: 10, y: 20 }, { x: 30, y: 40 }], radius: 0, rotation: 0,
  }] });
  e.setTool("select");
  const pixel = e.screen({ x: 20, y: 20 });
  e.pointerDown(pixel, 0, false, false);
  e.pointerUp(pixel);
  expect(e.selected).toEqual(["source"]);
  e.leavePointer();
  const text = e.copyObjects();
  expect(text).not.toBeNull();
  e.pointerMove(e.screen({ x: 60, y: 70 }), false);
  e.leavePointer();
  await e.pasteObjects(text!);
  expect(e.document.shapes).toHaveLength(2);
  expect(e.document.shapes[1].points).toEqual([{ x: 50, y: 70 }, { x: 70, y: 90 }]);
  await e.transact("undo");
  expect(e.document.shapes).toHaveLength(1);
});

test("group tree moves reject stale revisions and grouping preserves effective locks", async () => {
  const e = editor();
  await e.commit({ version: 13, shapes: ["a", "b"].map((id, i) => ({ id, name: id, kind: "rectangle", points: [{x: i * 20,y: 0}, {x: i * 20 + 10,y: 10}], radius: 0, rotation: 0 })) });
  e.selected = ["a", "b"];
  const id = await e.newGroup(true);
  expect(id).toBeTruthy();
  expect(e.tree).toHaveLength(1);
  await e.toggleGroupState(id!, "locked");
  expect(e.selectionLocked).toBe(true);
  const revision = e.revision;
  await e.movePanelItems(["a"], null, 0, revision - 1);
  expect(e.revision).toBe(revision);
  await e.movePanelItems(["a"], null, 0);
  expect(e.isLocked("a")).toBe(false);
  expect(e.isLocked("b")).toBe(true);
  await e.ungroup(id!);
  expect(e.isLocked("b")).toBe(false);
});

test("clipboard round trips nested and empty groups with unlocked copies", async () => {
  const source = editor();
  await source.commit({ version: 13, shapes: [{ id: "a", name: "A", kind: "rectangle", points: [{x: 0,y: 0}, {x: 10,y: 10}], radius: 0, rotation: 0 }] });
  source.selected = ["a"];
  const inner = await source.newGroup(true);
  const outer = await source.newGroup(true);
  await source.toggleGroupState(outer!, "locked");
  source.pointerMove({x: 100,y: 100}, false);
  const text = source.copyObjects()!;
  const target = editor(); target.pointerMove({x: 200,y: 200}, false);
  await target.pasteObjects(text);
  expect(target.tree[0].kind).toBe("group");
  const copied = target.tree[0];
  if (copied.kind !== "group") throw Error("Expected copied group");
  expect(copied.id).not.toBe(outer);
  expect(copied.locked).toBe(false);
  expect(copied.children[0].kind).toBe("group");
  expect(target.document.shapes).toHaveLength(1);
  expect(target.selectionLocked).toBe(false);
  const empty = editor();
  await empty.newGroup();
  empty.pointerMove({x: 100,y: 100}, false);
  await target.pasteObjects(empty.copyObjects()!);
  expect(target.tree).toHaveLength(2);
  expect(target.tree[0]).toHaveProperty("children", []);
});

test("group deletion is atomic and duplication preserves subtrees", async () => {
  const e = editor();
  await e.commit({ version: 13, shapes: ["a", "b"].map((id, i) => ({ id, name: id, kind: "rectangle", points: [{x: i * 20,y: 0}, {x: i * 20 + 10,y: 10}], radius: 0, rotation: 0 })) });
  e.selected = ["a", "b"];
  const group = await e.newGroup(true);
  await e.toggleGroupState(group!, "locked");
  e.delete();
  await e.transactionQueue;
  expect(e.document.shapes).toHaveLength(2);
  await e.duplicate();
  expect(e.tree).toHaveLength(2);
  expect(e.document.shapes).toHaveLength(4);
  const copied = e.tree[0];
  expect(copied.kind).toBe("group");
  expect(e.selectedGroups).toEqual([]);
  if (copied.kind !== "group") throw Error("Expected group");
  e.selectGroup(copied.id);
  expect(e.selectionLocked).toBe(false);
  e.delete(); await e.transactionQueue;
  expect(e.document.shapes).toHaveLength(2);
  expect(e.tree).toHaveLength(1);
});

test("hidden group outlines are excluded from mirror references", async () => {
  const e = editor();
  await e.commit({ version: 13, shapes: [{ id: "r", name: "Rectangle", kind: "rectangle", points: [{x: 20,y: 20}, {x: 100,y: 70}], radius: 0, rotation: 0 }] });
  e.selected = ["r"];
  const group = await e.newGroup(true);
  openTransform(e, "mirror");
  expect(e.mirrorTargetAt({x: 20,y: 40})?.axis).toBe("edge");
  e.cancel();
  await e.toggleGroupState(group!, "hidden");
  openTransform(e, "mirror");
  expect(e.mirrorTargetAt({x: 20,y: 40})?.axis).not.toBe("edge");
});

test("outline tools reject text without cancelling; Trim requires compatible targets while stitching accepts mixed selections", () => {
  const e = editor();
  e.document.shapes = [{ ...shape, id: "text", kind: "text", text: "Label" }, shape];
  e.selected = ["text"];
  openTransform(e, "move");
  expect(e.canTrim).toBe(false);
  expect(e.canStitch).toBe(false);
  e.activateTrim();
  e.activateStitch();
  expect(e.transformTool).toBe("move");
  expect(e.trimMode).toBe(false);
  expect(e.stitchMode).toBe(false);
  expect(e.canUndo).toBe(false);
  e.selected = ["text", shape.id];
  expect(e.canTrim).toBe(false);
  expect(e.canStitch).toBe(true);
  e.document = {
    ...e.document,
    shapes: e.document.shapes.map((s) =>
      s.id === shape.id ? { ...s, locked: true } : s,
    ),
  };
  expect(e.canTrim).toBe(false);
  expect(e.canStitch).toBe(false);
});

test('measurement commits once after three points and supports exact signed offset and cancellation', async () => {
  const e = editor();
  e.setMode('measurement');
  e.addPoint({x:0,y:0});
  e.addPoint({x:40,y:0});
  expect(e.document.shapes).toHaveLength(0);
  expect(e.measurementFields).toEqual(['Offset']);
  e.adjustConstructionCount(2);
  expect(e.constructionPreview?.measurementSections).toBe(3);
  e.measurementLocks.Offset = -15;
  e.addPoint({x:20,y:50});
  await vi.waitFor(() => expect(e.document.shapes).toHaveLength(1));
  expect(e.document.shapes[0].measurementOffset).toBe(-15);
  expect(e.document.shapes[0].measurementSections).toBe(3);
  await e.transact('undo');
  expect(e.document.shapes).toHaveLength(0);
  e.addPoint({x:0,y:0});
  e.addPoint({x:0,y:0});
  expect(e.pending).toHaveLength(1);
  e.cancel();
  expect(e.pending).toHaveLength(0);
  expect(e.document.shapes).toHaveLength(0);
});

test("indicators support both placement gestures and one undo step", async () => {
  for (const mode of ["arrow", "arrow-head", "crosshair", "size-square", "size-ruler"] as const) {
    for (const drag of [false,true]) {
      const e=editor(); e.setMode(mode);
      const a={x:100,y:100}, b={x:200,y:180};
      e.pointerDown(a,0,false,false);
      if (drag) { e.pointerMove(b,false,false); e.pointerUp(b); }
      else { e.pointerUp(a); e.pointerMove(b,false,false); e.pointerDown(b,0,false,false); e.pointerUp(b); }
      await vi.waitFor(()=>expect(e.document.shapes).toHaveLength(1));
      expect(e.document.shapes[0].kind).toBe(mode);
      expect(e.mode).toBe(mode);
      await e.transact("undo");
      expect(e.document.shapes).toHaveLength(0);
    }
  }
});

test("cancel and switching modes discard pending indicators",()=>{
  const e=editor(); e.setMode("crosshair");
  e.pointerDown({x:100,y:100},0,false,false); e.pointerUp();
  expect(e.pending).toHaveLength(1);
  e.cancel(); expect(e.pending).toHaveLength(0);
  e.pointerDown({x:100,y:100},0,false,false); e.pointerUp();
  e.setMode("size-ruler");
  expect(e.pending).toHaveLength(0); expect(e.document.shapes).toHaveLength(0);
});

test("square guides constrain numeric resizing for the whole selection", async()=>{
  const e=editor(); e.setMode("size-square");
  e.finish([{x:0,y:0},{x:20,y:10}]);
  await vi.waitFor(()=>expect(e.document.shapes).toHaveLength(1));
  e.setMode("select");
  e.selected=[e.document.shapes[0].id];
  await e.activateTransform("scale");
  e.setTransformValues({sx:2});
  expect(e.transformValues.sx).toBe(2);
  expect(e.transformValues.sy).toBe(2);
  expect(e.transformError).toBe("");
  expect(e.canTrim).toBe(false); expect(e.canStitch).toBe(false);
});

test("measurement tool angles snap in eight directions without changing square placement",()=>{
  const e=editor();
  for (const mode of ["arrow","arrow-head","crosshair","size-ruler","measurement"] as const) {
    e.setMode(mode); e.pending=[{x:10,y:20}];
    for(let i=0;i<8;i++) {
      const angle=i*Math.PI/4+0.1;
      const p=e.drawingPoint({x:10+30*Math.cos(angle),y:20+30*Math.sin(angle)},true,true);
      expect(p.x).toBeCloseTo(10+30*Math.cos(i*Math.PI/4));
      expect(p.y).toBeCloseTo(20+30*Math.sin(i*Math.PI/4));
    }
    const raw={x:37,y:29};
    expect(e.drawingPoint(raw,true,false)).toEqual(raw);
  }
  e.setMode("measurement"); e.pending=[{x:0,y:0},{x:20,y:10}];
  expect(e.drawingPoint({x:30,y:18},true,true)).toEqual({x:30,y:18});
});

test("initialization accepts the current worker document version", async () => {
  const e = new Controller();
  await e.initialize();
  expect(e.ready).toBe(true);
  expect(e.document.version).toBe(emptyDocument().version);
  expect(e.message).not.toContain("expects document version");
});

test("initialization rejects a stale worker document version", async () => {
  const e = new Controller();
  vi.spyOn(e.core, "request").mockResolvedValue({document:{...emptyDocument(),version:15},revision:0,canUndo:false,canRedo:false});
  await e.initialize();
  expect(e.ready).toBe(false);
  expect(e.message).toContain(`expects document version ${DOCUMENT_VERSION}, but geometry worker returned 15`);
});

test("unit preferences leave document, grid and history unchanged", () => {
  const e = editor();
  const document = JSON.stringify(e.document), revision = e.revision, dirty = e.dirty;
  const grid = e.gridSize;
  for (const units of ["in-fractional", "in-decimal", "mm"] as const) {
    const before = e.uiSnapshot();
    e.units = units;
    e.preferences();
    expect(e.uiSnapshot()).not.toBe(before);
    expect(JSON.stringify(e.document)).toBe(document);
    expect(e.revision).toBe(revision);
    expect(e.dirty).toBe(dirty);
    expect(e.gridSize).toBe(grid);
  }
});

test("annotation selection bounds and reset pivots follow displayed units", async () => {
  const { construct } = await import("./construction");
  const { bounds } = await import("../model/geometry");
  for (const kind of ["measurement", "size-ruler"] as const) {
    const e = editor();
    const shape = { ...construct(kind, [{x:0,y:0},{x:50.8,y:0},{x:10,y:12}]), id: "annotation", name: "Annotation" };
    e.document = { ...emptyDocument(), shapes: [shape] };
    e.selected = [shape.id];
    for (const units of ["mm", "in-fractional", "in-decimal"] as const) {
      e.units = units;
      const expected = bounds([shape], units);
      expect(e.selectionBounds).toEqual(expected);
      e.resetPivot();
      expect(e.transformPivot).toEqual({x:expected.x + expected.width/2, y:expected.y + expected.height/2});
    }
  }
});

test("selection tools require idle drawing and a committed selection", () => {
  const e = editor();
  e.setTool("rectangle");
  expect(e.selectionToolsAvailable).toBe(false);
  e.selected = ["shape"];
  expect(e.selectionToolsAvailable).toBe(true);
  e.pending = [{ x: 0, y: 0 }];
  expect(e.selectionToolsAvailable).toBe(false);
  e.pending = [];
  e.drawingDown = { pixel: { x: 0, y: 0 }, point: { x: 0, y: 0 }, initial: true };
  expect(e.selectionToolsAvailable).toBe(false);
  e.drawingDown = null;
  e.busy = true;
  expect(e.selectionToolsAvailable).toBe(false);
});

test('print view commits preserve sources across worker serialization and reject geometry edits', async()=>{
 const e=new Controller();await e.initialize();
 await e.commit({...e.document,shapes:[{id:'source',name:'Source',kind:'rectangle',points:[{x:0,y:0},{x:40,y:20}],radius:0,rotation:0}]});
 e.printLayoutActive=true;
 const print={id:'layout',name:'A4',width:210,height:297,margin:10,units:'mm' as const,pages:[{column:0,row:0}],instances:[],tree:[]};
 expect(await e.commit({...e.document,printLayouts:[print]})).toBe(true);
 expect(await e.commit({...e.document,shapes:e.document.shapes.map(s=>({...s,radius:2}))})).toBe(false);
 expect(e.document.shapes[0].radius).toBe(0);
});

test('print overflow rejects a source edit without a partial document or history entry',async()=>{
 const e=new Controller();await e.initialize();
 const shape={id:'source',name:'Source',kind:'rectangle' as const,points:[{x:0,y:0},{x:40,y:20}],radius:0,rotation:0};
 await e.commit({...e.document,shapes:[shape],printLayouts:[{id:'layout',name:'A4',width:210,height:297,margin:10,units:'mm',pages:[{column:0,row:0}],instances:[{id:'copy',sourceId:'source',x:95,y:100,rotation:0}]}]});
 const original=e.document,revision=e.revision;
 expect(await e.commit({...original,shapes:[{...shape,points:[{x:0,y:0},{x:1e6,y:1e6}]}]})).toBe(false);
 expect(e.document).toEqual(original);expect(e.revision).toBe(revision);expect(e.message).toContain('500');
});

test("Fit restores the default view on an empty grid without changing history", () => {
  const e = editor();
  const initial = { zoom: e.zoom, pan: { ...e.pan } };
  const document = e.document;
  const notify = vi.spyOn(e, "notify");
  e.wheel({ x: 400, y: 300 }, 0, -500, true);
  e.wheel({ x: 400, y: 300 }, 120, 160, false);
  notify.mockClear();
  e.fit();
  expect({ zoom: e.zoom, pan: e.pan }).toEqual(initial);
  expect(notify).toHaveBeenCalled();
  expect(e.document).toBe(document);
  expect(e.canUndo).toBe(false);
});

test.each([1, 2, 5])("panning preserves tools and selection for %i objects", (count) => {
  const e = editor();
  e.selected = Array.from({ length: count }, (_, i) => String(i));
  e.selectedGroups = ["group"];
  const selection = [...e.selected];
  const document = e.document;
  const revision = e.revision;
  for (const space of [false, true]) {
    e.space = space;
    e.pointerDown({ x: 300, y: 300 }, space ? 0 : 1, false, false);
    expect(e.selectionToolsAvailable).toBe(true);
    e.pointerMove({ x: 320, y: 330 }, false);
    expect(e.selectionToolsAvailable).toBe(true);
    e.pointerUp();
    expect(e.selectionToolsAvailable).toBe(true);
    expect(e.selected).toEqual(selection);
    expect(e.selectedGroups).toEqual(["group"]);
  }
  expect(e.document).toBe(document);
  expect(e.revision).toBe(revision);
});

function runFixture() {
  const shape: import("../model/project").Shape={id:"run-source",name:"Source",kind:"line",points:[{x:0,y:5},{x:100,y:5}],radius:0,rotation:0};
  const group: import("../model/stitchGeometry").StitchGroup={id:"counted",shapeId:shape.id,edges:["line:2:edge:0"],side:1,closed:false,settings:{style:"round",roundDiameter:.8,spacing:3.38,inset:0,alignment:"start",startClearance:0,endClearance:0,holeCount:2}};
  return {shape,group};
}

test("counted continuations move together, freeze after preceding-run deletion, and cancel atomically",async()=>{
 const e=editor(), {shape,group}=runFixture();
 await e.commit({version:20,shapes:[shape],stitchGroups:[group]});
 const revision=e.revision;
 e.activateStitch(); e.stitchSelected=[group.id];
 await e.continueStitchRun();
 const second=e.stitchGroups[1];
 expect(e.stitchGeometry(shape,second).distances[0]).toBeCloseTo(6.76);
 e.setContinuationGap(5);
 await vi.waitFor(()=>expect(e.stitchGroups[1].continuation?.gap).toBe(5));
 e.stitchSelected=[group.id];
 e.setStitchSettings({...group.settings,holeCount:3});
 expect(e.stitchGeometry(shape,e.stitchGroups[1]).distances[0]).toBeCloseTo(11.76);
 await e.deleteStitches();
 expect(e.stitchGroups).toHaveLength(1);
 expect(e.stitchGroups[0].continuation).toBeUndefined();
 expect(e.stitchGeometry(shape,e.stitchGroups[0]).distances[0]).toBeCloseTo(11.76);
 expect(e.revision).toBe(revision);
 e.escapeStitch();
 expect(e.stitchMode).toBe(true);
 expect(e.stitchGroups).toHaveLength(1);
 expect(e.stitchGroups[0].id).toBe(group.id);
});

test("receiving-layer registration, detach, save and undo preserve hole positions",async()=>{
 const e=editor(), {shape,group}=runFixture();
 const receiver: import("../model/project").Shape={id:"receiving",name:"Receiving",kind:"rectangle",points:[{x:200,y:0},{x:250,y:20}],radius:0,rotation:0};
 await e.commit({version:20,shapes:[shape,receiver],stitchGroups:[group]});
 e.activateStitch(); e.stitchSelected=[group.id];
 e.beginStitchTransfer();
 e.updateStitchTransfer({x:250,y:5},true);
 e.stitch.transferPlacement!.phase="placed";
 await e.placeStitchTransfer();
 expect(e.document.stitchTransfers).toHaveLength(1);
 const id=e.document.stitchTransfers![0].id;
 await e.removeStitchTransfer(id,true);
 expect(e.document.stitchTransfers).toHaveLength(0);
 const detached=e.stitchGroups.find(g=>g.id!==group.id)!;
 const guide=e.document.shapes.find(s=>s.id===detached.shapeId)!;
 expect(guide.stitchParentId).toBe(receiver.id);
 expect(detached.holes).toBeUndefined();
 expect(e.stitchGeometry(guide,detached).holes[0].point.x).toBeCloseTo(200);
 await e.applyStitch();
 await e.transact("undo");
 expect(e.document.stitchTransfers).toHaveLength(1);
 expect(e.stitchGroups).toHaveLength(1);
});

test("Shift-click selects multiple individual holes without changing line settings",async()=>{
 const e=editor(), {shape,group}=runFixture();
 await e.commit({version:20,shapes:[shape],stitchGroups:[group]});
 e.activateStitch();
 e.stitchClick({x:0,y:5},false,false,true);
 e.stitchClick({x:3.38,y:5},true,false,true);
 expect(e.stitchHoleNumbers).toEqual([1,2]);
 e.stitchClick({x:0,y:5},true,false,true);
 expect(e.stitchHoleNumbers).toEqual([2]);
 expect(e.stitchGroups[0].settings).toEqual(group.settings);
});

test("a failed Apply retains the staged stitching session for correction",async()=>{
 const e=editor(), {shape,group}=runFixture();
 await e.commit({version:20,shapes:[shape],stitchGroups:[group]});
 e.activateStitch(); e.stitchSelected=[group.id];
 e.setStitchSettings({...group.settings,holeCount:3});
 const baseline=e.stitch.original;
 e.message="Worker refused the operation";
 vi.spyOn(e,"commit").mockResolvedValueOnce(false);
 await e.applyStitch();
 expect(e.stitchMode).toBe(true);
 expect(e.stitch.original).toBe(baseline);
 expect(e.stitchGroups[0].settings.holeCount).toBe(3);
 expect(e.stitch.error).toContain("Worker refused");
});

test("Alt replaces, Alt+Shift adds object stitching, and transfer accepts multiple source pieces",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const other={...shape,id:"other",points:[{x:0,y:25},{x:100,y:25}]};
 const second={...group,id:"other-line",shapeId:other.id};
 await e.commit({version:21,shapes:[shape,other],stitchGroups:[group,second]});
 e.activateStitch();e.stitchSelected=[second.id];
 e.stitchClick({x:50,y:5},false,true);
 expect(e.stitchSelected).toEqual([group.id]);
 e.stitchClick({x:50,y:25},true,true);
 expect(e.stitchSelected).toEqual([group.id,second.id]);
 expect(e.transferStitchReason).toBe("");
 e.beginStitchTransfer();expect(e.stitchTransferGhosts).toHaveLength(2);
});

test("transfer preview rotates with shared modifiers and places all eligible pieces in one transaction",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const pieces=["backing","lining"].map(id=>({id,name:id,kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0}));
 await e.commit({version:21,shapes:[shape,...pieces],stitchGroups:[group]});
 const revision=e.revision;
 e.activateStitch();e.stitchSelected=[group.id];e.beginStitchTransfer();
 e.updateStitchTransfer({x:250,y:10},true);
 const pixel=e.screen({x:250,y:10});
 e.wheel(pixel,0,-100,true,{ctrlKey:true,altKey:true});
 expect(e.stitch.transferPlacement?.angle).toBe(0);
 expect(e.zoom).toBeGreaterThan(3);
 e.wheel(pixel,0,100,true,{ctrlKey:true,altKey:true});
 expect(e.stitch.transferPlacement?.angle).toBe(0);
 expect(e.stitchTransferPreview.transfers).toHaveLength(2);
 e.stitch.transferPlacement!.phase="placed";
 await e.placeStitchTransfer();
 expect(e.document.stitchTransfers).toHaveLength(2);
 expect(e.revision).toBe(revision+1);
 expect(e.stitch.transferPlacement).toBeNull();
 expect(e.message).toContain("backing");expect(e.message).toContain("lining");
 await e.transact("undo");expect(e.document.stitchTransfers ?? []).toHaveLength(0);
});

test("Ctrl-click picks the painted area of a large hole at high zoom",async()=>{
 const e=editor(),{shape,group}=runFixture();group.settings.roundDiameter=5;
 await e.commit({version:21,shapes:[shape],stitchGroups:[group]});e.zoom=100;
 e.activateStitch();e.stitchClick({x:-2.4,y:5},false,false,true);
 expect(e.stitch.holeSelection).toEqual([{groupId:group.id,number:1}]);
});

test("a rejected transfer keeps staged edits and the preview without committing history",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const target={id:"target",name:"Target",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const other={...group,id:"not-selected",settings:{...group.settings,inset:3,startClearance:30}};
 await e.commit({version:21,shapes:[shape,target],stitchGroups:[group,other]});
 e.activateStitch();e.stitchSelected=[group.id];e.setStitchSettings({...group.settings,holeCount:3});
 e.beginStitchTransfer();e.updateStitchTransfer({x:250,y:10},true);
 expect(e.stitchTransferPreview.transfers.map(t=>t.masterId)).toEqual([group.id]);
 const revision=e.revision,baseline=e.stitch.original;
 const request=e.core.request.bind(e.core);
 vi.spyOn(e.core,"request").mockImplementation((op,...args)=>op==="commit" ? Promise.reject(Error("Worker refused")) : request(op,...args));
 e.stitch.transferPlacement!.phase="placed";
 await e.placeStitchTransfer();
 expect(e.revision).toBe(revision);expect(e.stitch.transferPlacement).not.toBeNull();
 expect(e.stitch.original).toBe(baseline);expect(e.stitchGroups[0].settings.holeCount).toBe(3);
 expect(e.document.stitchTransfers ?? []).toHaveLength(0);
});

test("copying a receiver retains editable detached guides and remaps their parent",async()=>{
 const {detachTransfer,makeTransfer}=await import("../model/stitchLayers");
 const source=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const doc:Doc={version:21,shapes:[shape,receiver],stitchGroups:[group]};
 const detached=detachTransfer(doc,makeTransfer(doc,group.id,receiver,{x:250,y:10},0,"placement"));
 await source.commit({...doc,shapes:[...doc.shapes,...detached.shapes],stitchGroups:[group,...detached.groups]});
 source.selected=[receiver.id];source.pointerMove(source.screen({x:200,y:0}),false);
 const copied=source.copyObjects()!;
 const target=editor();target.pointerMove(target.screen({x:0,y:0}),false);
 await target.pasteObjects(copied);
 expect(target.document.shapes).toHaveLength(2);
 const guide=target.document.shapes.find(s=>s.stitchParentId)!;
 const piece=target.document.shapes.find(s=>s.id===guide.stitchParentId)!;
 expect(piece.id).not.toBe(receiver.id);
 const run=target.stitchGroups[0];expect(run.holes).toBeUndefined();
 expect(target.stitchGeometry(guide,run).holes[0].point.x).toBeCloseTo(0);
 expect(target.stitchGeometry(guide,{...run,settings:{...run.settings,spacing:4}}).holes[1].point.x).toBeCloseTo(4);
});

test("contextual tools preview, switch without history, and apply once",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const other={...shape,id:"other",points:[{x:0,y:25},{x:100,y:25}]};
 const second={...group,id:"second",shapeId:other.id};
 await e.commit({version:21,shapes:[shape,other],stitchGroups:[group,second]});
 const revision=e.revision;
 e.activateStitch();e.stitchSelected=[group.id,second.id];
 await e.activateStitchTool("link");
 expect(e.stitch.tool).toBe("link");expect(e.document.stitchLinks).toHaveLength(1);
 expect(e.revision).toBe(revision);
 await e.activateStitchTool("delete");
 expect(e.document.stitchLinks ?? []).toHaveLength(0);expect(e.stitchGroups).toHaveLength(0);
 expect(e.revision).toBe(revision);
 e.cancelStitchOperation();expect(e.stitchGroups).toHaveLength(2);expect(e.stitch.tool).toBeNull();
 expect(e.stitchSelected).toEqual([group.id,second.id]);
 await e.activateStitchTool("link");await e.applyStitch();
 expect(e.revision).toBe(revision+1);expect(e.stitch.tool).toBeNull();
 expect(e.stitchMode).toBe(true);expect(e.document.stitchLinks).toHaveLength(1);
 await e.transact("undo");expect(e.document.stitchLinks ?? []).toHaveLength(0);
});

test("switching tools drops dimensions, while selecting an active tool keeps its preview",async()=>{
 const e=editor(),{shape,group}=runFixture();
 await e.commit({version:21,shapes:[shape],stitchGroups:[group]});
 e.activateStitch();e.stitchSelected=[group.id];e.setStitchSettings({...group.settings,spacing:4});
 await e.activateStitchTool("line");expect(e.stitchGroups[0].settings.spacing).toBe(4);
 await e.activateStitchTool("continue");expect(e.stitchGroups[0].settings.spacing).toBe(3.38);
 expect(e.stitchGroups).toHaveLength(2);expect(e.stitch.tool).toBe("continue");
 e.cancelStitchOperation();expect(e.stitchGroups).toHaveLength(1);
 expect(e.stitchToolReason("split")).toContain("full-length");
});

test("split preview changes rebuild from the unsplit baseline and failed Apply retains the tool",async()=>{
 const e=editor();
 const shape={id:"path",name:"Path",kind:"polyline" as const,points:[{x:0,y:0},{x:50,y:0},{x:50,y:50},{x:100,y:50}],radius:0,rotation:0};
 const {stitchEdges}=await import("../model/stitchGeometry");
 const {group}=runFixture();
 const merged={...group,shapeId:shape.id,edges:stitchEdges(shape).map(e=>e.key),settings:{...group.settings,holeCount:undefined}};
 await e.commit({version:21,shapes:[shape],stitchGroups:[merged]});
 e.activateStitch();e.stitchSelected=[group.id];await e.activateStitchTool("split");
 expect(e.stitchGroups).toHaveLength(3);
 e.stitchSplitMethod="junction";e.stitchSplitJunction=1;await e.previewStitchOperation();
 expect(e.stitchGroups).toHaveLength(2);
 const request=e.core.request.bind(e.core);
 vi.spyOn(e.core,"request").mockImplementation((op,...args)=>op==="commit" ? Promise.reject(Error("Refused")) : request(op,...args));
 await e.applyStitch();expect(e.stitch.tool).toBe("split");expect(e.stitchGroups).toHaveLength(2);
 expect(e.stitch.error).toContain("Refused");
 e.cancelStitchOperation();expect(e.stitchGroups).toHaveLength(1);
});

test("a geometry exception leaves the contextual operation cancellable without partial state",async()=>{
 const e=editor(),{shape,group}=runFixture();
 await e.commit({version:21,shapes:[shape],stitchGroups:[group]});
 const revision=e.revision;e.activateStitch();e.stitchSelected=[group.id];
 vi.spyOn(e,"deleteStitches").mockRejectedValueOnce(Error("Invalid continuation geometry"));
 await e.activateStitchTool("delete");
 expect(e.stitch.error).toContain("Invalid continuation geometry");
 expect(e.stitch.tool).toBe("delete");expect(e.stitchToolPending).toBe(false);
 expect(e.canApplyStitchTool).toBe(false);expect(e.stitchGroups).toHaveLength(1);expect(e.revision).toBe(revision);
 e.cancelStitchOperation();expect(e.stitch.error).toBe("");expect(e.stitchSelected).toEqual([group.id]);
});

test("merge accepts three lines in selection order and refuses a disconnected intermediate chain",async()=>{
 const {stitchEdges}=await import("../model/stitchGeometry");
 const {defaultStitchSettings}=await import("../model/stitch");
 const e=editor();
 const shape={id:"multi",name:"Multi",kind:"polyline" as const,points:[{x:0,y:0},{x:50,y:0},{x:50,y:50},{x:100,y:50}],radius:0,rotation:0};
 const groups=stitchEdges(shape).map((edge,i)=>({id:`line${i}`,shapeId:shape.id,edges:[edge.key],side:1 as const,closed:false,settings:{...defaultStitchSettings,inset:0}}));
 await e.commit({version:21,shapes:[shape],stitchGroups:groups});
 e.activateStitch();e.stitchSelected=groups.map(g=>g.id);await e.activateStitchTool("merge");
 expect(e.stitch.error).toBe("");expect(e.stitchGroups).toHaveLength(1);expect(e.stitchGroups[0].edges).toHaveLength(3);
 e.cancelStitchOperation();e.stitchSelected=[groups[0].id,groups[2].id,groups[1].id];
 await e.activateStitchTool("merge");expect(e.stitch.error).toMatch(/connected/);expect(e.stitchGroups).toHaveLength(3);
});

test("transfer preview and render document reuse one immutable result per pose",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 await e.commit({version:21,shapes:[shape,receiver],stitchGroups:[group]});
 e.activateStitch();e.stitchSelected=[group.id];e.beginStitchTransfer();e.updateStitchTransfer({x:250,y:10},true);
 const preview=e.stitchTransferPreview,render=e.stitchTransferRenderDocument;
 for(let i=0;i<100;i++){expect(e.stitchTransferPreview).toBe(preview);expect(e.stitchTransferRenderDocument).toBe(render);}
 e.updateStitchTransfer({x:251,y:10},true);expect(e.stitchTransferPreview).not.toBe(preview);
 expect(e.stitchTransferPreview.transfers[0].id).toBe(preview.transfers[0].id);
});

test("Continue run stages an invalid default gap for correction and keeps Auto available",async()=>{
 const e=editor(),{shape,group}=runFixture();group.settings.holeCount=2;
 group.settings.spacing=40;
 await e.commit({version:21,shapes:[shape],stitchGroups:[group]});e.activateStitch();e.stitchSelected=[group.id];
 await e.activateStitchTool("continue");
 expect(e.stitchGroups).toHaveLength(2);e.setContinuationGap(100);expect(e.stitch.error).not.toBe("");
 e.setContinuationGap(5);await vi.waitFor(()=>expect(e.stitch.error).toBe(""));
 const continued=e.stitchGroups[1];e.setStitchSettings({...continued.settings,spacing:5,holeCount:undefined});
 expect(e.stitch.error).toBe("");expect(e.stitchGeometry(shape,e.stitchGroups[1]).holes.length).toBeGreaterThan(1);
});

test("pointer bursts coalesce and a cancelled placement rejects queued input",async()=>{
 const e=editor(),{shape,group}=runFixture();await e.commit({version:21,shapes:[shape],stitchGroups:[group]});
 e.activateStitch();e.stitchSelected=[group.id];e.beginStitchTransfer();
 const callbacks:FrameRequestCallback[]=[];vi.stubGlobal("requestAnimationFrame",(cb:FrameRequestCallback)=>{callbacks.push(cb);return 1;});
 try {
  e.queueStitchTransferPointer({x:20,y:20},true);e.queueStitchTransferPointer({x:30,y:30},true);
  expect(callbacks).toHaveLength(1);callbacks.shift()!(0);expect(e.stitch.transferPlacement?.center).toEqual({x:30,y:30});
  e.queueStitchTransferPointer({x:40,y:40},true);e.cancelStitchOperation();callbacks.shift()!(0);expect(e.stitch.transferPlacement).toBeNull();
 }finally{vi.unstubAllGlobals();}
});

test("transfer left-click stages, freezes and repositions without history until Apply",async()=>{
 const e=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:30}],radius:0,rotation:0};
 await e.commit({version:21,shapes:[shape,receiver],stitchGroups:[group]});const revision=e.revision;
 e.activateStitch();e.stitchSelected=[group.id];e.beginStitchTransfer();
 expect(e.canApplyStitchTool).toBe(false);
 await e.placeStitchTransfer();expect(e.revision).toBe(revision);expect(e.stitch.transferPlacement?.phase).toBe("hover");
 e.stitchClick({x:250,y:10},false,true);expect(e.stitch.transferPlacement?.phase).toBe("placed");
 expect(e.revision).toBe(revision);expect(e.document.stitchTransfers ?? []).toHaveLength(0);
 e.queueStitchTransferPointer({x:50,y:50},true);expect(e.stitch.transferPlacement?.center).toEqual({x:250,y:10});
 e.wheel({x:10,y:10},0,100,false,{altKey:true});expect(e.stitch.transferPlacement?.center).toEqual({x:250,y:10});
 const angle=e.stitch.transferPlacement!.angle;e.wheel({x:50,y:50},0,-100,true);
 expect(e.stitch.transferPlacement?.angle).toBe(angle);expect(e.stitch.transferPlacement?.center).toEqual({x:250,y:10});
 e.stitchClick({x:255,y:15},false,true);expect(e.document.stitchTransfers ?? []).toHaveLength(0);
 await e.applyStitch();expect(e.revision).toBe(revision+1);expect(e.document.stitchTransfers).toHaveLength(1);
});

test("Auto-filled rectangle sections cannot start Continue run",async()=>{
 const e=editor(),{group}=runFixture();
 const shape={id:"rectangle",name:"Rectangle",kind:"rectangle" as const,points:[{x:0,y:0},{x:100,y:40}],radius:0,rotation:0};
 await e.commit({version:21,shapes:[shape],stitchGroups:[{...group,shapeId:shape.id,edges:["rectangle:2:edge:1"],settings:{...group.settings,inset:3,holeCount:undefined}}]});
 e.activateStitch();e.stitchSelected=[group.id];expect(e.stitchToolReason("continue")).toContain("fixed hole count");
 await e.activateStitchTool("continue");expect(e.stitchGroups).toHaveLength(1);
});

test("focus loss preserves construction points and locks without committing", () => {
  const e = editor();
  e.pending = [{ x: 10, y: 20 }];
  const pending = e.pending;
  e.measurementLocks = { width: 25 };
  const revision = e.revision;
  e.space = true;
  e.drawingShift = true;
  e.pauseGesture();
  e.pauseGesture();
  e.pointerUp();
  expect(e.pending).toBe(pending);
  expect(e.measurementLocks).toEqual({ width: 25 });
  expect(e.revision).toBe(revision);
  expect(e.space).toBe(false);
  expect(e.drawingShift).toBe(false);
});

test("focus loss preserves stitching sessions and their draft", () => {
  const e = editor();
  e.activateStitch();
  const original = e.stitch.original;
  const draft = e.stitch.draft;
  e.pauseGesture();
  expect(e.stitchMode).toBe(true);
  expect(e.stitch.original).toBe(original);
  expect(e.stitch.draft).toBe(draft);
});

test("a rejected property preview cannot overwrite the status after its field commits", async () => {
  const e = editor();
  await e.commit({ version: 5, shapes: [shape] });
  let rejectPreview!: (error: Error) => void;
  const request = e.core.request.bind(e.core);
  vi.spyOn(e.core, "request").mockImplementation((op, revision, next) =>
    op === "preview"
      ? new Promise((_, reject) => { rejectPreview = reject; })
      : request(op, revision, next),
  );
  e.beginProperty();
  const preview = e.edit("a", { rotation: 20 });
  await e.finishProperty();
  const message = e.message;
  rejectPreview(Error("Stale document revision"));
  await preview;
  expect(e.message).toBe(message);
  expect(e.document.shapes[0].rotation).toBe(20);
  expect(e.preview).toBeNull();
});


test("measurement drag sets endpoints without committing, including release without movement events", async () => {
  for (const move of [false, true]) {
    const e = editor();
    e.setMode("measurement");
    const a = {x:100,y:100}, b = {x:200,y:100};
    e.pointerDown(a,0,false,false);
    if (move) {
      e.pointerMove(b,false);
      expect(e.pending).toHaveLength(1);
      expect(e.constructionPreview).not.toBeNull();
    }
    e.pointerUp(b);
    expect(e.pending).toHaveLength(2);
    expect(e.measurementFields).toEqual(["Offset"]);
    expect(e.document.shapes).toHaveLength(0);
    e.measurementLocks.Offset = 12;
    e.confirmMeasurement();
    await vi.waitFor(() => expect(e.document.shapes).toHaveLength(1));
    expect(e.document.shapes[0].measurementOffset).toBe(12);
    await e.transact("undo");
    expect(e.document.shapes).toHaveLength(0);
  }
});

test("measurement short clicks and cancelled drags leave no committed shapes", () => {
  const e = editor();
  e.setMode("measurement");
  e.pointerDown({x:100,y:100},0,false,false);
  e.pointerUp({x:101,y:100});
  expect(e.pending).toHaveLength(1);
  e.cancel();
  e.pointerDown({x:100,y:100},0,false,false);
  e.pointerMove({x:200,y:150},false);
  e.cancel();
  e.pointerUp({x:200,y:150});
  expect(e.pending).toHaveLength(0);
  expect(e.document.shapes).toHaveLength(0);
});

test.each([.5,8])("Shift-add bridges a rounded corner of radius %s in either direction",async radius=>{
 const e=editor();
 const {stitchEdges,insideStitchSide}=await import("../model/stitchGeometry");
 const {defaultStitchSettings}=await import("../model/stitch");
 const shape={id:"rounded",name:"Rounded",kind:"rectangle" as const,points:[{x:0,y:0},{x:40,y:30}],radius,rotation:0};
 const keys=stitchEdges(shape).map(e=>e.key);
 const base={shapeId:shape.id,side:insideStitchSide(shape),settings:{...defaultStitchSettings,inset:.2},closed:false};
 for(const [from,to] of [[0,2],[2,0],[6,0]]) {
   await e.commit({...emptyDocument(),shapes:[shape],stitchGroups:[{...base,id:"first",edges:[keys[from]]}]});
   const target={...base,id:"preview",edges:[keys[to]]};
   const joined=e.stitchPlacement(target,true);
   expect(joined.next.edges).toHaveLength(3);
   expect(joined.next.edges).toContain(keys[from]);expect(joined.next.edges).toContain(keys[to]);
   expect(joined.absorbed).toEqual(["first"]);
   expect(e.stitchPlacement(target,false).next.edges).toEqual([keys[to]]);
 }
});

test("receiver clipboard keeps same-editor live sources and falls back in another editor",async()=>{
 const {makeTransfer}=await import("../model/stitchLayers");
 const e=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const doc:Doc={...emptyDocument(),shapes:[shape,receiver],stitchGroups:[group]};
 await e.commit({...doc,stitchTransfers:[makeTransfer(doc,group.id,receiver,{x:250,y:10},0,"placement")]});
 e.selected=[receiver.id];e.pointerMove(e.screen({x:200,y:0}),false);
 const text=e.copyObjects()!;
 await e.pasteObjects(text);
 expect(e.document.stitchTransfers).toHaveLength(2);
 expect(e.document.stitchTransfers![1].masterId).toBe(group.id);
 expect(e.document.shapes).toHaveLength(3);
 const other=editor();other.pointerMove(other.screen({x:0,y:0}),false);
 await other.pasteObjects(text);
 expect(other.document.stitchTransfers ?? []).toHaveLength(0);
 expect(other.stitchGroups.length).toBeGreaterThan(0);
 expect(other.document.shapes.some(s=>s.stitchParentId)).toBe(true);
});

test("multi-source transfers preserve hole distances under shared rotation and undo",async()=>{
 const {receivingStitches}=await import("../model/stitchLayers");
 const e=editor(),{shape,group}=runFixture();
 const other={...shape,id:"other",rotation:30,points:[{x:0,y:35},{x:100,y:35}]};
 const second={...group,id:"second",shapeId:other.id};
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:150,y:-100},{x:450,y:200}],radius:0,rotation:0};
 await e.commit({...emptyDocument(),shapes:[shape,other,receiver],stitchGroups:[group,second]});
 const before=[e.stitchGeometry(shape,group).holes[0].point,e.stitchGeometry(other,second).holes[0].point];
 e.activateStitch();e.stitchSelected=[group.id,second.id];e.beginStitchTransfer();
 e.stitch.transferPlacement!.angle=47;e.updateStitchTransfer({x:300,y:50},true);
 const transfers=e.stitchTransferPreview.transfers;
 expect(transfers).toHaveLength(2);
 const after=transfers.map(t=>receivingStitches(e.document,t).geometry.holes[0].point);
 expect(Math.hypot(after[1].x-after[0].x,after[1].y-after[0].y)).toBeCloseTo(Math.hypot(before[1].x-before[0].x,before[1].y-before[0].y),6);
 e.cancelStitchOperation();expect(e.document.stitchTransfers ?? []).toHaveLength(0);
});

test("duplicate receiver preserves external source and duplicates internal count links",async()=>{
 const {makeTransfer}=await import("../model/stitchLayers");
 const e=editor(),{shape,group}=runFixture();
 const second={...group,id:"second",settings:{...group.settings,startClearance:20}};
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const doc:Doc={...emptyDocument(),shapes:[shape,receiver],stitchGroups:[group,second],stitchLinks:[{id:1,members:[group.id,second.id]}]};
 await e.commit({...doc,stitchTransfers:[makeTransfer(doc,group.id,receiver,{x:250,y:10},0,"placement")]});
 e.selected=[receiver.id];await e.duplicate();
 expect(e.document.stitchTransfers).toHaveLength(2);
 expect(e.document.stitchTransfers![1].masterId).toBe(group.id);
 e.selected=[shape.id];await e.duplicate();
 expect(e.document.stitchLinks).toHaveLength(2);
 expect(e.document.stitchLinks![1].members.every(id=>id!==group.id && id!==second.id)).toBe(true);
});

test("copy and duplicate nested groups remap source links to the copied stitching",async()=>{
 const {makeTransfer}=await import("../model/stitchLayers");
 const e=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const doc:Doc={...emptyDocument(),shapes:[shape,receiver],stitchGroups:[group],objectTree:[{kind:"group",id:"folder",name:"Assembly",children:[{kind:"group",id:"nested",name:"Nested",children:[{kind:"object",id:shape.id},{kind:"object",id:receiver.id}]}]}]};
 await e.commit({...doc,stitchTransfers:[makeTransfer(doc,group.id,receiver,{x:250,y:10},0,"placement")]});
 e.selectGroup("folder");e.pointerMove(e.screen({x:100,y:100}),false);
 const copied=e.copyObjects()!;
 await e.duplicate();
 const duplicate=e.document.stitchTransfers!.find(t=>t.targetId!==receiver.id)!;
 expect(duplicate.masterId).not.toBe(group.id);
 expect(e.stitchGroups.find(g=>g.id===duplicate.masterId)?.shapeId).not.toBe(shape.id);
 const other=editor();other.pointerMove(other.screen({x:50,y:50}),false);await other.pasteObjects(copied);
 expect(other.document.stitchTransfers).toHaveLength(1);
 const transfer=other.document.stitchTransfers![0];
 expect(transfer.masterId).not.toBe(group.id);
 expect(other.stitchGroups.some(g=>g.id===transfer.masterId)).toBe(true);
 expect(parseProject(JSON.stringify(other.document)).stitchTransfers).toHaveLength(1);
});

test("clipboard falls back when an external source disappears before paste",async()=>{
 const {makeTransfer}=await import("../model/stitchLayers");
 const e=editor(),{shape,group}=runFixture();
 const receiver={id:"receiver",name:"Receiver",kind:"rectangle" as const,points:[{x:200,y:0},{x:300,y:20}],radius:0,rotation:0};
 const doc:Doc={...emptyDocument(),shapes:[shape,receiver],stitchGroups:[group]};
 await e.commit({...doc,stitchTransfers:[makeTransfer(doc,group.id,receiver,{x:250,y:10},0,"placement")]});
 e.selected=[receiver.id];e.pointerMove(e.screen({x:200,y:0}),false);const text=e.copyObjects()!;
 await e.commit({...emptyDocument(),shapes:[receiver]});
 await e.pasteObjects(text);
 expect(e.document.stitchTransfers ?? []).toHaveLength(0);
 expect(e.stitchGroups.length).toBeGreaterThan(0);
});

async function vertexEditor(rotation = 0, closed = false, curve = false) {
  const e = editor();
  await e.commit({ ...emptyDocument(), shapes: [{
    id: "path", name: "Path", kind: curve ? "control-curve" : "polyline",
    points: [{ x: 10, y: 10 }, { x: 110, y: 10 }, { x: 110, y: 110 }, ...(closed ? [{ x: 10, y: 10 }] : [])],
    radius: 0, rotation,
    ...(curve ? { handles: Array.from({ length: closed ? 4 : 3 }, () => ({ incoming: { x: -2, y: -3 }, outgoing: { x: 2, y: 3 } })) } : {}),
  }] });
  e.setMode("select");
  e.selected = ["path"];
  return e;
}

const firstVertex = (e: Controller) => e.handles().find(h => h.kind === "vertex" && h.vertex === 0 && !h.handleSide)!.point;

test.each([
  [30, 5, 0], [30, 20, 45], [5, 30, 90], [-20, 30, 135],
  [-30, 5, 180], [-30, -20, -135], [-5, -30, -90], [20, -30, -45], [0, 0, 0],
])("Shift constrains vertex displacement (%s, %s) to %s degrees", async (dx, dy, degrees) => {
  const e = await vertexEditor();
  const origin = firstVertex(e);
  // Pick up off-center; snapping must still use the vertex itself.
  e.pointerDown(e.screen({ x: origin.x + 1, y: origin.y + 1 }), 0, false, false);
  e.pointerMove(e.screen({ x: origin.x + dx, y: origin.y + dy }), true, false, true);
  const point = e.preview!.shapes[0].points[0];
  const radius = Math.hypot(dx, dy), angle = degrees * Math.PI / 180;
  expect(point.x).toBeCloseTo(origin.x + radius * Math.cos(angle));
  expect(point.y).toBeCloseTo(origin.y + radius * Math.sin(angle));
  expect(e.message).toBe(`Move ${e.formatLength(point.x - origin.x)}, ${e.formatLength(point.y - origin.y)} ${e.unitSymbol}`);
  expect(e.revision).toBe(1);
  e.cancel();
  expect(e.document.shapes[0].points[0]).toEqual(origin);
});

test("vertex constraint follows world axes for rotated closed curves and preserves handles", async () => {
  const e = await vertexEditor(27, true, true);
  const before = e.document;
  const origin = firstVertex(e);
  e.pointerDown(e.screen(origin), 0, false, false);
  e.pointerMove(e.screen({ x: origin.x + 30, y: origin.y + 5 }), true, false, true);
  const preview = e.preview!;
  expect(preview.shapes[0].points[0]).toEqual(preview.shapes[0].points[3]);
  expect(preview.shapes[0].handles).toEqual(before.shapes[0].handles);
  e.pointerUp();
  await vi.waitFor(() => expect(e.revision).toBe(2));
  const moved = firstVertex(e);
  expect(moved.x).toBeCloseTo(origin.x + Math.hypot(30, 5));
  expect(moved.y).toBeCloseTo(origin.y);
  await e.transact("undo");
  expect(e.document).toEqual(before);
});

test("vertex modifiers update stationary previews and pointer release uses current modifiers", async () => {
  const e = await vertexEditor();
  const origin = firstVertex(e), target = { x: origin.x + 30, y: origin.y + 5 };
  e.pointerDown(e.screen(origin), 0, false, false);
  e.pointerMove(e.screen(target), true);
  e.updateVertexModifiers(true, false, true);
  expect(e.preview!.shapes[0].points[0].y).toBeCloseTo(origin.y);
  e.updateVertexModifiers(true, false, false);
  expect(e.preview!.shapes[0].points[0]).toEqual(target);
  e.pointerUp(e.screen(target), true, true);
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.document.shapes[0].points[0].y).toBeCloseTo(origin.y);
});

test("vertex grid/object snapping respects the constrained ray and Alt bypasses it", async () => {
  const e = await vertexEditor();
  const origin = firstVertex(e);
  e.grid = true;
  e.gridSize = 10;
  e.pointerDown(e.screen(origin), 0, false, false);
  const move = (dx: number, dy: number, alt = false) => {
    e.pointerMove(e.screen({ x: origin.x + dx, y: origin.y + dy }), alt, false, true);
    return e.preview!.shapes[0].points[0];
  };
  expect(move(28, 3)).toEqual({ x: 40, y: 10 });
  expect(move(28, 3, true).x).toBeCloseTo(10 + Math.hypot(28, 3));
  e.grid = false;
  e.objects = true;
  e.document.shapes.push({ id: "target", name: "Target", kind: "polyline", points: [{ x: 40, y: 11 }, { x: 100, y: 150 }], rotation: 0, radius: 0 });
  expect(move(28, 3).x).toBeCloseTo(10 + Math.hypot(28, 3));
  expect(move(28, 3).y).toBeCloseTo(10);
  expect(e.snapTarget).toBeNull();
  e.document.shapes[1].points[0].y = 10;
  expect(move(28, 3)).toEqual({ x: 40, y: 10 });
});

test("off-axis grid snapping cannot break a vertex constraint", async () => {
  const e = await vertexEditor();
  e.document.shapes[0].points[0].y = 11;
  const origin = firstVertex(e);
  e.grid = true;
  e.gridSize = 10;
  e.pointerDown(e.screen(origin), 0, false, false);
  e.pointerMove(e.screen({ x: origin.x + 28, y: origin.y + 3 }), false, false, true);
  expect(e.preview!.shapes[0].points[0].x).toBeCloseTo(origin.x + Math.hypot(28, 3));
  expect(e.preview!.shapes[0].points[0].y).toBeCloseTo(origin.y);
  // Releasing Shift at pointer-up commits the unconstrained grid result.
  e.pointerUp(e.screen({ x: 39, y: 12 }), false, false);
  await vi.waitFor(() => expect(e.revision).toBe(2));
  expect(e.document.shapes[0].points[0]).toEqual({ x: 40, y: 10 });
});

test("clicking a rectangle vertex with Shift leaves its geometry and history unchanged", async () => {
  const e = editor();
  e.setMode("rectangle");
  e.addPoint({ x: 0, y: 0 });
  e.addPoint({ x: 100, y: 50 });
  await vi.waitFor(() => expect(e.revision).toBe(1));
  e.setMode("select");
  const original = e.document, origin = firstVertex(e);
  e.pointerDown(e.screen(origin), 0, true, false);
  e.pointerUp(e.screen(origin), false, true);
  expect(e.document).toEqual(original);
  expect(e.revision).toBe(1);
});

test("measurement and drawing groups remember and cycle independently", () => {
  const e = editor();
  e.cycle("measurement");
  expect(e.mode).toBe("measurement");
  e.cycle("measurement", -1);
  expect(e.mode).toBe("size-ruler");
  e.cycle("drawing");
  expect(e.mode).toBe("arrow");
  e.cycle("drawing", -1);
  expect(e.mode).toBe("crosshair");
  e.cycle("measurement");
  expect(e.mode).toBe("size-ruler");
  e.cycle("drawing");
  expect(e.mode).toBe("crosshair");
  e.cycle("drawing");
  expect(e.mode).toBe("arrow");
});

test("subtract single target picks cutters, cancels, commits holes, and undoes atomically",async()=>{
 const e=editor();
 const rect=(id:string,x:number,size:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y:x},{x:x+size,y:x+size}],radius:0,rotation:0});
 await e.commit({...e.document,shapes:[rect("base",0,30),rect("cut",10,5),rect("other",50,10)]});
 e.selected=["base"];const revision=e.revision;
 e.activateBoolean("subtract");
 expect(e.boolean?.picker).toBe("cutters");expect(e.trim?.draft).toBeNull();
 e.pointerDown(e.screen({x:12,y:12}),0,false,false);expect(e.preview!.shapes[0].contours).toHaveLength(2);
 expect(e.revision).toBe(revision);
 e.cancel();expect(e.selected).toEqual(["base"]);expect(e.document.shapes).toHaveLength(3);
 e.activateBoolean("subtract");e.pickBoolean("cut");await e.applyTrim();
 expect(e.document.shapes).toHaveLength(2);expect(e.selected).toEqual(["base"]);
 expect(e.revision).toBe(revision+1);await e.transact("undo");
 expect(e.document.shapes).toHaveLength(3);await e.transact("redo");
 expect(e.document.shapes[0].contours).toHaveLength(2);
});

test("empty intersection consumes inputs and target picking retains the new target",async()=>{
 const e=editor();
 const rect=(id:string,x:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y:0},{x:x+10,y:10}],radius:0,rotation:0});
 await e.commit({...e.document,shapes:[rect("a",0),rect("b",20)]});
 e.selected=["b","a"];e.activateBoolean("intersect");
 expect(e.boolean?.target).toBe("a");expect(e.boolean?.empty).toBe(true);
 await e.applyTrim();expect(e.document.shapes).toHaveLength(0);expect(e.selected).toEqual([]);
 await e.transact("undo");e.selected=["a","b"];e.activateBoolean("subtract");
 e.boolean!.picker="target";e.pickBoolean("b");expect(e.boolean?.cutters).toEqual(["a"]);
 await e.applyTrim();expect(e.selected).toEqual(["b"]);expect(e.document.shapes[0].id).toBe("b");
});

test('compound anchors edit within one preview and preserve other contours',async()=>{
 const {booleanShapes}=await import('../model/booleanShapes');
 const rect=(id:string,x:number,size:number)=>({id,name:id,kind:'rectangle' as const,points:[{x,y:x},{x:x+size,y:x+size}],radius:0,rotation:0});
 const shape=booleanShapes('subtract',[rect('base',0,30),rect('cut',10,5)])!;
 const e=editor();await e.commit({...e.document,shapes:[shape]});e.selected=[shape.id];e.zoom=20;
 const handle=e.handles().find(h=>h.kind==='vertex' && h.vertex===shape.contours![0].length && !h.handleSide)!;
 const original=JSON.stringify(e.document);
 e.pointerDown(e.screen(handle.point),0,false,false);
 e.pointerMove(e.screen({x:handle.point.x+1,y:handle.point.y+1}),true);
 expect(JSON.stringify(e.document)).toBe(original);
 expect(e.preview!.shapes[0].contours![0]).toEqual(shape.contours![0]);
 expect(e.preview!.shapes[0].contours![1]).not.toEqual(shape.contours![1]);
 e.cancel();expect(JSON.stringify(e.document)).toBe(original);
});

test("Join starts from one open path and previews additions without committing", async () => {
  const e = editor();
  const line = (id: string, x: number) => ({id,name:id,kind:"line" as const,points:[{x,y:0},{x:x+10,y:0}],rotation:0,radius:0});
  await e.commit({...e.document,shapes:[line("a",0),line("b",10),line("c",50)]});
  e.selected=["a"];
  expect(e.canJoin).toBe(true);
  expect(e.canBoolean).toBe(false);
  const revision=e.revision;
  e.activateMerge();
  expect(e.booleanLabel).toBe("Join");
  expect(e.boolean?.picker).toBe("cutters");
  expect(e.boolean?.error).toBe("");
  e.pickBoolean("c");
  expect(e.boolean?.error).toContain("connected chain");
  expect(e.trim?.draft).toBeNull();
  e.removeBooleanOperand("c");
  e.pickBoolean("b");
  expect(e.preview!.shapes[0].kind).toBe("polyline");
  expect(e.revision).toBe(revision);
  e.cancel();
  expect(e.selected).toEqual(["a"]);
  expect(e.document.shapes).toHaveLength(3);
});

test("target picker keeps its live preview and permits applying",async()=>{
  const e=editor();
  const rectangle=(id:string,x:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y:0},{x:x+20,y:20}],radius:0,rotation:0});
  await e.commit({...e.document,shapes:[rectangle("a",0),rectangle("b",10)]});
  e.selected=["a","b"];e.activateMerge();
  const before=e.revision, preview=JSON.stringify(e.preview);
  e.setBooleanPicker("target");
  expect(e.boolean?.picker).toBe("target");
  expect(JSON.stringify(e.preview)).toBe(preview);
  expect(e.revision).toBe(before);
  e.pickBoolean("b");
  expect(e.boolean?.target).toBe("b");expect(e.boolean?.cutters).toEqual(["a"]);
  expect(e.active.map(s=>s.id)).toEqual(["b"]);
  expect(e.boolean?.picker).toBe("cutters");expect(e.preview).not.toBeNull();
  await e.applyTrim();expect(e.selected).toEqual(["b"]);
  await e.transact("undo");expect(e.document.shapes).toHaveLength(2);
});

test("real compound commits preserve stitched contours, links, transfers, hole counts and history after insertion",async()=>{
  const {booleanShapes}=await import("../model/booleanShapes");
  const {stitchEdges,stitchGeometry}=await import("../model/stitchGeometry");
  const {defaultStitchSettings}=await import("../model/stitch");
  const {insertAnchor}=await import("../model/insertAnchor");
  const {cubicAt}=await import("../model/curves");
  const {worldCubics}=await import("../model/geometry");
  const {makeTransfer}=await import("../model/stitchLayers");
  const rect=(id:string,x:number,y:number,w:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y},{x:x+w,y:y+w}],radius:0,rotation:0});
  const shape=booleanShapes("subtract",[rect("base",0,0,30),rect("cut",10,10,10)])!;
  const receiver=rect("receiver",50,0,30);
  let offset=0;
  const groups=shape.contours!.map((contour,i)=>{
    const edges=stitchEdges(shape).slice(offset,offset+contour.length).map(e=>e.key);offset+=contour.length;
    return {id:"group"+i,shapeId:shape.id,edges:[...edges.slice(2),...edges.slice(0,2)],side:1 as const,closed:true,
      settings:{...defaultStitchSettings,inset:1,spacing:3.38},holeOverrides:{"1":{...defaultStitchSettings,inset:1,spacing:3.38,style:"round" as const,roundDiameter:0.8}}};
  });
  const doc:Doc={...emptyDocument(),shapes:[shape,receiver],stitchGroups:groups,stitchLinks:[{id:1,members:groups.map(g=>g.id)}]};
  doc.stitchTransfers=[makeTransfer(doc,groups[0].id,receiver,{x:65,y:15},0,"placement")];
  const e=editor();expect(await e.commit(doc)).toBe(true);
  const original=JSON.stringify(e.document), before=e.revision;
  const counts=e.document.stitchGroups!.map(g=>stitchGeometry(e.document.shapes.find(s=>s.id===shape.id)!,g).holes.length);
  const next=insertAnchor(e.document.shapes.find(s=>s.id===shape.id)!,cubicAt(worldCubics(shape)[0],0.5),0.001)!;
  expect(await e.commit({...e.document,shapes:e.document.shapes.map(s=>s.id===next.id?next:s)})).toBe(true);
  expect(e.revision).toBe(before+1);
  expect(e.document.stitchGroups).toHaveLength(2);
  expect(e.document.stitchLinks).toEqual(doc.stitchLinks);
  expect(e.document.stitchTransfers).toHaveLength(1);
  expect(e.document.stitchTransfers![0].masterId).toBe(groups[0].id);
  e.document.stitchGroups!.forEach((g,i)=>{
    expect(g.closed).toBe(true);
    expect(g.holeOverrides).toEqual(groups[i].holeOverrides);
    expect(stitchGeometry(e.document.shapes.find(s=>s.id===shape.id)!,g).holes).toHaveLength(counts[i]);
  });
  const after=JSON.stringify(e.document);
  await e.transact("undo");expect(JSON.stringify(e.document)).toBe(original);
  await e.transact("redo");expect(JSON.stringify(e.document)).toBe(after);
  expect(parseProject(after).stitchGroups).toEqual(e.document.stitchGroups);
});

test("compound Offset activation creates a preview and cancellation leaves the original untouched",async()=>{
  const {booleanShapes}=await import("../model/booleanShapes");
  const rect=(id:string,x:number,y:number,w:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y},{x:x+w,y:y+w}],radius:0,rotation:0});
  const shape=booleanShapes("subtract",[rect("base",0,0,30),rect("cut",10,10,10)])!;
  const e=editor();await e.commit({...e.document,shapes:[shape]});e.selected=[shape.id];
  const before=JSON.stringify(e.document);
  expect(e.canOffset).toBe(true);e.activateOffset();
  expect(e.offset?.error).toBe("");expect(e.preview!.shapes).toHaveLength(2);
  expect(e.preview!.shapes[1].kind).toBe("compound");
  e.cancel();expect(JSON.stringify(e.document)).toBe(before);
});

test('copy along path previews without history and commits one undo step', async () => {
  const e = editor();
  const source = { id:'source', name:'Source', kind:'rectangle' as const, points:[{x:2,y:3},{x:4,y:5}], radius:0, rotation:0 };
  const path = { id:'path', name:'Path', kind:'polyline' as const, points:[{x:0,y:0},{x:20,y:0}], radius:0, rotation:0 };
  await e.commit({...emptyDocument(), shapes:[source,path]});
  e.selected = [source.id];
  e.activatePathCopy();
  e.pickPathCopy(path.id);
  expect(e.document.shapes).toHaveLength(2);
  expect(e.preview?.shapes).toHaveLength(4);
  await e.applyPathCopy();
  expect(e.document.shapes).toHaveLength(4);
  expect(e.pathCopy).toBeNull();
  await e.transact('undo');
  expect(e.document.shapes).toHaveLength(2);
});
test('copy along path cancellation restores selection and drops invalid previews', async () => {
  const e = editor();
  const shape = {id:'piece',name:'Piece',kind:'rectangle' as const,points:[{x:0,y:0},{x:20,y:20}],radius:0,rotation:0};
  await e.commit({...emptyDocument(),shapes:[shape]});
  e.selected = [shape.id];
  e.activatePathCopy(); e.pickPathCopy(shape.id);
  expect(e.pathCopy?.error).toMatch(/distinct/);
  expect(e.preview).toBeNull();
  e.cancel();
  expect(e.selected).toEqual([shape.id]);
  expect(e.document.shapes).toHaveLength(1);
});
test('copy along path preserves stitched sources and round trips fresh dependencies', async () => {
  const e = editor(), {shape, group} = runFixture();
  const path = {id:'path',name:'Path',kind:'polyline' as const,points:[{x:0,y:0},{x:40,y:0}],radius:0,rotation:0};
  await e.commit({...emptyDocument(),shapes:[shape,path],stitchGroups:[group]});
  e.selected = [shape.id]; e.activatePathCopy();
  e.pathCopy!.mode = 'count'; e.pathCopy!.count = 2;
  e.pickPathCopy(path.id);
  expect(e.pathCopy?.error).toBe('');
  await e.applyPathCopy();
  const result = parseProject(JSON.stringify(e.document));
  expect(result.stitchGroups).toHaveLength(3);
  expect(new Set(result.stitchGroups!.map(g => g.id)).size).toBe(3);
  expect(result.shapes.find(s => s.id === shape.id)).toEqual(shape);
});

test('path rotation preserves centers of transformed source copies', async () => {
  const { center } = await import('../model/geometry');
  const e = editor();
  const source = {id:'source',name:'Source',kind:'rectangle' as const,points:[{x:12,y:8},{x:24,y:18}],radius:0,rotation:27,transform:{a:1,b:0,c:0,d:1,e:90,f:-35}};
  const path = {id:'path',name:'Path',kind:'rectangle' as const,points:[{x:40,y:60},{x:140,y:140}],radius:0,rotation:0};
  await e.commit({...emptyDocument(),shapes:[source,path]});
  e.selected = [source.id]; e.activatePathCopy();
  e.pathCopy!.mode = 'count'; e.pathCopy!.count = 15;
  e.pathCopy!.rotate = false; e.pickPathCopy(path.id);
  const fixed = e.preview!.shapes.slice(2).map(center);
  e.pathCopy!.rotate = true; e.refreshPathCopy();
  e.preview!.shapes.slice(2).map(center).forEach((p,i) => {
    expect(p.x).toBeCloseTo(fixed[i].x,10);
    expect(p.y).toBeCloseTo(fixed[i].y,10);
  });
});

test("selection phases preserve retained edits, require confirmation and restore selection on cancel",async()=>{
  const e=editor();
  const shape=(id:string,x:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y:0},{x:x+20,y:20}],radius:0,rotation:0});
  await e.commit({...emptyDocument(),shapes:[shape("a",0),shape("b",40)]});
  e.selected=["a","b"];
  await e.activateTransform("move");
  expect(e.objectPicker).toBe(false);
  e.setTransformValues({x:5});
  e.toggleObjectPicker();
  e.pickToolObject("a",true);
  expect(e.preview!.shapes.map(s=>s.points[0].x)).toEqual([0,45]);
  expect(e.transformValid).toBe(false);
  const before=e.revision;
  await e.applyTransform();
  expect(e.revision).toBe(before);
  e.toggleObjectPicker();
  await e.applyTransform();
  expect(e.document.shapes.map(s=>s.points[0].x)).toEqual([0,45]);
  await e.transact("undo");
  e.selected=["a"];
  e.activateOffset();
  e.toggleObjectPicker();
  e.setToolSelection([]);
  e.toggleObjectPicker();
  expect(e.objectPicker).toBe(true);
  e.pickToolObject("b");
  e.cancel();
  expect(e.selected).toEqual(["a"]);
});

test("Trim only highlights selected outlines and keeps unselected crossings", async () => {
  const e = editor();
  const a = {id:"a",name:"A",kind:"line" as const,points:[{x:0,y:0},{x:100,y:0}],radius:0,rotation:0};
  const b = {...a,id:"b",name:"B",points:[{x:50,y:-30},{x:50,y:30}]};
  await e.commit({...emptyDocument(),shapes:[a,b]});
  e.selected=["a"];
  e.activateTrim();
  e.pointerMove(e.screen({x:50,y:20}),false);
  expect(e.trim?.highlight).toBeNull();
  e.pointerDown(e.screen({x:25,y:0}),0,false,false);
  expect(e.trim!.draft!.shapes.find(s=>s.id==="b")).toEqual(b);
  expect(e.trim!.draft!.shapes.find(s=>s.id==="a")!.points[0].x).toBeCloseTo(50);
  e.cancel();
  expect(e.selected).toEqual(["a"]);
});

test("selection-dependent tools require an initial selection",async()=>{
  const e=editor();
  expect(e.canBoolean).toBe(false);
  expect(e.canJoin).toBe(false);
  expect(e.canTrim).toBe(false);
  expect(e.canOffset).toBe(false);
  expect(e.canCopyAlongPath).toBe(false);
  e.activateBoolean("subtract"); e.activatePathCopy(); e.activateTrim(); e.activateOffset();
  await e.activateTransform("move");
  expect(e.booleanOperation).toBeNull();
  expect(e.pathCopy).toBeNull();
  expect(e.trimMode).toBe(false);
  expect(e.offsetActive).toBe(false);
  expect(e.transformTool).toBeNull();
});

test("canvas selection uses plain replacement and Shift toggling while operation actions wait",async()=>{
  const e=editor();
  const line=(id:string,y:number)=>({id,name:id,kind:"line" as const,points:[{x:0,y},{x:100,y}],radius:0,rotation:0});
  await e.commit({...emptyDocument(),shapes:[line("a",0),line("b",30)]});
  e.selected=["a","b"];
  e.activateTrim();
  e.pointerDown(e.screen({x:50,y:0}),0,false,false);
  expect(e.trim!.draft!.shapes.map(s=>s.id)).toEqual(["b"]);
  e.toggleObjectPicker();
  e.pickToolObject("a",true);
  expect(e.trim!.draft!.shapes.map(s=>s.id)).toEqual(["a","b"]);
  e.pickToolObject("b");
  expect(e.selected).toEqual(["b"]);
  e.pickToolObject("a",true);
  expect(e.selected).toEqual(["b","a"]);
  e.pickToolObject("b",true);
  expect(e.selected).toEqual(["a"]);
  e.toggleObjectPicker();
  expect(e.objectPicker).toBe(false);
});

test("pivot modes preserve pending geometry and custom placement can be cancelled",async()=>{
  const e=editor();
  const rect=(id:string,x:number,width:number)=>({id,name:id,kind:"rectangle" as const,points:[{x,y:0},{x:x+width,y:20}],radius:0,rotation:0});
  await e.commit({...emptyDocument(),shapes:[rect("a",0,100),rect("b",200,20)]});
  e.selected=["a","b"];
  await e.activateTransform("rotate");
  expect(e.pivotMode).toBe("bounding-box");
  e.setPivotMode("median");
  expect(e.transformPivot).toEqual({x:130,y:10});
  e.setTransformValues({angle:30});
  const preview=JSON.stringify(e.preview);
  const pivot={...e.transformPivot};
  e.beginPivotPlacement();
  expect(e.pivotMode).toBe("custom");
  expect(e.cancelPivotPlacement()).toBe(true);
  expect(e.pivotMode).toBe("median");
  expect(e.transformPivot).toEqual(pivot);
  expect(JSON.stringify(e.preview)).toBe(preview);
  e.setPivotMode("custom");
  e.setPivot({x:300,y:400});
  expect(JSON.stringify(e.preview)).toBe(preview);
  e.toggleObjectPicker();
  e.pickToolObject("b",true);
  expect(e.transformPivot).toEqual({x:300,y:400});
  e.cancel();
  await e.activateTransform("rotate");
  expect(e.pivotMode).toBe("bounding-box");
});

test("Select replaces an existing multi-selection and Shift-click toggles only the hit object",async()=>{
  const e=editor();
  const line=(id:string,y:number)=>({id,name:id,kind:"line" as const,points:[{x:0,y},{x:100,y}],radius:0,rotation:0});
  await e.commit({...emptyDocument(),shapes:[line("a",0),line("b",30)]});
  e.setMode("select");
  e.selected=["a","b"];
  e.pointerDown(e.screen({x:20,y:0}),0,false,false);
  expect(e.selected).toEqual(["a"]);
  e.pointerDown(e.screen({x:20,y:30}),0,true,false);
  expect(e.selected).toEqual(["a","b"]);
  e.pointerDown(e.screen({x:20,y:0}),0,true,false);
  expect(e.selected).toEqual(["b"]);
});

test("reopening Objects cancels custom pivot placement and keeps pivot actions suspended until confirmed",async()=>{
  const e=editor();
  await e.commit({...emptyDocument(),shapes:[{id:"a",name:"A",kind:"rectangle",points:[{x:100,y:100},{x:120,y:120}],radius:0,rotation:0}]});
  e.selected=["a"];
  await e.activateTransform("rotate");
  e.beginPivotPlacement();
  expect(e.pivotMode).toBe("custom");
  e.toggleObjectPicker();
  expect(e.pivotMode).toBe("bounding-box");
  expect(e.placingPivot).toBe(false);
  e.beginPivotPlacement();
  expect(e.placingPivot).toBe(false);
  e.toggleObjectPicker();
  e.beginPivotPlacement();
  expect(e.placingPivot).toBe(true);
});

test("absolute numeric rotation of an asymmetric outline does not drift with input history",async()=>{
  const make=async()=>{
    const e=editor();
    await e.commit({...emptyDocument(),shapes:[{id:"triangle",name:"Triangle",kind:"polyline",points:[{x:0,y:0},{x:100,y:0},{x:0,y:40},{x:0,y:0}],radius:0,rotation:0}]});
    e.selected=["triangle"]; await e.activateTransform("rotate"); return e;
  };
  const direct=await make(), incremental=await make();
  direct.setTransformValues({angle:30});
  const expected=JSON.stringify(direct.preview);
  direct.setTransformValues({angle:30});
  expect(JSON.stringify(direct.preview)).toBe(expected);
  incremental.setTransformValues({angle:15});incremental.setTransformValues({angle:30});
  expect(JSON.stringify(incremental.preview)).toBe(expected);
});

for (const mode of ["bounding-box","median","custom"] as const) for (const finish of ["release","pause"] as const) {
  test(mode+" Move pivot is displaced once on "+finish,async()=>{
    const e=editor();
    await e.commit({...emptyDocument(),shapes:[{id:"a",name:"A",kind:"rectangle",points:[{x:0,y:0},{x:100,y:40}],radius:0,rotation:0}]});
    e.selected=["a"];await e.activateTransform("move");
    if(mode==="custom") e.setPivot({x:50,y:20}); else e.setPivotMode(mode);
    const before=e.revision;
    e.pointerDown(e.screen({x:50,y:20}),0,false,false);
    e.pointerMove(e.screen({x:60,y:20}),true);
    if(finish==="pause") e.pauseGesture(); else e.pointerUp(e.screen({x:60,y:20}),true);
    expect(e.transformPivot.x).toBeCloseTo(60);
    const preview=JSON.stringify(e.preview);
    e.setTransformValues({...e.transformValues});
    expect(JSON.stringify(e.preview)).toBe(preview);
    expect(e.revision).toBe(before);
    await e.applyTransform();
    expect(e.revision).toBe(before+1);
    await e.transact("undo");
    expect(e.document.shapes[0].points[0].x).toBe(0);
  });
}

test("absolute numeric scaling remains stable after automatic pivot recentering",async()=>{
  const e=editor();
  await e.commit({...emptyDocument(),shapes:[{id:"a",name:"A",kind:"polyline",points:[{x:0,y:0},{x:100,y:0},{x:0,y:40},{x:0,y:0}],radius:0,rotation:0}]});
  e.selected=["a"];await e.activateTransform("scale");
  e.setTransformValues({sx:2,sy:0.5});
  const preview=JSON.stringify(e.preview);
  e.setTransformValues({sx:2,sy:0.5});
  expect(JSON.stringify(e.preview)).toBe(preview);
  e.cancel();
  expect(e.document.shapes[0].points[1]).toEqual({x:100,y:0});
});

test("consecutive Move gestures retain the correct automatic gizmo and numeric basis",async()=>{
  const e=editor();
  await e.commit({...emptyDocument(),shapes:[{id:"a",name:"A",kind:"rectangle",points:[{x:0,y:0},{x:100,y:40}],radius:0,rotation:0}]});
  e.selected=["a"];await e.activateTransform("move");
  for(const x of [50,60]) {
    e.pointerDown(e.screen({x,y:20}),0,false,false);
    e.pointerMove(e.screen({x:x+10,y:20}),true);
    e.pointerUp(e.screen({x:x+10,y:20}),true);
    expect(e.transformPivot.x).toBeCloseTo(x+10);
  }
  const preview=JSON.stringify(e.preview);
  e.setTransformValues({...e.transformValues});
  expect(JSON.stringify(e.preview)).toBe(preview);
  expect(e.preview!.shapes[0].points[0].x).toBeCloseTo(20);
});

test("canvas right-click confirms targets before applying and rejects invalid selection", async()=>{
  const e=editor();
  const shape={id:"a",name:"A",kind:"rectangle" as const,points:[{x:0,y:0},{x:20,y:20}],radius:0,rotation:0};
  await e.commit({...emptyDocument(),shapes:[shape]});
  e.selected=["a"];
  await e.activateTransform("move");
  e.setTransformValues({x:5});
  e.toggleObjectPicker();
  const revision=e.revision;
  e.pointerDown({x:200,y:200},2,false,false);
  expect(e.objectPicker).toBe(false);
  expect(e.transformTool).toBe("move");
  expect(e.revision).toBe(revision);
  expect(e.document.shapes[0].points[0].x).toBe(0);
  e.toggleObjectPicker();
  e.setToolSelection([]);
  e.pointerDown({x:200,y:200},2,false,false);
  expect(e.objectPicker).toBe(true);
  expect(e.revision).toBe(revision);
  e.setToolSelection(["a"]);
  e.busy=true;
  e.pointerDown({x:200,y:200},2,false,false);
  expect(e.objectPicker).toBe(true);
});

test("outward corner dragging crosses rounding through zero into chamfer and cancels", () => {
  const e = editor();
  e.document = {version:23, shapes:[{id:"r",name:"Rectangle",kind:"rectangle",points:[{x:0,y:0},{x:40,y:20}],radius:3,rotation:0}]};
  e.selected = ["r"];
  openTransform(e, "corner");
  const h = e.cornerHandles()[0];
  e.pointerDown(e.screen(h.point),0,false,false,false);
  e.pointerMove(e.screen({x:h.point.x-8,y:h.point.y-8}),false,false,false);
  expect(e.preview?.shapes[0].cornerChamfers?.[0]).toBeGreaterThan(0);
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBe(0);
  e.pointerMove(e.screen({x:h.point.x+3,y:h.point.y+3}),false,false,false);
  expect(e.preview?.shapes[0].cornerRadii?.[0]).toBeGreaterThan(3);
  expect(e.document.shapes[0].cornerChamfers).toBeUndefined();
  e.cancel();
  expect(e.preview).toBeNull();
  expect(e.document.shapes[0].radius).toBe(3);
});

test("chamfer exact edits preserve zero style and apply in one undoable transaction", async () => {
  const e = editor();
  await e.transact("load", {version:23,shapes:[{id:"r",name:"Rectangle",kind:"rectangle",points:[{x:0,y:0},{x:40,y:20}],radius:3,rotation:0}]});
  e.selected = ["r"];
  await e.activateTransform("corner");
  e.selectedCorner = {shapeId:"r",index:0};
  e.setCornerStyle(true);
  expect(e.preview?.shapes[0].cornerChamfers?.[0]).toBeCloseTo(3);
  e.setCornerValue(0);
  e.setCornerValue(4);
  expect(e.preview?.shapes[0].cornerChamfers?.[0]).toBe(4);
  e.setCornerValue(-1);
  expect(e.transformError).toContain("non-negative");
  e.setCornerValue(4);
  await e.applyTransform();
  expect(e.document.shapes[0].cornerChamfers?.[0]).toBe(4);
  await e.transact("undo");
  expect(e.document.shapes[0].cornerChamfers).toBeUndefined();
  await e.transact("redo");
  expect(e.document.shapes[0].cornerChamfers?.[0]).toBe(4);
});

test("bulk corner controls work before selecting a marker across multiple objects", async () => {
  const e = editor();
  const shape = {id:"a",name:"Rectangle",kind:"rectangle" as const,points:[{x:0,y:0},{x:40,y:20}],radius:0,rotation:0};
  await e.transact("load", {version:23,shapes:[shape,{...shape,id:"b",radius:3}]});
  e.selected = ["a","b"];
  await e.activateTransform("corner");
  expect(e.selectedCorner).toBeNull();
  e.setAllCornerValue(4);
  expect(e.preview?.shapes.map(s => s.radius)).toEqual([4,4]);
  e.setAllCornerStyle(true);
  e.setAllCornerValue(0);
  expect(e.bulkCornerStyle).toBe(true);
  e.setAllCornerValue(5);
  expect(e.preview?.shapes.every(s => s.cornerChamfers?.every(v => v === 5))).toBe(true);
  e.setAllCornerValue(-1);
  expect(e.transformError).toContain("non-negative");
  e.setAllCornerValue(5);
  await e.applyTransform();
  await e.transact("undo");
  expect(e.document.shapes.map(s => s.radius)).toEqual([0,3]);
});

test("mixed bulk styles require an explicit choice and preserve cut endpoints", async () => {
  const e = editor();
  const shape = {id:"a",name:"Rectangle",kind:"rectangle" as const,points:[{x:0,y:0},{x:40,y:20}],radius:0,rotation:0};
  await e.transact("load",{version:23,shapes:[{...shape,cornerRadii:[3,0,0,0]},{...shape,id:"b",cornerChamfers:[5,0,0,0]}]});
  e.selected = ["a","b"];
  await e.activateTransform("corner");
  expect(e.bulkCornerStyle).toBeNull();
  e.setAllCornerValue(4);
  expect(e.preview).toBeNull();
  e.setAllCornerStyle(true);
  expect(e.bulkCornerStyle).toBe(true);
  expect(e.preview?.shapes[0].cornerChamfers?.[0]).toBeCloseTo(3);
  expect(e.preview?.shapes[1].cornerChamfers?.[0]).toBeCloseTo(5);
  e.cancel();
  expect(e.document.shapes[0].cornerRadii?.[0]).toBe(3);
});

async function arrayEditor() {
  const e = editor();
  await e.commit({
    ...emptyDocument(),
    shapes: [
      {
        id: "source",
        name: "Source",
        kind: "rectangle",
        points: [
          { x: 0, y: 0 },
          { x: 10, y: 10 },
        ],
        radius: 0,
        rotation: 0,
      },
      {
        id: "other",
        name: "Other",
        kind: "rectangle",
        points: [
          { x: 40, y: 0 },
          { x: 50, y: 10 },
        ],
        radius: 0,
        rotation: 0,
      },
    ],
  });
  e.selected = ["source"];
  e.grid = false;
  e.objects = false;
  return e;
}
test("rectangular endpoint confirmation is separate from applying and undo", async () => {
  const e = await arrayEditor(),
    before = e.uiSnapshot();
  await e.activateArray("rectangular");
  expect(e.uiSnapshot()).not.toBe(before);
  expect(e.arrayStage).toBe("endpoint1");
  e.pointerMove(e.screen({ x: 75, y: 40 }), true);
  expect(e.array?.vector1).toEqual({ x: 70, y: 35 });
  e.pointerDown(e.screen({ x: 75, y: 40 }), 0, false, true);
  e.pointerUp();
  expect(e.arrayStage).toBe("review");
  expect(e.document.shapes).toHaveLength(2);
  const positions = JSON.stringify(e.preview);
  e.pointerMove(e.screen({ x: 100, y: 100 }), true);
  expect(JSON.stringify(e.preview)).toBe(positions);
  expect(e.cursor).toEqual({ x: 100, y: 100 });
  expect(e.smartGuides).toEqual([]);
  await e.applyArray();
  expect(e.document.shapes).toHaveLength(9);
  await e.transact("undo");
  expect(e.document.shapes).toHaveLength(2);
  await e.transact("redo");
  expect(e.document.shapes).toHaveLength(9);
});
test("extent and spacing modes preserve arrangement and define count changes", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.pointerDown(e.screen({ x: 75, y: 5 }), 0, false, true);
  const points = () => e.preview!.shapes.map((s) => s.points);
  const before = points();
  e.setArrayExtent(false);
  expect(points()).toEqual(before);
  expect(e.array?.vector1).toEqual({ x: 10, y: 0 });
  e.setArrayValue("columns", 3);
  expect(e.preview!.shapes).toHaveLength(4);
  e.setArrayExtent(true);
  expect(e.array?.vector1).toEqual({ x: 20, y: 0 });
});
test("optional second direction can be cancelled or confirmed independently", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.pointerDown(e.screen({ x: 75, y: 5 }), 0, false, true);
  e.pickArrayPoint("endpoint2");
  expect(e.array?.rows).toBe(2);
  e.pointerMove(e.screen({ x: 15, y: 35 }), true);
  expect(e.array?.vector2).toEqual({ x: 10, y: 30 });
  expect(e.cancelArrayPoint()).toBe(true);
  expect(e.array?.rows).toBe(1);
  e.pickArrayPoint("endpoint2");
  e.pointerDown(e.screen({ x: 15, y: 35 }), 0, false, true);
  expect(e.arrayStage).toBe("review");
  expect(e.preview?.shapes).toHaveLength(17);
});
test("radial center is chosen first and subsequent cursor movement leaves it stable", async () => {
  const e = await arrayEditor();
  await e.activateArray("radial");
  expect(e.preview).toBeNull();
  expect(e.arrayStage).toBe("center");
  e.pointerDown(e.screen({ x: -10, y: 5 }), 2, false, true);
  expect(e.arrayStage).toBe("review");
  expect(e.array?.cx).toBe(-10);
  expect(e.document.shapes).toHaveLength(2);
  expect(e.preview?.shapes).toHaveLength(9);
  e.pointerMove(e.screen({ x: -25, y: 5 }), true);
  expect(e.array?.angle).toBe(360);
  e.setArrayValue("count", 4);
  e.setArrayDistribution(true);
  expect(e.array?.angle).toBe(90);
  e.setArrayDistribution(false);
  expect(e.array?.angle).toBe(360);
  e.pickArrayPoint("center");
  e.pointerMove(e.screen({ x: -100, y: 5 }), true);
  e.cancelArrayPoint();
  expect(e.array?.cx).toBe(-10);
  expect(e.arrayStage).toBe("review");
});
test("source picking, invalid counts, failed commits and outside changes are safe", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.confirmArrayPoint();
  e.toggleObjectPicker();
  e.setToolSelection(["other"]);
  e.toggleObjectPicker();
  expect(e.selected).toEqual(["other"]);
  e.setArrayValue("columns", NaN);
  expect(e.preview).toBeNull();
  e.setArrayValue("columns", 3);
  const commit = vi.spyOn(e, "commit").mockResolvedValueOnce(false);
  await e.applyArray();
  expect(e.array?.error).toMatch(/Could not apply/);
  commit.mockRestore();
  e.cancel();
  expect(e.selected).toEqual(["source"]);
});
test("arrays preserve nested groups and stitches through a project round trip", async () => {
  const e = editor(),
    { shape, group } = runFixture();
  await e.commit({
    ...emptyDocument(),
    shapes: [shape],
    stitchGroups: [group],
    objectTree: [
      {
        kind: "group",
        id: "root",
        name: "Root",
        children: [
          {
            kind: "group",
            id: "nested",
            name: "Nested",
            children: [{ kind: "object", id: shape.id }],
          },
        ],
      },
    ],
  });
  e.selected = [shape.id];
  e.selectedGroups = ["root"];
  await e.activateArray("rectangular");
  e.confirmArrayPoint();
  expect(e.array?.error).toBe("");
  await e.applyArray();
  const result = parseProject(JSON.stringify(e.document));
  expect(result.stitchGroups).toHaveLength(8);
  expect(result.objectTree?.filter((n) => n.kind === "group")).toHaveLength(8);
});
test("panning and wheel counts do not commit array previews", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.confirmArrayPoint();
  const revision = e.revision;
  e.pointerDown(e.screen({ x: 10, y: 10 }), 1, false, false);
  e.pointerMove(e.screen({ x: 20, y: 20 }), true);
  e.pointerUp();
  expect(e.revision).toBe(revision);
  e.adjustArrayCount(1);
  expect(e.array?.columns).toBe(9);
});
test("array wheel limits and invalid distance drafts preserve confirmed direction", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.confirmArrayPoint();
  const direction = { ...e.array!.vector2 };
  e.setArrayDistance("vector2", NaN);
  expect(e.preview).toBeNull();
  e.setArrayDistance("vector2", Math.hypot(direction.x, direction.y));
  expect(e.array!.vector2).toEqual(direction);
  expect(e.array!.error).toBe("");
  e.setArrayValue("rows", 2);
  e.setArrayValue("columns", 500);
  e.adjustArrayCount(1);
  expect(e.array!.columns).toBe(500);
  await e.commit({
    ...e.document,
    shapes: e.document.shapes.map((s) => ({ ...s, name: s.name + " edited" })),
  });
  expect(e.array).toBeNull();
  expect(e.preview).toBeNull();
});
test("radial hover previews candidate centers without changing confirmed settings or history", async () => {
  const e = await arrayEditor();
  await e.activateArray("radial");
  const revision = e.revision,
    center = { x: e.array!.cx, y: e.array!.cy };
  e.pointerMove(e.screen({ x: -15, y: 5 }), true);
  expect(e.preview?.shapes).toHaveLength(9);
  expect(e.arrayPreviewCenter).toEqual({ x: -15, y: 5 });
  expect({ x: e.array!.cx, y: e.array!.cy }).toEqual(center);
  expect(e.revision).toBe(revision);
  e.confirmArrayPoint();
  expect(e.array!.cx).toBe(-15);
  e.pickArrayPoint("center");
  e.pointerMove(e.screen({ x: -25, y: 10 }), true);
  expect(e.array!.cx).toBe(-15);
  e.cancelArrayPoint();
  expect(e.arrayPreviewCenter).toEqual({ x: -15, y: 5 });
});
test("array constraints update without pointer movement and Alt retains Shift snapping", async () => {
  const e = await arrayEditor();
  await e.activateArray("rectangular");
  e.pointerMove(e.screen({ x: 25, y: 15 }), true);
  expect(e.array!.vector1).toEqual({ x: 20, y: 10 });
  e.updateArrayModifiers(true, false, true);
  expect(e.array!.vector1.x).toBeCloseTo(e.array!.vector1.y);
  e.updateArrayModifiers(true, false, false);
  expect(e.array!.vector1).toEqual({ x: 20, y: 10 });
  e.transformAxis = "y";
  e.refreshArrayConstraint();
  expect(e.array!.vector1.x).toBe(0);
  e.transformAxis = undefined;
  e.refreshArrayConstraint();
  expect(e.array!.vector1).toEqual({ x: 20, y: 10 });
});
test("source picking preserves the radial hover center", async () => {
  const e = await arrayEditor();
  await e.activateArray("radial");
  e.pointerMove(e.screen({ x: -15, y: 5 }), true);
  const points = e.preview!.shapes.map((s) => s.points);
  e.toggleObjectPicker();
  expect(e.arrayPreviewCenter).toEqual({ x: -15, y: 5 });
  e.refreshArray();
  expect(e.preview!.shapes.map((s) => s.points)).toEqual(points);
  e.toggleObjectPicker();
  expect(e.arrayPreviewCenter).toEqual({ x: -15, y: 5 });
});
test("cancelling radial center repositioning clears the discarded snap target", async () => {
  const e = await arrayEditor();
  await e.activateArray("radial");
  e.pointerDown(e.screen({ x: -15, y: 5 }), 0, false, true);
  e.pickArrayPoint("center");
  e.objects = true;
  e.pointerMove(e.screen({ x: 40.1, y: 0.1 }), false);
  expect(e.snapTarget).not.toBeNull();
  e.cancelArrayPoint();
  expect(e.arrayPreviewCenter).toEqual({ x: -15, y: 5 });
  expect(e.snapTarget).toBeNull();
  expect(e.snapKind).toBeNull();
  expect(e.smartGuides).toEqual([]);
});

test('vector import translates compound contours, preserves groups, and commits one history entry', async () => {
  const e=editor();
  e.width=800;e.height=600;e.zoom=2;e.pan={x:0,y:0};
  const result: import('./vectorImport').VectorImport={width:100,height:100,warnings:[],bounds:{x:10,y:20,width:40,height:30},tree:[{kind:'group',id:'sub',name:'Source layer',children:[{kind:'object',id:'import'}]}],shapes:[{
    id:'import',name:'Piece',kind:'compound',points:[{x:10,y:20},{x:50,y:50}],radius:0,rotation:0,
    contours:[[[{x:10,y:20},{x:10,y:20},{x:50,y:20},{x:50,y:20}],[{x:50,y:20},{x:50,y:20},{x:50,y:50},{x:50,y:50}],[{x:50,y:50},{x:50,y:50},{x:10,y:20},{x:10,y:20}]]],
  }]};
  expect(await e.insertVector(result,'Wallet',{document:e.document,revision:e.revision,epoch:e.projectEpoch})).toBe(true);
  expect(e.revision).toBe(1);
  expect(e.document.shapes[0].points).toEqual([{x:180,y:135},{x:220,y:165}]);
  expect(e.document.shapes[0].contours![0][0][0]).toEqual({x:180,y:135});
  expect(e.tree[0]).toMatchObject({kind:'group',name:'Wallet',children:[{kind:'group',name:'Source layer'}]});
  expect(e.selected).toEqual(['import']);
  const saved=JSON.stringify(e.document);
  await e.transact('undo');expect(e.document.shapes).toHaveLength(0);
  await e.transact('redo');expect(JSON.stringify(e.document)).toBe(saved);
});

test('vector import rejects stale, empty, invalid, and non-model imports atomically',async()=>{
  const e=editor();
  const result:import('./vectorImport').VectorImport={shapes:[],tree:[],warnings:[],width:100,height:100,bounds:{x:0,y:0,width:100,height:100}};
  const source={document:e.document,revision:e.revision,epoch:e.projectEpoch};
  expect(await e.insertVector(result,'Empty',source)).toBe(false);
  expect(await e.insertVector(result,'Stale',{...source,epoch:-1})).toBe(false);
  e.printLayoutActive=true;
  expect(await e.insertVector(result,'Layout',source)).toBe(false);
  e.printLayoutActive=false;
  result.shapes=[{id:'bad',name:'Bad',kind:'line',points:[{x:0,y:0},{x:NaN,y:10}],radius:0,rotation:0}];
  result.tree=[{kind:'object',id:'bad'}];
  expect(await e.insertVector(result,'Invalid',source)).toBe(false);
  expect(e.revision).toBe(0);expect(e.document.shapes).toHaveLength(0);
});
test("hidden objects never become snap or alignment targets on the canvas", async () => {
  const e = editor();
  e.objects = true;
  const shape = { id: "piece", name: "Piece", kind: "rectangle" as const,
    points: [{x:0,y:0},{x:80,y:40}], radius:0, rotation:0 };
  await e.commit({ ...emptyDocument(), shapes: [shape] });
  // Near the top edge's alignment lines but outside the edge snap tolerance.
  const near = { x: 40.5, y: -5 };
  e.snap(near);
  expect(e.smartGuides.map(g => g.objectId)).toContain("piece");
  await e.commit({ ...e.document, shapes: [{ ...shape, hidden: true }] });
  for (const point of [near, { x: 40, y: 0 }, { x: 0, y: 0 }]) {
    expect(e.snap(point)).toEqual(point);
    expect(e.smartGuides).toEqual([]);
    expect(e.snapTarget).toBeNull();
  }
});
test("hovering an object-panel row reveals only its hidden objects", async () => {
  const e = editor();
  const rect = (id: string, hidden = false) => ({ id, name: id, kind: "rectangle" as const,
    points: [{x:0,y:0},{x:10,y:10}], radius:0, rotation:0, hidden });
  await e.commit({ ...emptyDocument(), shapes: [rect("a", true), rect("b"), rect("c")],
    objectTree: [
      { kind: "group", id: "g", name: "Group", children: [{ kind: "object", id: "a" }, { kind: "object", id: "b" }] },
      { kind: "group", id: "h", name: "Hidden", hidden: true, children: [{ kind: "object", id: "c" }] },
    ] });
  const ids = () => e.panelHoverHidden.map(s => s.id);
  expect(ids()).toEqual([]);
  e.setPanelHover("a");
  expect(ids()).toEqual(["a"]);
  e.setPanelHover("b");
  expect(ids()).toEqual([]);
  e.setPanelHover("g");
  expect(ids()).toEqual(["a"]);
  e.setPanelHover("h");
  expect(ids()).toEqual(["c"]);
  e.setPanelHover("c");
  expect(ids()).toEqual(["c"]);
  e.setPanelHover();
  expect(ids()).toEqual([]);
});

test("panel state toggles apply the clicked result to every selected item", async () => {
  const e = editor();
  await e.commit({ version: 13, shapes: ["a", "b", "c", "d"].map((id, i) => ({ id, name: id, kind: "rectangle", points: [{x: i * 20,y: 0}, {x: i * 20 + 10,y: 10}], radius: 0, rotation: 0 })) });
  e.selected = ["c"];
  const group = await e.newGroup(true);
  await e.toggleObjectState("a", "locked");
  e.selectedGroups = [group!]; e.selected = ["a", "b", "c"];
  await e.toggleObjectState("b", "locked");
  expect(["a", "b", "c"].map(id => e.isLocked(id))).toEqual([true, true, true]);
  expect(e.document.shapes.find(s => s.id === "c")?.locked).toBeFalsy();
  expect(e.isLocked("d")).toBe(false);
  await e.toggleObjectState("a", "locked");
  expect(["a", "b", "c"].map(id => e.isLocked(id))).toEqual([false, false, false]);
  // Clicking an unselected item only affects that item.
  await e.toggleObjectState("d", "hidden");
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([false, false, false, true]);
  expect(e.selected).toEqual(["a", "b", "c"]);
  await e.toggleGroupState(group!, "hidden");
  expect(["a", "b", "c"].map(id => e.isHidden(id))).toEqual([true, true, true]);
  expect(e.selected).toEqual(["a", "b", "c"]);
  expect(e.selectedGroups).toEqual([group]);
  await e.toggleObjectState("a", "hidden");
  expect(["a", "b", "c"].map(id => e.isHidden(id))).toEqual([false, false, false]);
  await e.toggleObjectState("a", "hidden");
  await e.transact("undo");
  expect(e.isHidden("a")).toBe(false);
});

test("Alt eye clicks show only the selection or the clicked item", async () => {
  const e = editor();
  await e.commit({ version: 13, shapes: ["a", "b", "c", "d"].map((id, i) => ({ id, name: id, kind: "rectangle", points: [{x: i * 20,y: 0}, {x: i * 20 + 10,y: 10}], radius: 0, rotation: 0 })) });
  e.selected = ["b", "c"];
  const group = await e.newGroup(true);
  await e.toggleGroupState(group!, "hidden");
  e.selected = ["a", "b"]; e.selectedGroups = [];
  await e.toggleObjectState("a", "hidden");
  await e.toggleObjectState("a", "hidden", true);
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([false, false, true, true]);
  expect(e.selected).toEqual(["a", "b"]);
  // Alt-clicking again while everything else is hidden reveals all objects.
  await e.toggleObjectState("b", "hidden", true);
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([false, false, false, false]);
  expect(e.tree.some(n => n.kind === "group" && n.hidden)).toBe(false);
  await e.toggleObjectState("d", "hidden", true);
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([true, true, true, false]);
  expect(e.selected).toEqual(["a", "b"]);
  e.selected = [];
  await e.toggleGroupState(group!, "hidden", true);
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([true, false, false, true]);
  await e.toggleGroupState(group!, "hidden", true);
  expect(["a", "b", "c", "d"].map(id => e.isHidden(id))).toEqual([false, false, false, false]);
});

describe("segment selection", () => {
  const line = (id: string, a: [number, number], b: [number, number]) => ({
    id, name: id, kind: "line" as const,
    points: [{ x: a[0], y: a[1] }, { x: b[0], y: b[1] }], radius: 0, rotation: 0,
  });
  // A horizontal target cut into three spans by two vertical lines.
  async function crossed() {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [line("target", [0, 0], [30, 0]), line("cut1", [10, -5], [10, 5]), line("cut2", [20, -5], [20, 5])] });
    e.setMode("segment-select");
    return e;
  }
  const at = (e: Controller, x: number, y: number) => e.screen({ x, y });
  function click(e: Controller, x: number, y: number, shift = false, ctrl = false) {
    e.pointerDown(at(e, x, y), 0, shift, false, ctrl);
    e.pointerUp(at(e, x, y), false, shift, ctrl);
  }

  test("click, Shift-click and empty clicks select segments; V cycles back to objects", async () => {
    const e = await crossed();
    expect(e.selected).toEqual([]);
    e.pointerMove(at(e, 15, 0.2), false);
    expect(e.segmentHover?.shapeId).toBe("target");
    click(e, 15, 0);
    expect(e.segmentSelection.map(s => [s.shapeId, s.points[0], s.points.at(-1)])).toEqual([["target", { x: 10, y: 0 }, { x: 20, y: 0 }]]);
    click(e, 25, 0, true);
    expect(e.segmentSelection).toHaveLength(2);
    click(e, 25, 0, true);
    expect(e.segmentSelection).toHaveLength(1);
    click(e, 50, 50);
    expect(e.segmentSelection).toEqual([]);
    e.cycle("select", 1);
    expect(e.mode).toBe("select");
    e.cycle("select", -1);
    expect(e.mode).toBe("segment-select");
  });

  test("marquee selects contained segments, Ctrl includes crossing ones", async () => {
    const e = await crossed();
    const drag = (from: [number, number], to: [number, number], ctrl = false) => {
      e.pointerDown(at(e, ...from), 0, false, false, ctrl);
      e.pointerMove(at(e, ...to), false, ctrl);
      e.pointerUp(at(e, ...to), false, false, ctrl);
    };
    // Start points stay beyond the 8 px pick tolerance so the drags start marquees.
    drag([7, -3], [23, 3]);
    expect(e.segmentSelection.map(s => s.shapeId)).toEqual(["target"]);
    drag([13, -3], [17, 3]);
    expect(e.segmentSelection).toEqual([]);
    drag([13, -3], [17, 3], true);
    expect(e.segmentSelection.map(s => s.shapeId)).toEqual(["target"]);
    await e.selectAllSegments();
    expect(e.segmentSelection).toHaveLength(7);
  });

  test("locked and hidden shapes have no selectable segments", async () => {
    const e = await crossed();
    await e.commit({ ...e.document, shapes: e.document.shapes.map(s => s.id === "target" ? { ...s, locked: true } : s.id === "cut1" ? { ...s, hidden: true } : s) });
    click(e, 15, 0);
    expect(e.segmentSelection).toEqual([]);
    e.selectAllSegments();
    expect(e.segmentSelection.every(s => s.shapeId === "cut2")).toBe(true);
  });

  test("Delete removes only the selected segment in one undo step", async () => {
    const e = await crossed();
    const original = JSON.stringify(e.document.shapes);
    click(e, 15, 0);
    e.delete();
    await vi.waitFor(() => expect(e.document.shapes).toHaveLength(4));
    const pieces = e.document.shapes.filter(s => s.name === "target").map(s => s.points);
    expect(pieces).toEqual(expect.arrayContaining([[{ x: 0, y: 0 }, { x: 10, y: 0 }], [{ x: 20, y: 0 }, { x: 30, y: 0 }]]));
    expect(e.segmentSelection).toEqual([]);
    expect(e.mode).toBe("segment-select");
    e.cancel();
    await e.transact("undo");
    expect(JSON.stringify(e.document.shapes)).toBe(original);
  });

  test("Separate keeps the segment in its source group and stays in segment mode", async () => {
    const e = await crossed();
    await e.commit({ ...e.document, objectTree: [{ kind: "group", id: "g", name: "G", children: [{ kind: "object", id: "target" }] }, { kind: "object", id: "cut1" }, { kind: "object", id: "cut2" }] });
    click(e, 15, 0);
    await e.separateSegments();
    expect(e.mode).toBe("segment-select");
    expect(e.selected).toEqual([]);
    expect(e.segmentSelection).toHaveLength(1);
    const id = e.segmentSelection[0].shapeId;
    expect(id).not.toBe("target");
    expect(e.document.shapes.find(s => s.id === id)?.points).toEqual([{ x: 10, y: 0 }, { x: 20, y: 0 }]);
    const group = e.document.objectTree?.find(n => n.id === "g");
    // The far remainder of the target is a new object too; all stay in the group.
    const children = group?.kind === "group" ? group.children.map(c => c.id) : [];
    expect(children).toHaveLength(3);
    expect(children).toContain(id);
    expect(children.at(-1)).toBe("target");
  });

  test("Duplicate leaves the source whole and offsets the copy", async () => {
    const e = await crossed();
    click(e, 15, 0);
    await e.duplicate();
    expect(e.mode).toBe("segment-select");
    expect(e.document.shapes.find(s => s.id === "target")?.points).toEqual([{ x: 0, y: 0 }, { x: 30, y: 0 }]);
    const copy = e.document.shapes.find(s => s.id === e.segmentSelection[0].shapeId)!;
    expect(copy.points).toEqual([{ x: 20, y: 10 }, { x: 30, y: 10 }]);
    expect(copy.name).toBe("target copy");
  });

  test("dragging a segment selects it without moving it, as in object selection", async () => {
    const e = await crossed();
    const original = JSON.stringify(e.document);
    click(e, 5, 0);
    click(e, 15, 0, true);
    expect(e.segmentSelection).toHaveLength(2);
    // Pressing a selected segment replaces the selection, like clicking an object.
    e.pointerDown(at(e, 15, 0), 0, false, false);
    e.pointerMove(at(e, 15, 20), false);
    e.pointerUp(at(e, 15, 20), false);
    expect(e.gesture).toBeNull();
    expect(e.preview).toBeNull();
    expect(JSON.stringify(e.document)).toBe(original);
    expect(e.segmentSelection.map(s => s.points[0])).toEqual([{ x: 10, y: 0 }]);
  });

  test("Alt-click inserts an anchor and stays in segment mode", async () => {
    const e = await crossed();
    expect(e.anchorIndicator).toBeNull();
    e.pointerMove(at(e, 25, 0), true);
    expect(e.anchorIndicator!.x).toBeCloseTo(25, 4);
    e.pointerDown(at(e, 25, 0), 0, false, true);
    await vi.waitFor(() => expect(e.document.shapes.find(s => s.id === "target")!.points).toHaveLength(3));
    expect(e.mode).toBe("segment-select");
    // The new anchor splits the last span into two segments.
    click(e, 22, 0);
    expect(e.segmentSelection).toHaveLength(1);
    expect(e.segmentSelection[0].points[0]).toEqual({ x: 20, y: 0 });
    expect(e.segmentSelection[0].points.at(-1)!.x).toBeCloseTo(25, 4);
  });

  test("S and M resize and mirror detached segments in segment mode", async () => {
    const e = await crossed();
    click(e, 15, 0);
    await e.transformSegments("scale");
    expect(e.transformTool).toBe("scale");
    expect(e.mode).toBe("segment-select");
    e.setTransformValues({ sx: 2, sy: 2 });
    await e.applyTransform();
    expect(e.mode).toBe("segment-select");
    const scaled = e.document.shapes.find(s => s.id === e.segmentSelection[0].shapeId)!;
    expect(worldPoints(scaled).map(p => p.x).sort((a, b) => a - b)).toEqual([5, 25]);
    // Mirror without an axis leaves the segments attached.
    const before = JSON.stringify(e.document);
    await e.transformSegments("mirror");
    expect(e.transformTool).toBe("mirror");
    await e.applyTransform();
    expect(JSON.stringify(e.document)).toBe(before);
    expect(e.mode).toBe("segment-select");
  });

  test("G moves detached segments exactly; Esc returns to the untouched segments", async () => {
    const e = await crossed();
    const original = JSON.stringify(e.document);
    click(e, 15, 0);
    await e.moveSegments();
    expect(e.transformTool).toBe("move");
    expect(e.segmentMoveActive).toBe(true);
    // The segment tool stays active and object-only tools stay unavailable.
    expect(e.mode).toBe("segment-select");
    expect(e.canTrim).toBe(false);
    expect(e.canOffset).toBe(false);
    expect(e.canJoin).toBe(false);
    expect(e.canStartTransform("scale")).toBe(false);
    expect(e.selectionToolsAvailable).toBe(false);
    e.setTransformValues({ x: 0, y: 7 });
    const moved = e.preview!.shapes.find(s => s.id === e.selected[0])!;
    expect(moved.points).toEqual([{ x: 10, y: 7 }, { x: 20, y: 7 }]);
    // Switching to Rotate restarts from the untouched segments.
    await e.rotateSegments();
    expect(e.transformTool).toBe("rotate");
    expect(e.mode).toBe("segment-select");
    expect(e.transformValues.y).toBe(0);
    e.cancel();
    expect(e.mode).toBe("segment-select");
    expect(e.transformTool).toBeNull();
    expect(e.segmentSelection).toHaveLength(1);
    expect(JSON.stringify(e.document)).toBe(original);
    // Applying without any movement keeps the segment attached.
    await e.moveSegments();
    await e.applyTransform();
    expect(JSON.stringify(e.document)).toBe(original);
    expect(e.mode).toBe("segment-select");
    expect(e.segmentSelection).toHaveLength(1);
    await e.moveSegments();
    e.setTransformValues({ x: 0, y: 7 });
    await e.applyTransform();
    expect(e.mode).toBe("segment-select");
    expect(e.document.shapes.find(s => s.id === e.segmentSelection[0].shapeId)?.points).toEqual([{ x: 10, y: 7 }, { x: 20, y: 7 }]);
    expect(e.document.shapes.find(s => s.id === "target")?.points).toEqual([{ x: 0, y: 0 }, { x: 10, y: 0 }]);
  });

  test("E rotates detached segments about their centre and stays in segment mode", async () => {
    const e = await crossed();
    click(e, 15, 0);
    await e.rotateSegments();
    expect(e.transformTool).toBe("rotate");
    e.setTransformValues({ angle: 90 });
    await e.applyTransform();
    expect(e.mode).toBe("segment-select");
    const rotated = e.document.shapes.find(s => s.id === e.segmentSelection[0].shapeId)!;
    const ends = worldPoints(rotated).map(p => ({ x: Math.round(p.x * 1e6) / 1e6, y: Math.round(p.y * 1e6) / 1e6 }));
    expect(ends).toEqual(expect.arrayContaining([{ x: 15, y: -5 }, { x: 15, y: 5 }]));
  });

  test("hovering in a selection tool shows no snap guides", async () => {
    const e = await crossed();
    e.objects = true;
    for (const mode of ["select", "segment-select"] as const) {
      e.setMode(mode);
      e.pointerMove(at(e, 10, 2), false);
      expect(e.smartGuides).toEqual([]);
      expect(e.snapTarget).toBeNull();
    }
  });

  test("selections lapse when the document changes", async () => {
    const e = await crossed();
    click(e, 15, 0);
    await e.commit({ ...e.document, shapes: [...e.document.shapes, line("extra", [0, 30], [10, 30])] });
    expect(e.segmentSelection).toEqual([]);
    click(e, 15, 0);
    e.setMode("rectangle");
    e.setMode("segment-select");
    expect(e.segmentSelection).toEqual([]);
  });
});
describe("Align and distribute", () => {
  const rect = (id: string, x: number, y: number, w: number, h: number) =>
    ({ id, name: id, kind: "rectangle" as const, points: [{ x, y }, { x: x + w, y: y + h }], radius: 0, rotation: 0 });
  const edge = (doc: { shapes: { id: string }[] }, id: string, axis: "x" | "y") =>
    Math.min(...worldPoints(doc.shapes.find(s => s.id === id) as never).map(p => p[axis]));
  const lefts = (doc: { shapes: { id: string }[] }, ids: string[]) => ids.map(id => edge(doc, id, "x"));
  const tops = (doc: { shapes: { id: string }[] }, ids: string[]) => ids.map(id => edge(doc, id, "y"));

  test("choices preview from the original until Apply commits one undo step", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 10, 0, 10, 10), rect("b", 40, 20, 20, 30), rect("c", 0, 60, 5, 5)] });
    const original = e.document, revision = e.revision, ids = ["a", "b", "c"];
    e.selected = ids;
    e.activateAlign();
    expect(e.alignActive).toBe(true);
    e.toggleAlign({ kind: "align", edge: "left" });
    e.toggleAlign({ kind: "align", edge: "top" });
    expect(e.document).toBe(original);
    expect(lefts(e.align!.draft!, ids)).toEqual([0, 0, 0]);
    expect(tops(e.align!.draft!, ids)).toEqual([0, 0, 0]);
    // Changing the reference recomputes from the original positions, not the preview.
    e.setAlignReference("largest");
    expect(lefts(e.align!.draft!, ids)).toEqual([40, 40, 40]);
    expect(tops(e.align!.draft!, ids)).toEqual([20, 20, 20]);
    // A second choice on the same axis replaces the first; choosing it again clears the axis.
    e.toggleAlign({ kind: "align", edge: "right" });
    expect(lefts(e.align!.draft!, ids)).toEqual([50, 40, 55]);
    e.toggleAlign({ kind: "align", edge: "right" });
    expect(e.align?.x).toBeNull();
    expect(lefts(e.align!.draft!, ids)).toEqual([10, 40, 0]);
    expect(e.revision).toBe(revision);
    expect(await e.applyAlign()).toBe(true);
    expect(e.alignActive).toBe(false);
    expect(e.selected).toEqual(ids);
    expect(tops(e.document, ids)).toEqual([20, 20, 20]);
    expect(e.revision).toBe(revision + 1);
    await e.transact("undo");
    expect(tops(e.document, ids)).toEqual([0, 20, 60]);
  });

  test("Cancel discards the preview and canvas clicks keep the targets", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 10, 0, 10, 10), rect("b", 40, 20, 20, 10)] });
    const original = e.document, revision = e.revision;
    e.selected = ["b", "a"];
    e.activateAlign();
    e.pointerDown({ x: 1, y: 1 }, 0, false, false);
    expect(e.selected).toEqual(["b", "a"]);
    e.setAlignReference("first");
    e.toggleAlign({ kind: "align", edge: "right" });
    expect(lefts(e.align!.draft!, ["b", "a"])).toEqual([40, 50]);
    expect(e.preview).toBe(e.align?.draft);
    e.cancel();
    expect(e.alignActive).toBe(false);
    expect(e.preview).toBeNull();
    expect(e.document).toBe(original);
    expect(e.revision).toBe(revision);
  });

  test("already arranged choices cannot be applied and unusable choices are dropped", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 0, 0, 10, 10), rect("b", 0, 20, 20, 10)] });
    e.selected = ["a", "b"];
    e.activateAlign();
    e.toggleAlign({ kind: "align", edge: "left" });
    expect(e.align?.x).not.toBeNull();
    expect(e.align?.draft).toBeNull();
    expect(e.canApplyAlign).toBe(false);
    expect(e.alignAvailable({ kind: "distribute", mode: "gaps-x" })).toBe(false);
    e.toggleAlign({ kind: "distribute", mode: "gaps-y" });
    expect(e.align?.y).toBeNull();
  });

  test("selected groups move as one object when distributing", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [
      rect("g1", 0, 0, 10, 10), rect("g2", 20, 0, 10, 10), rect("m", 31, 0, 10, 10), rect("z", 100, 0, 10, 10),
    ] });
    e.selected = ["g1", "g2"];
    const group = (await e.newGroup())!;
    e.selectGroup(group);
    e.selected = [...e.selected, "m"];
    e.activateAlign();
    expect(e.align!.units.map(u => [...u.ids].sort())).toEqual([["g1", "g2"], ["m"]]);
    expect(e.alignAvailable({ kind: "distribute", mode: "gaps-x" })).toBe(false);
    e.cancel();
    e.selected = [...e.selected, "z"];
    e.activateAlign();
    e.toggleAlign({ kind: "distribute", mode: "gaps-x" });
    await e.applyAlign();
    // Group 0–30 and z 100–110 stay; m sits in the middle of the 70 mm free space.
    expect(lefts(e.document, ["g1", "g2", "m", "z"])).toEqual([0, 20, 60, 100]);
  });

  test("undo and redo end the session so Apply cannot restore an outdated draft", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 10, 0, 10, 10), rect("b", 40, 20, 20, 10), rect("x", 0, 90, 5, 5)] });
    await e.commit({ ...e.document, shapes: e.document.shapes.map(s => s.id === "x" ? { ...s, name: "Moved" } : s) });
    e.selected = ["a", "b"];
    e.activateAlign();
    e.toggleAlign({ kind: "align", edge: "left" });
    expect(e.canApplyAlign).toBe(true);
    await e.transact("undo");
    expect(e.alignActive).toBe(false);
    expect(e.align).toBeNull();
    expect(await e.applyAlign()).toBe(false);
    expect(e.document.shapes.find(s => s.id === "x")!.name).toBe("x");
    e.activateAlign();
    await e.transact("redo");
    expect(e.alignActive).toBe(false);
  });

  test("busy state disables controls without dropping chosen arrangements", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 10, 0, 10, 10), rect("b", 40, 20, 20, 10)] });
    e.selected = ["a", "b"];
    e.activateAlign();
    e.toggleAlign({ kind: "align", edge: "left" });
    e.toggleAlign({ kind: "align", edge: "top" });
    e.busy = true;
    expect(e.alignAvailable({ kind: "align", edge: "left" })).toBe(false);
    expect(e.canApplyAlign).toBe(false);
    e.setAlignReference("largest");
    expect(e.align?.x).toEqual({ kind: "align", edge: "left" });
    expect(e.align?.y).toEqual({ kind: "align", edge: "top" });
    e.busy = false;
    expect(e.canApplyAlign).toBe(true);
  });

  test("the preview moves unselected attached stitching exactly as Apply does", async () => {
    const e = editor();
    const piece = rect("piece", 40, 0, 80, 40);
    const seam = { ...rect("seam", 45, 5, 70, 30), stitchOnly: true, stitchParentId: piece.id };
    expect(await e.commit({ ...emptyDocument(), shapes: [piece, seam, rect("other", 0, 60, 10, 10)] })).toBe(true);
    const seamLeft = (doc: typeof e.document) => edge(doc, "seam", "x");
    e.selected = ["piece", "other"];
    e.activateAlign();
    e.toggleAlign({ kind: "align", edge: "left" });
    // The piece moves 40 mm left; its unselected seam follows in the preview, not only after Apply.
    expect(seamLeft(e.align!.draft!)).toBeCloseTo(5);
    const previewed = e.align!.draft!.shapes.find(s => s.id === "seam");
    await e.applyAlign();
    expect(e.document.shapes.find(s => s.id === "seam")).toEqual(previewed);
  });

  test("locked targets cannot be aligned and a competing commit ends the session", async () => {
    const e = editor();
    await e.commit({ ...emptyDocument(), shapes: [rect("a", 0, 0, 10, 10), { ...rect("b", 20, 5, 10, 10), locked: true }] });
    e.selected = ["a", "b"];
    expect(e.canAlign).toBe(false);
    e.activateAlign();
    expect(e.alignActive).toBe(false);
    e.selected = ["a"];
    e.activateAlign();
    e.setAlignReference("selection");
    await e.commit({ ...e.document, shapes: e.document.shapes.map(s => s.id === "a" ? { ...s, name: "Renamed" } : s) });
    expect(e.alignActive).toBe(false);
  });
});

test('one tool session blocks variable and object-state edits for every tool', async () => {
  const e = editor();
  const shape = (id: string, x: number) => ({id, name:id, kind:'rectangle' as const, points:[{x,y:0},{x:x+10,y:10}], radius:0, rotation:0});
  await e.commit({...e.document, shapes:[shape('a',0),shape('b',5)]});
  const sessions = [
    ['trim', () => e.activateTrim()],
    ['boolean', () => e.activateMerge()],
    ['offset', () => e.activateOffset()],
    ['align', () => e.activateAlign()],
    ['transform', () => e.activateTransform('move')],
  ] as const;
  for (const [session, activate] of sessions) {
    e.selected = ['a','b'];
    expect(e.toolSession).toBeNull();
    expect(e.canEditVariables).toBe(true);
    activate();
    expect(e.toolSession).toBe(session);
    expect(e.canEditVariables).toBe(false);
    expect(e.canToggleObjectState).toBe(false);
    e.cancel();
  }
  e.selected = ['a','b'];
  e.activateOffset();
  await e.applyToolSession();
  expect(e.toolSession).toBeNull();
  expect(e.document.shapes).toHaveLength(4);
});

describe("Calibrate image", () => {
  const image = { id: "img", name: "Scan", kind: "image" as const, image: "data:image/png;base64,AAAA",
    points: [{ x: 0, y: 0 }, { x: 100, y: 50 }], radius: 0, rotation: 0 };
  async function calibrating() {
    const e = editor();
    e.pan = { x: 0, y: 0 };
    e.zoom = 1;
    await e.commit({ ...emptyDocument(), shapes: [image] });
    e.selected = [image.id];
    e.activateCalibration();
    return e;
  }
  const corners = (shape: Parameters<typeof worldPoints>[0]) =>
    worldPoints(shape).map(p => [+p.x.toFixed(9), +p.y.toFixed(9)]);
  const click = (e: Controller, x: number, y: number, button = 0, shift = false) =>
    e.pointerDown({ x, y }, button, shift, false);
  test("is only offered for one visible, unlocked image without size links", async () => {
    const e = editor();
    const rect = { id: "r", name: "R", kind: "rectangle" as const, points: [{ x: 0, y: 0 }, { x: 5, y: 5 }], radius: 0, rotation: 0 };
    await e.commit({ ...emptyDocument(), shapes: [image, rect] });
    e.selected = ["r"];
    expect(e.canCalibrateImage).toBe(false);
    e.selected = ["img", "r"];
    expect(e.canCalibrateImage).toBe(false);
    e.selected = ["img"];
    expect(e.canCalibrateImage).toBe(true);
    e.document = { ...e.document, shapes: [{ ...image, bindings: [{ property: "width", expression: "w" } as never] }, rect] };
    expect(e.calibrationUnavailable).toBe("unlinkVariables");
    expect(e.canCalibrateImage).toBe(false);
  });
  test("picks two points, previews from the original and applies one undo step", async () => {
    const e = await calibrating();
    expect(e.toolSession).toBe("calibration");
    click(e, 150, 20);
    expect(e.calibration?.error).toBe("Pick a point on the image.");
    expect(e.calibration?.stage).toBe("point1");
    click(e, 10, 20);
    expect(e.calibration?.stage).toBe("point2");
    click(e, 10, 20);
    expect(e.calibration?.stage).toBe("point2");
    click(e, 60, 20);
    expect(e.calibration?.stage).toBe("review");
    expect(e.calibrationMeasured).toBeCloseTo(50);
    expect(e.canApplyCalibration).toBe(false);
    e.setCalibrationDistance(200);
    expect(e.calibrationFactor).toBeCloseTo(4);
    e.setCalibrationDistance(100);
    expect(e.calibrationFactor).toBeCloseTo(2);
    expect(e.document.shapes[0]).toEqual(image);
    const scaled = e.preview!.shapes[0];
    expect(corners(scaled)).toEqual([[-10, -20], [190, 80]]);
    click(e, 0, 0, 2);
    await vi.waitFor(() => expect(e.calibrationActive).toBe(false));
    await vi.waitFor(() => expect(e.busy).toBe(false));
    expect(corners(e.document.shapes[0])).toEqual([[-10, -20], [190, 80]]);
    expect(e.selected).toEqual(["img"]);
    await e.transact("undo");
    expect(e.document.shapes[0]).toEqual(image);
    // The only earlier step is the setup commit.
    await e.transact("undo");
    expect(e.document.shapes).toEqual([]);
  });
  test("Escape steps back through the picked points and Cancel keeps the document", async () => {
    const e = await calibrating();
    // With nothing to step back to, the caller cancels (and refocuses the canvas).
    expect(e.backToolSession()).toBe(false);
    expect(e.calibrationActive).toBe(true);
    click(e, 10, 10);
    expect(e.backToolSession()).toBe(true);
    expect(e.calibration?.stage).toBe("point1");
    click(e, 10, 10);
    click(e, 30, 10);
    // Re-picking point 1 measures from the pointer to point 2.
    e.pickCalibrationPoint("point1");
    e.pointerMove({ x: 20, y: 10 }, false);
    expect(e.calibrationMeasured).toBeCloseTo(10);
    expect(e.backToolSession()).toBe(true);
    expect(e.calibrationMeasured).toBeCloseTo(20);
    e.setCalibrationDistance(40);
    e.pickCalibrationPoint("point2");
    expect(e.preview).toBeNull();
    e.pointerMove({ x: 50, y: 30 }, false, false, true);
    // Shift keeps 45° steps from point 1: (40, 20) away rounds to the diagonal.
    const c = e.calibration!.candidate!;
    expect(c.x - 10).toBeCloseTo(c.y - 10, 9);
    expect(e.backToolSession()).toBe(true);
    expect(e.calibration?.stage).toBe("review");
    expect(e.calibration?.p2).toEqual({ x: 30, y: 10 });
    expect(e.calibrationFactor).toBeCloseTo(2);
    e.cancel();
    expect(e.calibrationActive).toBe(false);
    expect(e.document.shapes[0]).toEqual(image);
    expect(e.canUndo).toBe(true);
    expect(e.revision).toBe(1);
  });
  test("an invalid distance blocks Apply and undo ends the session", async () => {
    const e = await calibrating();
    click(e, 10, 10);
    click(e, 30, 10);
    e.setCalibrationDistance(NaN);
    expect(e.calibration?.error).toMatch(/greater than zero/);
    expect(e.canApplyCalibration).toBe(false);
    await e.applyToolSession();
    expect(e.document.shapes[0]).toEqual(image);
    await e.transact("undo");
    expect(e.calibrationActive).toBe(false);
  });
});
describe("desktop file conflicts", () => {
  test("a save conflict keeps the edits unsaved and resolution choices continue the save", async () => {
    const e = editor();
    await e.commit({ version: 5, shapes: [shape] });
    e.name = "wallet.leather";
    const save = vi.fn(async (..._args: unknown[]) => ({ outcome: "conflict", reason: "changed", name: "wallet.leather" }));
    const saveCopy = vi.fn(async () => ({ outcome: "saved", name: "copy of wallet.leather" }));
    Object.assign(e.files, { save, saveCopy });
    await e.save();
    expect(e.saveConflict).toEqual({ reason: "changed", name: "wallet.leather" });
    expect(e.dirty).toBe(true);
    save.mockResolvedValueOnce({ outcome: "saved", name: "wallet.leather" } as never);
    await e.resolveSaveConflict("overwrite");
    expect(save).toHaveBeenLastCalledWith(e.document, "wallet.leather", [], { overwrite: true });
    expect(e.saveConflict).toBeUndefined();
    expect(e.dirty).toBe(false);

    await e.edit("a", { name: "Changed" });
    await e.save();
    expect(e.saveConflict?.reason).toBe("changed");
    await e.resolveSaveConflict("copy");
    expect(saveCopy).toHaveBeenCalledWith(e.document, "copy of wallet.leather", []);
    expect(e.name).toBe("copy of wallet.leather");
    expect(e.saveConflict).toBeUndefined();

    await e.edit("a", { name: "Again" });
    await e.save();
    save.mockResolvedValueOnce({ outcome: "cancelled", name: e.name } as never);
    await e.resolveSaveConflict("elsewhere");
    expect(save).toHaveBeenLastCalledWith(e.document, e.name, [], { choose: true });
    expect(e.saveConflict?.reason).toBe("changed");
    await e.resolveSaveConflict("cancel");
    expect(e.saveConflict).toBeUndefined();
    expect(e.dirty).toBe(true);
  });
  test("reloading from disk replaces the document and clears warnings", async () => {
    const e = editor();
    await e.commit({ version: 5, shapes: [shape] });
    e.saveConflict = { reason: "changed", name: e.name };
    e.diskChange = "changed";
    e.savedBaseline = "";
    vi.stubGlobal("confirm", vi.fn(() => true));
    Object.assign(e.files, { reload: vi.fn(async () => ({ document: emptyDocument(), name: "disk.leather" })) });
    await e.resolveSaveConflict("reload");
    vi.unstubAllGlobals();
    expect(e.document.shapes).toHaveLength(0);
    expect(e.name).toBe("disk.leather");
    expect(e.dirty).toBe(false);
    expect(e.saveConflict).toBeUndefined();
    expect(e.diskChange).toBeUndefined();
  });
  test("disk checks report changes and drop results that arrive after another file operation", async () => {
    const e = editor();
    const diskState = vi.fn(async () => "changed");
    Object.assign(e.files, { nativeFile: true, handle: 1, diskState });
    await e.checkDisk();
    expect(e.diskChange).toBe("changed");
    diskState.mockResolvedValueOnce("unchanged");
    await e.checkDisk();
    expect(e.diskChange).toBeUndefined();
    let finish!: (state: string) => void;
    diskState.mockReturnValueOnce(new Promise((resolve) => { finish = resolve; }));
    const checking = e.checkDisk();
    e.files.handle = 2;
    finish("missing");
    await checking;
    expect(e.diskChange).toBeUndefined();
    Object.assign(e.files, { nativeFile: false });
    await e.checkDisk();
    expect(diskState).toHaveBeenCalledTimes(3);
  });
  test("a slow disk check is not repeated while it runs", async () => {
    const e = editor();
    let finish!: (state: string) => void;
    const diskState = vi.fn(() => new Promise((resolve) => { finish = resolve; }));
    Object.assign(e.files, { nativeFile: true, handle: 1, diskState });
    const first = e.checkDisk();
    await e.checkDisk();
    expect(diskState).toHaveBeenCalledTimes(1);
    finish("changed");
    await first;
    expect(e.diskChange).toBe("changed");
    diskState.mockRejectedValueOnce(Error("offline"));
    await e.checkDisk();
    diskState.mockResolvedValueOnce("unchanged");
    await e.checkDisk();
    expect(diskState).toHaveBeenCalledTimes(3);
    expect(e.diskChange).toBeUndefined();
  });
  test("renaming, new projects and opening clear file warnings", async () => {
    const e = editor();
    e.diskChange = "missing";
    e.rename("other");
    expect(e.diskChange).toBeUndefined();
    e.saveConflict = { reason: "missing", name: "other.leather" };
    Object.assign(e.files, { openInFolder: vi.fn(async () => ({ document: emptyDocument(), name: "Card.leather" })) });
    vi.stubGlobal("confirm", vi.fn(() => true));
    await e.openFromFolder("Wallets/Card.leather");
    vi.unstubAllGlobals();
    expect(e.files.openInFolder).toHaveBeenCalledWith("Wallets/Card.leather");
    expect(e.name).toBe("Card.leather");
    expect(e.saveConflict).toBeUndefined();
  });
  test("renaming keeps the last file's location for the save dialog; new projects and recoveries forget it", async () => {
    const e = editor();
    Object.assign(e.files, { handle: 3, location: 3 });
    e.rename("Belt v2");
    expect(e.files.handle).toBeNull();
    expect(e.files.location).toBe(3);
    vi.stubGlobal("confirm", vi.fn(() => true));
    await e.newProject();
    vi.unstubAllGlobals();
    expect(e.files.location).toBeNull();
  });
  test("a failed open restores the previous file binding and location", async () => {
    const e = editor();
    Object.assign(e.files, { handle: 3, location: 3 });
    Object.assign(e.files, {
      openInFolder: vi.fn(async function (this: { handle: number; location: number }) {
        this.handle = 9; this.location = 9;
        throw Error("broken");
      }),
    });
    await e.openFromFolder("Broken.leather");
    expect(e.files.handle).toBe(3);
    expect(e.files.location).toBe(3);
  });
  test("the export folder belongs to the open project: reloads keep it, other projects start fresh", async () => {
    const e = editor();
    vi.stubGlobal("confirm", vi.fn(() => true));
    const file = async () => ({ document: emptyDocument(), name: "Belt.leather" });
    Object.assign(e.files, { exportLocation: 2, reload: vi.fn(file), openInFolder: vi.fn(file) });
    await e.reloadFromDisk();
    expect(e.files.exportLocation).toBe(2);
    await e.openFromFolder("Belt.leather");
    expect(e.files.exportLocation).toBeNull();
    e.files.exportLocation = 3;
    await e.newProject();
    vi.unstubAllGlobals();
    expect(e.files.exportLocation).toBeNull();
  });
  test("cancelling a conflict while a file operation runs closes it, so the next conflicting save asks again", async () => {
    const e = editor();
    await e.commit({ version: 5, shapes: [shape] });
    const save = vi.fn(async () => ({ outcome: "conflict", reason: "changed", name: "wallet.leather" }));
    Object.assign(e.files, { save });
    await e.save();
    expect(e.saveConflict?.reason).toBe("changed");
    e.fileBusy = true;
    await e.resolveSaveConflict("overwrite");
    expect(save).toHaveBeenCalledTimes(1);
    await e.resolveSaveConflict("cancel");
    expect(e.saveConflict).toBeUndefined();
    e.fileBusy = false;
    await e.save();
    expect(e.saveConflict?.reason).toBe("changed");
  });
});

describe("plugin tools", () => {
  const square = (id: string, x = 0) => ({ id, name: id, kind: "rectangle" as const, points: [{ x, y: 0 }, { x: x + 10, y: 10 }], radius: 0, rotation: 0 });
  async function start(e: Controller) {
    await e.commit({ ...e.document, shapes: [square("a")] });
    e.selected = ["a"];
  }
  test("preview from the unchanged project and commit one undo step on Apply", async () => {
    const e = editor();
    await start(e);
    let count = 2;
    e.activatePluginTool("p/t", (doc) => ({ ...doc, shapes: [...doc.shapes, ...Array.from({ length: count }, (_, i) => square(`n${i}`, 20 * (i + 1)))] }));
    expect(e.toolSession).toBe("plugin");
    expect(e.preview!.shapes).toHaveLength(3);
    count = 1;
    e.refreshPluginTool();
    expect(e.preview!.shapes).toHaveLength(2);
    expect(e.document.shapes).toHaveLength(1);
    const revision = e.revision;
    await e.applyToolSession();
    expect([e.toolSession, e.revision, e.selected]).toEqual([null, revision + 1, ["n0"]]);
    await e.transact("undo");
    expect(e.document.shapes.map((s) => s.id)).toEqual(["a"]);
  });
  test("errors and invalid geometry block Apply, and Cancel restores the selection", async () => {
    const e = editor();
    await start(e);
    let fail = true;
    e.activatePluginTool("p/t", (doc) => {
      if (fail) throw Error("Too wide");
      return { ...doc, shapes: [...doc.shapes, square("b", NaN)] };
    });
    expect([e.pluginTool!.error, e.canApplyPluginTool, e.preview]).toEqual(["Too wide", false, null]);
    fail = false;
    e.refreshPluginTool();
    expect(e.pluginTool!.error).not.toBe("");
    expect(e.canApplyPluginTool).toBe(false);
    const revision = e.revision;
    await e.applyPluginTool();
    e.cancel();
    expect([e.revision, e.pluginTool, e.preview, e.selected]).toEqual([revision, null, null, ["a"]]);
  });
  test("a competing commit or undo closes the tool", async () => {
    const e = editor();
    await start(e);
    e.activatePluginTool("p/t", (doc) => doc);
    await e.commit({ ...e.document, shapes: [square("a", 5)] });
    expect(e.pluginTool).toBeNull();
    e.activatePluginTool("p/t", (doc) => doc);
    await e.transact("undo");
    expect(e.pluginTool).toBeNull();
  });
  test("right-click applies, and canvas clicks keep the selection", async () => {
    const e = editor();
    await start(e);
    e.activatePluginTool("p/t", (doc) => ({ ...doc, shapes: [...doc.shapes, square("b", 20)] }));
    e.pointerDown({ x: 700, y: 600 }, 0, false, false);
    expect([e.selected, e.toolSession]).toEqual([["a"], "plugin"]);
    expect(e.canStyle).toBe(false);
    e.pointerDown({ x: 700, y: 600 }, 2, false, false);
    await e.transactionQueue;
    await vi.waitFor(() => expect(e.document.shapes).toHaveLength(2));
  });
});
