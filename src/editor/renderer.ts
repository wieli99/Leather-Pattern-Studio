import { displayTemplate } from "../model/variables";
import { flattenOutline } from "../model/flattenOutline";
import type { Point } from "../model/project";
import { textFont, measureText } from "../model/text";
import { constructionGuides } from "./construction";
import { drawAnnotation } from "./annotationRenderer";
import {
  drawRotationGizmo,
  drawPivotPoint,
  drawTransformReadout,
} from "./transformUi";
import { isIndicator } from "../model/indicators";
import { outlineDash } from "../model/outlineStyle";
import { isClosedShape } from "../model/closedShape";
import { drawStitches } from "./stitchRenderer";
import { isCurve, cubicSegments } from "../model/curves";
import { snappedAxes, snapLabel } from "./snapping";
import { t } from "../i18n";
import type { Controller } from "./controller";
import {
  bounds,
  shapeMatrix,
  applyMatrix,
  isPolygon,
  polygonFillets,
  distance,
} from "../model/geometry";
import type { Shape } from "../model/project";
/** Path commands that adapters of `shapePath` build a rounded rectangle from. */
export interface RoundRectSink {
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  arc(x: number, y: number, radius: number, start: number, end: number): void;
  closePath(): void;
}
/** Trace `roundRect` for path adapters that lack it, matching the canvas command. */
export function traceRoundRect(sink: RoundRectSink, x: number, y: number, w: number, h: number, r: number) {
  sink.moveTo(x + r, y);
  sink.lineTo(x + w - r, y);
  if (r) sink.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
  sink.lineTo(x + w, y + h - r);
  if (r) sink.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  sink.lineTo(x + r, y + h);
  if (r) sink.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  sink.lineTo(x, y + r);
  if (r) sink.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  sink.closePath();
}
export function shapePath(ctx: CanvasRenderingContext2D | Path2D, s: Shape) {
  const a = s.points[0],
    b = s.points[s.points.length - 1];
  if ("beginPath" in ctx) ctx.beginPath();
  if (isIndicator(s.kind)) return;
  if (s.kind === "compound") {
    for (const contour of s.contours ?? []) {
      ctx.moveTo(contour[0][0].x, contour[0][0].y);
      for (const [, c1, c2, end] of contour)
        ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, end.x, end.y);
      ctx.closePath();
    }
  } else if (isCurve(s)) {
    ctx.moveTo(a.x, a.y);
    for (const [, c1, c2, end] of cubicSegments(s))
      ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, end.x, end.y);
    if (isClosedShape(s)) ctx.closePath();
  } else if ((isPolygon(s) && s.radius > 0) || s.cornerRadii || s.cornerChamfers) {
    const corners = polygonFillets(s).corners;
    ctx.moveTo(corners.at(-1)!.end.x, corners.at(-1)!.end.y);
    for (const c of corners) {
      ctx.lineTo(c.start.x, c.start.y);
      if (!c.radius) ctx.lineTo(c.end.x, c.end.y);
      if (c.radius)
        ctx.arc(
          c.center.x,
          c.center.y,
          c.radius,
          c.angle,
          c.angle + c.span,
          c.span < 0,
        );
    }
    ctx.closePath();
  } else if (s.kind === "arc") {
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.arc(
      a.x,
      a.y,
      Math.hypot(b.x - a.x, b.y - a.y),
      angle,
      angle + ((s.sweep ?? 0) * Math.PI) / 180,
      (s.sweep ?? 0) < 0,
    );
  } else if (s.kind === "rectangle")
    ctx.roundRect(
      Math.min(a.x, b.x),
      Math.min(a.y, b.y),
      Math.abs(b.x - a.x),
      Math.abs(b.y - a.y),
      Math.min(s.radius, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2),
    );
  else if (s.kind === "circle")
    ctx.arc(a.x, a.y, Math.hypot(b.x - a.x, b.y - a.y), 0, Math.PI * 2);
  else if (s.kind === "ellipse")
    ctx.ellipse(
      (a.x + b.x) / 2,
      (a.y + b.y) / 2,
      Math.abs(b.x - a.x) / 2,
      Math.abs(b.y - a.y) / 2,
      0,
      0,
      Math.PI * 2,
    );
  else {
    const closed = s.kind === "polyline" && isClosedShape(s);
    const points = closed ? s.points.slice(0, -1) : s.points;
    points.forEach((p, i) =>
      i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y),
    );
    if (closed) ctx.closePath();
  }
}
export function attachRenderer(canvas: HTMLCanvasElement, editor: Controller) {
  const ctx = canvas.getContext("2d")!;
  let frame = 0,
    dirty = true;
  const images = new Map<string, HTMLImageElement>();
  const svgRasters = new Map<string, { canvas: HTMLCanvasElement; width: number; height: number }>();
  const unsubscribe = editor.subscribe(() => {
    dirty = true;
  });
  const observer = new ResizeObserver(() => {
    dirty = true;
  });
  observer.observe(canvas);
  function draw() {
    const sources = new Set((editor.preview ?? editor.document).shapes.map(s => s.image));
    for (const source of images.keys()) if (!sources.has(source)) { images.delete(source); svgRasters.delete(source); }
    const rect = canvas.getBoundingClientRect(),
      dpr = devicePixelRatio || 1,
      w = rect.width,
      h = rect.height;
    if (
      canvas.width !== Math.round(w * dpr) ||
      canvas.height !== Math.round(h * dpr)
    ) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    editor.width = w;
    editor.height = h;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const css = getComputedStyle(canvas),
      color = (name: string) => css.getPropertyValue("--" + name).trim();
    const z = editor.zoom,
      pan = editor.pan,
      gridFactor = editor.units === "mm" ? 10 : 2,
      spacing =
        editor.gridSize *
        Math.max(
          1,
          Math.pow(gridFactor, Math.ceil(Math.log(18 / (z * editor.gridSize)) / Math.log(gridFactor))),
        ),
      step = spacing * z;
    const rulerStep = editor.units === "mm" ? step : 25.4 * Math.pow(2, Math.ceil(Math.log2(60 / (z * 25.4)))) * z;
    ctx.fillStyle = color("grid");
    ctx.strokeStyle = color("grid");
    ctx.lineWidth = 0.5;
    if (editor.gridStyle === "dots") {
      ctx.fillStyle = color("grid-dot");
      for (let x = ((pan.x % step) + step) % step; x < w; x += step)
        for (let y = ((pan.y % step) + step) % step; y < h; y += step)
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
    } else {
      ctx.beginPath();
      for (let x = ((pan.x % step) + step) % step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = ((pan.y % step) + step) % step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = color("muted");
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(pan.x, 0);
    ctx.lineTo(pan.x, h);
    ctx.moveTo(0, pan.y);
    ctx.lineTo(w, pan.y);
    ctx.stroke();
    ctx.save();
    ctx.translate(pan.x, pan.y);
    ctx.scale(z, z);
    function shape(s: Shape, preview = false) {
      if (s.id === editor.editingTextId) return;
      ctx.save();
      if (s.kind === "image" && s.image) {
        let bitmap = images.get(s.image);
        if (!bitmap) {
          bitmap = new Image();
          bitmap.onload = () => { dirty = true; };
          bitmap.src = s.image;
          images.set(s.image, bitmap);
        }
        if (bitmap.complete && bitmap.naturalWidth) {
          const m = shapeMatrix(s), a = s.points[0], b = s.points[1];
          ctx.transform(m.a,m.b,m.c,m.d,m.e,m.f);
          ctx.globalAlpha = s.fillOpacity ?? 1;
          let source: CanvasImageSource = bitmap;
          if (s.image.startsWith("data:image/svg+xml;")) {
            // Resolve the SVG viewport at its original aspect ratio first.
            // Drawing the resulting pixels cannot reapply SVG aspect fitting.
            const resolution = Math.max(
              Math.abs(b.x - a.x) * Math.hypot(m.a, m.b),
              Math.abs(b.y - a.y) * Math.hypot(m.c, m.d) * bitmap.naturalWidth / bitmap.naturalHeight,
            ) * z * dpr;
            const width = Math.max(1, Math.min(4096, Math.ceil(resolution)));
            const height = Math.max(1, Math.min(4096, Math.ceil(width * bitmap.naturalHeight / bitmap.naturalWidth)));
            let raster = svgRasters.get(s.image);
            if (!raster || raster.width !== width || raster.height !== height) {
              const canvas = document.createElement("canvas");
              canvas.width = width;
              canvas.height = height;
              canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
              raster = { canvas, width, height };
              svgRasters.set(s.image, raster);
            }
            source = raster.canvas;
          }
          ctx.drawImage(source, a.x, a.y, b.x - a.x, b.y - a.y);
          if (editor.selected.includes(s.id) || editor.hover === s.id) {
            ctx.globalAlpha = 1;
            ctx.strokeStyle = color("accent");
            ctx.lineWidth = 1/editor.zoom;
            ctx.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y);
          }
        }
        ctx.restore();
        return;
      }
      const primitive = new Path2D();
      shapePath(primitive, s);
      const path = new Path2D(),
        m = shapeMatrix(s);
      path.addPath(primitive, new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]));
      const selected = editor.pathCopy ? s.id === editor.pathCopy.source : editor.boolean ? s.id === editor.boolean.target : editor.selected.includes(s.id);
      ctx.lineWidth = editor.boolean?.cutters.includes(s.id) ? Math.max(s.strokeWidth ?? 0.35, 2/editor.zoom) : s.strokeWidth ?? 0.35;
      ctx.strokeStyle = editor.pathCopy?.path === s.id ? "#e34646" : editor.boolean?.cutters.includes(s.id) ? "#e34646" : preview
        ? color("preview")
        : selected
          ? color("accent")
          : editor.hover === s.id
            ? color("text")
            : color("shape");
      if (!selected && !preview && editor.hover !== s.id && !editor.boolean?.cutters.includes(s.id)) {
        ctx.strokeStyle = s.strokeColor ?? color("shape");
        ctx.globalAlpha = s.strokeOpacity ?? 1;
      }
      if (isClosedShape(s) && (!s.stitchOnly || selected || preview)) {
        ctx.save();
        ctx.globalAlpha = s.fillOpacity ?? (selected ? 0.12 : 0.05);
        ctx.fillStyle = editor.boolean?.cutters.includes(s.id) ? "#e34646" : s.fillColor ?? (selected ? color("accent") : color("shape"));
        ctx.fill(path, s.kind === "compound" ? "evenodd" : "nonzero");
        ctx.restore();
        if (s.fillMode === "skiving" || s.fillMode === "glueing" || s.fillMode === "cutout") {
          ctx.save();
          ctx.clip(path, s.kind === "compound" ? "evenodd" : "nonzero");
          ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
          ctx.strokeStyle = s.strokeColor ?? color("shape");
          ctx.globalAlpha = s.strokeOpacity ?? 1;
          const box = bounds([{ ...s, transform: undefined, rotation: 0 }]);
          ctx.beginPath();
          if (s.fillMode === "skiving" || s.fillMode === "cutout") {
            const spacing = 4 * Math.SQRT2;
            for (let offset = -box.height; offset <= box.width; offset += spacing) {
              ctx.moveTo(box.x + offset, box.y + box.height);
              ctx.lineTo(box.x + offset + box.height, box.y);
              if (s.fillMode === "cutout") {
                ctx.moveTo(box.x + offset, box.y);
                ctx.lineTo(box.x + offset + box.height, box.y + box.height);
              }
            }
          } else {
            for (let y = box.y + 2; y <= box.y + box.height - 2; y += 4) {
              ctx.moveTo(box.x, y);
              for (let x = box.x; x < box.x + box.width; x += 3) {
                const amplitude = Math.round((x - box.x) / 3) % 2 ? -1.33 : 1.33;
                ctx.bezierCurveTo(x + 1, y + amplitude, x + 2, y + amplitude, x + 3, y);
              }
            }
          }
          ctx.stroke();
          ctx.restore();
        }
      }
      if (isIndicator(s.kind) || s.kind === "measurement") {
        drawAnnotation(ctx, s, editor.units);
      } else if (s.kind === "text") {
        ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
        ctx.font = textFont(s);
        ctx.textBaseline = "top";
        ctx.fillStyle = ctx.strokeStyle;
        const size = s.fontSize ?? 5;
        const shown = displayTemplate(s.text ?? "", editor.variableDocument.variables);
        const width = measureText(shown, size, s).width;
        shown.split("\n").forEach((line, i) => {
          const w = ctx.measureText(line).width;
          const x = s.points[0].x + (s.textAlign === "right" ? width - w : s.textAlign === "center" ? (width - w) / 2 : 0);
          const y = s.points[0].y + i * size * (s.lineSpacing ?? 1.2);
          ctx.fillText(line, x, y);
          ctx.lineWidth = size / 15;
          for (const offset of [s.underline ? size : null, s.strikethrough ? size * .5 : null]) {
            if (offset === null) continue;
            ctx.beginPath(); ctx.moveTo(x, y + offset); ctx.lineTo(x + w, y + offset); ctx.stroke();
          }
        });
      } else if (!s.stitchOnly || selected || preview) {
        const dash = outlineDash(s);
        if (dash.length) {
          ctx.setLineDash(dash);
          if (s.strokeStyle === "dotted") ctx.lineCap = "round";
        }
        ctx.stroke(path);
      }
      ctx.restore();
    }
    (editor.preview ?? editor.document).shapes.filter(s => !editor.isHidden(s.id)).forEach((s) => shape(s));
    const revealed = editor.panelHoverHidden;
    if (revealed.length) {
      // Hidden objects stay out of canvas hit tests; hovering their panel row shows where they are.
      ctx.save();
      ctx.strokeStyle = color("text");
      ctx.lineWidth = 1 / z;
      ctx.setLineDash([4 / z, 4 / z]);
      for (const s of revealed) {
        if (s.kind === "image" || s.kind === "text" || s.kind === "measurement" || isIndicator(s.kind)) {
          const box = bounds([s], editor.units);
          ctx.strokeRect(box.x, box.y, box.width, box.height);
          continue;
        }
        const primitive = new Path2D(), path = new Path2D(), m = shapeMatrix(s);
        shapePath(primitive, s);
        path.addPath(primitive, new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]));
        ctx.stroke(path);
      }
      ctx.restore();
    }
    if (editor.array && editor.active.length && !editor.objectPicker) {
      const state = editor.array,
        box = bounds(editor.active),
        origin = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      ctx.save();
      ctx.strokeStyle = color("accent");
      ctx.lineWidth = 1 / z;
      ctx.setLineDash([4 / z, 4 / z]);
      ctx.beginPath();
      if (state.kind === "rectangular") {
        const vectors = [state.vector1, state.vector2];
        for (let i = 0; i < vectors.length; i++) {
          if (i === 1 && state.rows === 1 && editor.arrayStage !== "endpoint2")
            continue;
          const v = vectors[i];
          if (!v) continue;
          const scale = state.extent
            ? 1
            : Math.max(1, (i === 0 ? state.columns : state.rows) - 1);
          const end = { x: origin.x + v.x * scale, y: origin.y + v.y * scale };
          ctx.moveTo(origin.x, origin.y);
          ctx.lineTo(end.x, end.y);
          ctx.stroke();
          drawPivotPoint(ctx, end, z, color("accent"));
          ctx.font = `${12 / z}px sans-serif`;
          ctx.fillStyle = color("text");
          ctx.fillText(
            editor.formatLength(Math.hypot(v.x, v.y)) + " " + editor.unitSymbol,
            end.x + 6 / z,
            end.y - 6 / z,
          );
          ctx.beginPath();
        }
      } else {
        const p = editor.arrayPreviewCenter ?? editor.cursor;
        const r = Math.max(25 / z, Math.hypot(origin.x - p.x, origin.y - p.y));
        const start =
          Math.hypot(origin.x - p.x, origin.y - p.y) > 1e-9
            ? Math.atan2(origin.y - p.y, origin.x - p.x)
            : 0;
        const end = start + (state.angle * Math.PI) / 180;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + r * Math.cos(start), p.y + r * Math.sin(start));
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + r * Math.cos(end), p.y + r * Math.sin(end));
        ctx.moveTo(p.x + r * Math.cos(start), p.y + r * Math.sin(start));
        ctx.arc(p.x, p.y, r, start, end, state.angle < 0);
        ctx.stroke();
        ctx.setLineDash([]);
        drawPivotPoint(ctx, p, z, color("accent"));
      }
      ctx.stroke();
      ctx.restore();
    }
    const calibration = editor.calibration;
    if (calibration) {
      // Review shows the segment on the scaled preview; picking shows it on the unchanged image.
      const factor = calibration.stage === "review" ? editor.calibrationFactor ?? 1 : 1,
        p1 = calibration.stage === "point1" ? calibration.candidate ?? calibration.p1 : calibration.p1,
        raw = calibration.stage === "point2" ? calibration.candidate ?? calibration.p2 : calibration.p2,
        p2 = raw && p1 ? { x: p1.x + (raw.x - p1.x) * factor, y: p1.y + (raw.y - p1.y) * factor } : raw;
      ctx.save();
      if (p1 && p2) {
        ctx.lineWidth = 3 / z;
        ctx.strokeStyle = color("panel");
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.lineWidth = 1 / z;
        ctx.strokeStyle = color("accent");
        ctx.setLineDash([4 / z, 4 / z]);
        ctx.stroke();
        ctx.setLineDash([]);
        const label = editor.formatLength(distance(p1, p2)) + " " + editor.unitSymbol,
          mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
        ctx.font = `${12 / z}px sans-serif`;
        ctx.lineWidth = 3 / z;
        ctx.strokeStyle = color("panel");
        ctx.strokeText(label, mid.x + 6 / z, mid.y - 6 / z);
        ctx.fillStyle = color("text");
        ctx.fillText(label, mid.x + 6 / z, mid.y - 6 / z);
      }
      // The point following the pointer is shown by the drawn crosshair cursor, not a marker.
      const candidate = calibration.stage === "review" ? null : calibration.candidate;
      for (const p of [p1, p2]) if (p && p !== candidate) drawPivotPoint(ctx, p, z, color("accent"));
      ctx.restore();
    }
    if (editor.pathCopy?.path) {
      const target = editor.document.shapes.find(s => s.id === editor.pathCopy!.path);
      if (target) try {
        const { points } = flattenOutline(target);
        if (points.length > 1) {
          const [a,b] = points, angle = Math.atan2(b.y-a.y,b.x-a.x), r = 6/editor.zoom;
          ctx.save(); ctx.strokeStyle = "#e34646"; ctx.lineWidth = 2/editor.zoom;
          ctx.beginPath(); ctx.arc(a.x,a.y,3/editor.zoom,0,Math.PI*2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(a.x+Math.cos(angle)*r*3,a.y+Math.sin(angle)*r*3); ctx.stroke(); ctx.restore();
        }
      } catch { /* Invalid operands are explained in the settings panel. */ }
    }
    if (editor.booleanOperation && editor.preview) {
      ctx.save(); ctx.globalAlpha = 0.65;
      editor.document.shapes.filter(s => editor.boolean?.cutters.includes(s.id)).forEach(s => shape(s, true));
      ctx.restore();
    }
    drawStitches(ctx,editor,color);
    const trimHighlight = editor.trim?.highlight;
    if (trimHighlight && editor.pointerInside) {
      const [a] = trimHighlight;
      ctx.save();
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      for (const p of trimHighlight.slice(1)) ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = color("canvas");
      ctx.lineWidth = 9 / z;
      ctx.stroke();
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 5 / z;
      ctx.stroke();
      ctx.restore();
    }
    if (editor.segmentMode && !editor.transformTool) {
      const span = (points: Point[]) => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (const p of points.slice(1)) ctx.lineTo(p.x, p.y);
      };
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const hover = editor.pointerInside && !editor.gesture ? editor.segmentHover : null;
      if (hover?.points.length) {
        span(hover.points);
        ctx.strokeStyle = color("accent");
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 7 / z;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      for (const segment of editor.segmentSelection) {
        if (!segment.points.length) continue;
        span(segment.points);
        ctx.strokeStyle = color("canvas");
        ctx.lineWidth = 7 / z;
        ctx.stroke();
        ctx.strokeStyle = color("accent");
        ctx.lineWidth = 4 / z;
        ctx.stroke();
        // End markers show where the segment detaches from its shape.
        ctx.fillStyle = color("canvas");
        for (const p of [segment.points[0], segment.points.at(-1)!]) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.5 / z, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 1.5 / z;
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    const mirror = editor.transform?.tool === "mirror" ? editor.transform.mirror : null;
    if (mirror && editor.active.length && !editor.objectPicker) {
      const line = mirror.line;
      const p = line ? line[0] : editor.transformPivot;
      const angle = line ? Math.atan2(line[1].y-p.y, line[1].x-p.x)
        : (editor.transformAngle + ({x:0,y:90,positive:45,negative:-45}[mirror.axis ?? ""] ?? 0))*Math.PI/180;
      ctx.save();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1 / z;
      ctx.setLineDash([4/z, 4/z]);
      for (const degrees of [0, 90, 45, -45]) {
        const a = (degrees + editor.transformAngle) * Math.PI / 180;
        const origin = editor.transformPivot;
        ctx.beginPath();
        ctx.moveTo(origin.x-Math.cos(a)*10000,origin.y-Math.sin(a)*10000);
        ctx.lineTo(origin.x+Math.cos(a)*10000,origin.y+Math.sin(a)*10000);
        ctx.stroke();
      }
      if (mirror.axis) {
        ctx.beginPath();
        ctx.moveTo(p.x-Math.cos(angle)*10000,p.y-Math.sin(angle)*10000);
        ctx.lineTo(p.x+Math.cos(angle)*10000,p.y+Math.sin(angle)*10000);
        ctx.strokeStyle = "#f43f5e";
        ctx.lineWidth = 1.5/z;
        ctx.setLineDash([6/z,4/z]);
        ctx.stroke();
      }
      const hover = editor.pointerInside && !editor.space && !editor.placingPivot ? mirror.hover : null;
      if (hover) {
        const [a,b] = hover.line;
        const scale = hover.axis === "edge" ? 1 : 10000;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(hover.axis === "edge" ? a.x : a.x-(b.x-a.x)*scale, hover.axis === "edge" ? a.y : a.y-(b.y-a.y)*scale);
        ctx.lineTo(a.x+(b.x-a.x)*scale,a.y+(b.y-a.y)*scale);
        ctx.strokeStyle = color("canvas"); ctx.lineWidth = 7/z; ctx.stroke();
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4/z; ctx.stroke();
      }
      ctx.restore();
    }
    const construction = editor.constructionPreview;
    for (const guide of constructionGuides(
      editor.mode, editor.pending, editor.constrainMeasurement(editor.cursor),
    )) shape(guide, true);
    if (construction) shape(construction, true);
    else if (editor.mode === "arc-three" && editor.pending.length)
      shape(
        {
          id: "",
          name: "",
          kind: "polyline",
          points: [editor.pending[0], editor.pending[1] ?? editor.cursor],
          radius: 0,
          rotation: 0,
        },
        true,
      );
    function handleGuides(s: Shape) {
      if (!s.handles) return;
      const m = shapeMatrix(s);
      ctx.strokeStyle = color("accent");
      ctx.lineWidth = 1 / z;
      s.points.forEach((p, i) => {
        const a = applyMatrix(m, p);
        for (const v of [s.handles![i].incoming, s.handles![i].outgoing]) {
          if (Math.hypot(v.x, v.y) < 1e-9) continue;
          const b = applyMatrix(m, { x: p.x + v.x, y: p.y + v.y });
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(b.x, b.y, 3 / z, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    }
    const anchorIndicator = editor.anchorIndicator;
    if (anchorIndicator) {
      const p = anchorIndicator;
      ctx.strokeStyle = color("accent");
      ctx.fillStyle = color("canvas");
      ctx.lineWidth = 1.5 / z;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6 / z, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p.x - 3 / z, p.y);
      ctx.lineTo(p.x + 3 / z, p.y);
      ctx.moveTo(p.x, p.y - 3 / z);
      ctx.lineTo(p.x, p.y + 3 / z);
      ctx.stroke();
    }
    if (construction) handleGuides(construction);
    if (editor.tool === "select" && editor.active.length === 1)
      handleGuides(editor.active[0]);
    for (const p of editor.pending) {
      ctx.fillStyle = color("preview");
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3 / z, 0, Math.PI * 2);
      ctx.fill();
    }
    if (editor.active.length && !editor.booleanOperation && !editor.pathCopy) {
      const b = bounds(editor.active, editor.units);
      ctx.strokeStyle = color("accent");
      ctx.lineWidth = 1 / z;
      ctx.setLineDash([4 / z, 4 / z]);
      ctx.strokeRect(b.x, b.y, b.width, b.height);
      ctx.setLineDash([]);
      const pivot = editor.transformPivot;
      const hovered = editor.pointerInside
        ? editor.handleAt(editor.cursor)
        : undefined;
      if (editor.transformTool === "rotate" && !editor.objectPicker) {
        drawRotationGizmo(ctx, pivot, z, editor.transformValues.angle, hovered?.kind === "rotate", color("accent"), color("text"));
      }
      for (const handle of editor.handles()) {
        ctx.strokeStyle = ctx.fillStyle =
          handle.axis === "x"
            ? "#e87474"
            : handle.axis === "y"
              ? "#79c990"
              : color("accent");
        if (
          hovered &&
          hovered.kind === handle.kind &&
          hovered.axis === handle.axis &&
          hovered.vertex === handle.vertex &&
          hovered.handleSide === handle.handleSide
        )
          ctx.strokeStyle = ctx.fillStyle = color("text");
        ctx.lineWidth = 2 / z;
        if (handle.handleSide && editor.active.length === 1) {
          const s = editor.active[0];
          const a = applyMatrix(shapeMatrix(s), s.kind === "compound" ? s.contours!.flat()[handle.vertex!][0] : s.points[handle.vertex!]);
          ctx.lineWidth = 1 / z;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(handle.point.x, handle.point.y);
          ctx.stroke();
        }
        if (handle.axis) {
          ctx.beginPath();
          ctx.moveTo(pivot.x, pivot.y);
          ctx.lineTo(handle.point.x, handle.point.y);
          ctx.stroke();
        }
        ctx.beginPath();
        if (handle.kind === "rotate") continue;
        if (handle.kind === "move" && handle.axis) {
          const t = Math.atan2(
            handle.point.y - pivot.y,
            handle.point.x - pivot.x,
          );
          ctx.moveTo(handle.point.x, handle.point.y);
          ctx.lineTo(
            handle.point.x - (12 * Math.cos(t - 0.45)) / z,
            handle.point.y - (12 * Math.sin(t - 0.45)) / z,
          );
          ctx.lineTo(
            handle.point.x - (12 * Math.cos(t + 0.45)) / z,
            handle.point.y - (12 * Math.sin(t + 0.45)) / z,
          );
          ctx.closePath();
        } else if (handle.handleSide || handle.kind === "corner")
          ctx.arc(handle.point.x, handle.point.y, 4 / z, 0, Math.PI * 2);
        else
          ctx.rect(
            handle.point.x - 5 / z,
            handle.point.y - 5 / z,
            10 / z,
            10 / z,
          );
        ctx.fill();
      }
      if (
        editor.transformTool &&
        editor.transformTool !== "corner" &&
        editor.transformTool !== "rotate"
      ) {
        drawPivotPoint(ctx, pivot, z, color("accent"));
      }
    }
    const g = editor.gesture;
    if (g?.kind === "marquee") {
      ctx.fillStyle = color("preview");
      ctx.globalAlpha = 0.09;
      ctx.strokeStyle = color("preview");
      ctx.lineWidth = 1 / z;
      ctx.fillRect(
        g.start.x,
        g.start.y,
        g.end.x - g.start.x,
        g.end.y - g.start.y,
      );
      ctx.globalAlpha = 1;
      ctx.strokeRect(
        g.start.x,
        g.start.y,
        g.end.x - g.start.x,
        g.end.y - g.start.y,
      );
    }
    const drawingCursor =
      editor.pointerInside &&
      (editor.tool !== "select" || editor.calibrationPicking) &&
      editor.gesture?.kind !== "pan";
    const target = drawingCursor
      ? editor.cursor
      : editor.gesture &&
          ["move", "scale", "vertex"].includes(editor.gesture.kind)
        ? editor.snapTarget
        : null;
    if ((editor.objects || editor.guideDrag) && editor.snapTarget) {
      ctx.save();
      ctx.strokeStyle = color("preview");
      ctx.lineWidth = 1 / z;
      for (const id of new Set(
        editor.smartGuides.map((guide) => guide.objectId),
      )) {
        const source = editor.document.shapes.find((s) => s.id === id);
        if (!source) continue;
        const primitive = new Path2D();
        shapePath(primitive, source);
        const path = new Path2D();
        const m = shapeMatrix(source);
        path.addPath(primitive, new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]));
        // A faint outline names the snap reference without looking like a selection.
        ctx.save();
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = color("preview");
        ctx.lineWidth = 1 / z;
        ctx.stroke(path);
        ctx.restore();
      }
      ctx.lineWidth = 1 / z;
      ctx.setLineDash([4 / z, 4 / z]);
      for (const guide of editor.smartGuides) {
        ctx.beginPath();
        if (guide.axis === "x") {
          ctx.moveTo(guide.coordinate, guide.bounds.y);
          ctx.lineTo(guide.coordinate, guide.bounds.y + guide.bounds.height);
        } else {
          ctx.moveTo(guide.bounds.x, guide.coordinate);
          ctx.lineTo(guide.bounds.x + guide.bounds.width, guide.coordinate);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
    if (target) {
      const p = target;
      ctx.beginPath();
      if (drawingCursor && editor.tool === "text") {
        // Match the initial 5 mm text line (1.2 line height), centered on placement.
        ctx.moveTo(p.x, p.y - 3);
        ctx.lineTo(p.x, p.y + 3);
      } else {
        ctx.moveTo(p.x - 6 / z, p.y);
        ctx.lineTo(p.x - 2 / z, p.y);
        ctx.moveTo(p.x + 2 / z, p.y);
        ctx.lineTo(p.x + 6 / z, p.y);
        ctx.moveTo(p.x, p.y - 6 / z);
        ctx.lineTo(p.x, p.y - 2 / z);
        ctx.moveTo(p.x, p.y + 2 / z);
        ctx.lineTo(p.x, p.y + 6 / z);
      }
      // A canvas-colored halo keeps the cursor readable over previews in the
      // same color, such as a measurement arrowhead at high zoom.
      ctx.lineCap = "butt";
      ctx.strokeStyle = color("canvas");
      ctx.lineWidth = 3 / z;
      ctx.stroke();
      ctx.strokeStyle = color("preview");
      ctx.lineWidth = 1 / z;
      ctx.stroke();
      if (!(drawingCursor && editor.tool === "text")) {
        ctx.fillStyle = color("canvas");
        ctx.fillRect(p.x - 1.5 / z, p.y - 1.5 / z, 3 / z, 3 / z);
        ctx.fillStyle = color("preview");
        ctx.fillRect(p.x - 0.5 / z, p.y - 0.5 / z, 1 / z, 1 / z);
      }
    }
    ctx.restore();
    if (target && editor.snapTarget && editor.snapKind) {
      const point = editor.screen(target);
      ctx.fillStyle = color("preview");
      ctx.font = "11px system-ui";
      ctx.strokeStyle = color("preview");
      ctx.lineWidth = 1;
      ctx.beginPath();
      const x = point.x + 14,
        y = point.y - 14;
      if (editor.snapKind === "center" || editor.snapKind === "quadrant")
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
      else if (editor.snapKind === "vertex") {
        ctx.moveTo(x, y - 3);
        ctx.lineTo(x + 3, y);
        ctx.lineTo(x, y + 3);
        ctx.lineTo(x - 3, y);
        ctx.closePath();
      } else if (editor.snapKind === "midpoint") {
        ctx.moveTo(x, y - 3);
        ctx.lineTo(x + 3, y + 3);
        ctx.lineTo(x - 3, y + 3);
        ctx.closePath();
      } else {
        ctx.moveTo(x - 3, y);
        ctx.lineTo(x + 3, y);
        ctx.moveTo(x, y - 3);
        ctx.lineTo(x, y + 3);
      }
      ctx.stroke();
      const axes = snappedAxes(target);
      ctx.beginPath();
      if (axes.includes("x")) {
        ctx.moveTo(point.x - 10, point.y);
        ctx.lineTo(point.x + 10, point.y);
      }
      if (axes.includes("y")) {
        ctx.moveTo(point.x, point.y - 10);
        ctx.lineTo(point.x, point.y + 10);
      }
      ctx.stroke();
      const smartLabel = editor.objects
        ? editor.smartGuides
            .map((guide) => {
              const name =
                editor.document.shapes.find((s) => s.id === guide.objectId)
                  ?.name ?? t("snap.object");
              return t("snap.guideLabel", { alignment: snapLabel(guide.alignment), object: name });
            })
            .join(" / ")
        : "";
      const label =
        smartLabel ||
        (axes.length
          ? t("snap.onAxes", { snap: snapLabel(editor.snapKind), axes: axes.map((axis) => t(`snap.axes.${axis}`)).join(" + ") })
          : snapLabel(editor.snapKind));
      ctx.fillText(
        label,
        Math.max(
          4,
          Math.min(point.x + 22, w - ctx.measureText(label).width - 4),
        ),
        Math.max(14, Math.min(point.y - 10, h - 4)),
        Math.max(1, w - 8),
      );
    }
    ctx.font = "11px system-ui";
    ctx.fillStyle = color("muted");
    ctx.fillText(
      spacing !== editor.gridSize
        ? t("editor.gridShownEvery", { size: editor.formatLength(editor.gridSize), shown: editor.formatLength(spacing), unit: editor.unitSymbol })
        : t("editor.grid", { size: editor.formatLength(editor.gridSize), unit: editor.unitSymbol }),
      editor.rulers ? 30 : 14,
      h - 10,
    );
    if (
      g &&
      (g.kind === "rotate" || g.kind === "scale" || g.kind === "corner")
    ) {
      const point = editor.screen(g.end),
        text =
          g.kind === "scale"
            ? `${((g.factor ?? 1) * 100).toFixed(1)}%`
            : editor.gestureReadout;
      drawTransformReadout(ctx, point, text, color("panel"), color("accent"));
    }
    ctx.save();
    ctx.strokeStyle = color("accent");
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 4]);
    for (const g of [
      ...((editor.pendingDocument ?? editor.document).guides ?? []).filter(
        (g) => g.id !== editor.guideDrag?.id,
      ),
      ...(editor.guideDrag ? [editor.guideDrag] : []),
    ]) {
      const p = g.coordinate * z + pan[g.axis];
      ctx.beginPath();
      ctx.moveTo(g.axis === "x" ? p : 0, g.axis === "y" ? p : 0);
      ctx.lineTo(g.axis === "x" ? p : w, g.axis === "y" ? p : h);
      ctx.stroke();
    }
    ctx.restore();
    if (editor.guideDrag) {
      const text = `${editor.formatLength(editor.guideDrag.coordinate)} ${editor.unitSymbol}${editor.guideSnapLabel ? " · " + editor.guideSnapLabel : ""}`;
      const point = editor.screen(editor.cursor);
      const width = ctx.measureText(text).width + 16;
      const left = Math.max(26, Math.min(w - width - 4, point.x + 14));
      const top = Math.max(26, Math.min(h - 28, point.y + 14));
      ctx.fillStyle = color("panel");
      ctx.fillRect(left, top, width, 24);
      ctx.fillStyle = color("accent");
      ctx.fillText(text, left + 8, top + 16);
    }
    if (editor.rulers) {
      ctx.fillStyle = color("panel");
      ctx.fillRect(0, 0, w, 22);
      ctx.fillRect(0, 0, 22, h);
      ctx.fillStyle = color("muted");
      ctx.strokeStyle = color("muted");
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = ((pan.x % rulerStep) + rulerStep) % rulerStep; x < w; x += rulerStep) {
        ctx.moveTo(x, 16);
        ctx.lineTo(x, 22);
        ctx.fillText(editor.formatLength((x - pan.x) / z), x + 3, 12);
      }
      for (let y = ((pan.y % rulerStep) + rulerStep) % rulerStep; y < h; y += rulerStep) {
        ctx.moveTo(16, y);
        ctx.lineTo(22, y);
        ctx.save();
        ctx.translate(11, y - 3);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(editor.formatLength((y - pan.y) / z), 0, 0);
        ctx.restore();
      }
      ctx.stroke();
    }
  }
  function loop() {
    if (dirty) {
      draw();
      dirty = false;
    }
    frame = requestAnimationFrame(loop);
  }
  loop();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    unsubscribe();
  };
}
