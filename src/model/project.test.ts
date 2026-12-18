import { test, expect } from "vitest";
import { parseProject } from "./project";
test("empty project round-trips", () =>
  expect(parseProject('{"version":3,"shapes":[]}')).toEqual({
    version: 25,
    printLayouts: [],
    objectTree: [],
    stitchGroups: [],
    stitchLinks: [],
    shapes: [],
    guides: [],
  }));
test("migrates old pieces and preserves stitching metadata", () => {
  const d = parseProject(
    JSON.stringify({
      version: 1,
      pieces: [
        {
          id: "a",
          x: 2,
          y: 3,
          width: 50,
          height: 20,
          radius: 4,
          stitch: 2,
          spacing: 3,
        },
      ],
    }),
  );
  expect(d.shapes[0].points[1]).toEqual({ x: 52, y: 23 });
  expect(d.shapes[0].legacyStitch).toEqual({ offset: 2, spacing: 3 });
  expect(d.shapes[0].rotation).toBe(0);
  expect(d.shapes[0].name).toBe("Rounded piece");
  const legacy = JSON.stringify({ version: 1, pieces: [{ id: "a", x: 0, y: 0, width: 5, height: 5, radius: 0, stitch: 0, spacing: 1 }] });
  expect(parseProject(legacy, { legacyPieceName: "Teil" }).shapes[0].name).toBe("Teil");
});
const line = {
  id: "a",
  name: "Line",
  kind: "line",
  points: [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
  ],
  radius: 0,
  rotation: 0,
};
test("migrates v2 without changing coordinates", () => {
  const d = parseProject(JSON.stringify({ version: 2, shapes: [line] }));
  expect(d.version).toBe(25);
  expect(d.shapes[0].points).toEqual(line.points);
});
test.each([
  null,
  { version: 119, shapes: [] },
  { version: 4, shapes: [null] },
  { version: 4, shapes: [line, line] },
  { version: 4, shapes: [{ ...line, rotation: null }] },
  {
    version: 4,
    shapes: [
      {
        ...line,
        points: [
          { x: 0, y: 0 },
          { x: 0, y: 0 },
        ],
      },
    ],
  },
  { version: 4, shapes: [{ ...line, kind: "rectangle" }] },
])("rejects malformed project %#", (value) =>
  expect(() => parseProject(JSON.stringify(value))).toThrow(),
);
test("v3 migration retains precision, rotation, and inactive stitch metadata", () => {
  const shape = {
    ...line,
    rotation: 12.345,
    points: [
      { x: 0.123456789, y: 0 },
      { x: 10, y: 0 },
    ],
    legacyStitch: { offset: 3, spacing: 2 },
  };
  const project = parseProject(JSON.stringify({ version: 3, shapes: [shape] }));
  expect(project.version).toBe(25);
  expect(project.shapes[0].points).toEqual(shape.points);
  expect(project.shapes[0].rotation).toBeCloseTo(shape.rotation);
  expect(project.shapes[0].legacyStitch).toEqual(shape.legacyStitch);
});
test.each([undefined, 0, 361, -361, null])(
  "rejects invalid arc sweep %s",
  (sweep) =>
    expect(() =>
      parseProject(
        JSON.stringify({
          version: 4,
          shapes: [{ ...line, kind: "arc", sweep }],
        }),
      ),
    ).toThrow(),
);

test("v5 retains exact matrices and metadata, rejects singular and nonfinite transforms", () => {
  const transform = { a: 2, b: 0.25, c: 0.3, d: 0.5, e: 12, f: -5 };
  const shape = { ...line, transform, legacyStitch: { spacing: 3 } };
  const next = parseProject(JSON.stringify({ version: 5, shapes: [shape] }));
  expect(next.shapes[0].transform).toEqual(transform);
  expect(parseProject(JSON.stringify(next))).toEqual(next);
  for (const m of [
    { ...transform, a: 0, b: 0 },
    { ...transform, a: null },
    { ...transform, e: 1e8 },
  ])
    expect(() =>
      parseProject(
        JSON.stringify({ version: 5, shapes: [{ ...shape, transform: m }] }),
      ),
    ).toThrow();
  expect(
    parseProject(JSON.stringify({ version: 4, shapes: [line] })).version,
  ).toBe(25);
});

test("rejects links referencing missing stitch lines", () => {
  expect(() => parseProject(JSON.stringify({
    version: 11, shapes: [], stitchLinks: [{id: 1, members: ["a", "b"]}],
  }))).toThrow("Invalid stitch link member");
});

test("fill overrides survive round trips and reject invalid values", () => {
  const shape = { id: "fill", name: "Fill", kind: "rectangle", points: [{ x: 0, y: 0 }, { x: 20, y: 10 }], radius: 0, rotation: 0, fillColor: "#ab12EF", fillOpacity: 0, fillMode: "cutout", strokeColor: "#123456", strokeOpacity: 0.4, strokeStyle: "dotted" };
  const encode = (changes = {}) => JSON.stringify({ version: 11, shapes: [{ ...shape, ...changes }] });
  const doc = parseProject(encode());
  expect(parseProject(JSON.stringify(doc)).shapes[0]).toMatchObject(shape);
  for (const changes of [{ fillMode: "invalid" }, { strokeStyle: "dash-dot" }, { strokeStyle: 1 }, { strokeColor: "red" }, { strokeOpacity: -1 }, { strokeOpacity: 1.1 }, { fillOpacity: -1 }, { fillOpacity: 1.01 }, { fillColor: "red" }])
    expect(() => parseProject(encode(changes))).toThrow("Invalid fill");
});

test("embedded images round trip and reject external sources", () => {
  const shape = {id:"image",name:"Reference",kind:"image",image:"data:image/png;base64,AAAA",points:[{x:0,y:0},{x:20,y:10}],radius:0,rotation:0,fillOpacity:0.5};
  const parsed = parseProject(JSON.stringify({version:16,shapes:[shape]}));
  expect(parsed.shapes[0]).toMatchObject(shape);
  expect(() => parseProject(JSON.stringify({version:16,shapes:[{...shape,image:"https://example.com/image.png"}]}))).toThrow("Invalid image");
});

test("SVG image data survives project migration and round trips", () => {
  const image = "data:image/svg+xml;base64,PHN2Zy8+";
  const input = {version:16,shapes:[{id:"svg",name:"SVG",kind:"image",image,points:[{x:0,y:0},{x:20,y:10}],radius:0,rotation:0}]};
  const migrated = parseProject(JSON.stringify(input));
  expect(migrated.version).toBe(25);
  expect(migrated.shapes[0].image).toBe(image);
  expect(parseProject(JSON.stringify(migrated))).toEqual(migrated);
});
test("format 25 keeps variables and property links; format 24 needs neither", () => {
  const shape = { id: "a", kind: "rectangle", name: "{brand} card", points: [{ x: 0, y: 0 }, { x: 86, y: 54 }], radius: 0, rotation: 0,
    bindings: [{ property: "width", expression: "{card_w}", unit: "mm" }] };
  const variables = [{ id: "1", name: "card_w", kind: "number", value: "86" }, { id: "2", name: "brand", kind: "text", value: "Acme" }];
  const doc = parseProject(JSON.stringify({ version: 25, variables, shapes: [shape] }));
  expect(doc.variables).toEqual(variables);
  expect(doc.shapes[0].bindings).toEqual(shape.bindings);
  expect(parseProject(JSON.stringify(doc))).toEqual(doc);
  const old = parseProject(JSON.stringify({ version: 24, shapes: [{ ...shape, bindings: undefined }] }));
  expect(old.variables).toBeUndefined();
  expect(old.shapes[0].bindings).toBeUndefined();
  expect(() => parseProject(JSON.stringify({ version: 25, variables: [{ ...variables[0], kind: "color" }], shapes: [] }))).toThrow();
  expect(() => parseProject(JSON.stringify({ version: 25, shapes: [{ ...shape, bindings: [{ property: "width", expression: "a", unit: "cm" }] }] }))).toThrow();
});
