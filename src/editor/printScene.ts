import { t } from "../i18n";
import { displayTemplate } from "../model/variables";
import { textFamily, measureText } from "../model/text";
import { flattenContours } from "../model/flattenOutline";
import { holeOutline } from "../model/stitchLayers";
import { shapePath, traceRoundRect } from "./renderer";
import { bounds, shapeMatrix } from "../model/geometry";
import { isClosedShape } from "../model/closedShape";
import { measurementSegments, measurementGeometry } from "../model/measurement";
import { indicatorGeometry, isIndicator } from "../model/indicators";
import { outlineDash } from "../model/outlineStyle";
import { stitchGeometry } from "../model/stitchGeometry";
import {
  printableSize,
  printStitchGroups,
  resolvedPrintItems,
  printArtworkBounds,
  printItemIntersects,
  type PrintLayout,
  type PrintPage,
} from "../model/printLayout";
import type { Doc, Point, Shape } from "../model/project";

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c]!,
  );
const n = (v: number) => Number(v.toFixed(8));
const xy = (p: Point) => `${n(p.x)} ${n(p.y)}`;
/** Canvas path recorder: share the editor's primitive/fillet/curve construction. */
export function svgShapePath(shape: Shape): string {
  const commands: string[] = [];
  let current: Point | undefined;
  const sink = {
    moveTo(x: number, y: number) {
      commands.push(`M${n(x)} ${n(y)}`);
      current = { x, y };
    },
    lineTo(x: number, y: number) {
      commands.push(`L${n(x)} ${n(y)}`);
      current = { x, y };
    },
    bezierCurveTo(
      a: number,
      b: number,
      c: number,
      d: number,
      x: number,
      y: number,
    ) {
      commands.push(`C${n(a)} ${n(b)} ${n(c)} ${n(d)} ${n(x)} ${n(y)}`);
      current = { x, y };
    },
    closePath() {
      commands.push("Z");
    },
    ellipse(
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      rotation: number,
      start: number,
      end: number,
      anticlockwise = false,
    ) {
      let span = end - start;
      if (Math.abs(span) >= Math.PI * 2)
        span = (anticlockwise ? -1 : 1) * Math.PI * 2;
      else if (anticlockwise && span > 0) span -= Math.PI * 2;
      else if (!anticlockwise && span < 0) span += Math.PI * 2;
      const at = (t: number) => ({
        x:
          cx +
          rx * Math.cos(t) * Math.cos(rotation) -
          ry * Math.sin(t) * Math.sin(rotation),
        y:
          cy +
          rx * Math.cos(t) * Math.sin(rotation) +
          ry * Math.sin(t) * Math.cos(rotation),
      });
      const p = at(start);
      if (!current) this.moveTo(p.x, p.y);
      else if (Math.hypot(current.x - p.x, current.y - p.y) > 1e-8)
        this.lineTo(p.x, p.y);
      const count = Math.max(1, Math.ceil(Math.abs(span) / Math.PI));
      for (let i = 1; i <= count; i++) {
        const p = at(start + (span * i) / count);
        commands.push(
          `A${n(rx)} ${n(ry)} ${n((rotation * 180) / Math.PI)} 0 ${span >= 0 ? 1 : 0} ${xy(p)}`,
        );
        current = p;
      }
    },
    arc(
      x: number,
      y: number,
      radius: number,
      start: number,
      end: number,
      anticlockwise = false,
    ) {
      this.ellipse(x, y, radius, radius, 0, start, end, anticlockwise);
    },
    roundRect(x: number, y: number, w: number, h: number, r: number) {
      traceRoundRect(this, x, y, w, h, r);
    },
  };
  shapePath(sink as unknown as Path2D, shape);
  return commands.join(" ");
}
function label(
  text: string,
  point: Point,
  angle: number,
  size: number,
  centre = true,
  shape?: Shape,
) {
  const font = shape
    ? `font-family="${textFamily(shape)}" font-weight="${shape.bold ? "bold" : "normal"}" font-style="${shape.italic ? "italic" : "normal"}" text-decoration="${[shape.underline ? "underline" : "", shape.strikethrough ? "line-through" : ""].join(" ")}"`
    : 'font-family="PrintSans"';
  return `<text transform="translate(${xy(point)}) rotate(${n((angle * 180) / Math.PI)})" ${font} font-size="${n(size)}" ${centre ? 'text-anchor="middle"' : ""} y="${n(size * 0.35)}">${escape(text)}</text>`;
}
function lines(segments: [Point, Point][]) {
  return segments.map(([a, b]) => `M${xy(a)} L${xy(b)}`).join(" ");
}
export function printShapeSvg(
  doc: Doc,
  shape: Shape,
  sourceId: string,
  layout: PrintLayout,
): string {
  if (shape.kind === "measurement" && shape.measurementSections)
    return measurementSegments(shape)
      .map(part => printShapeSvg(doc, part, sourceId, layout)).join("");
  const m = shapeMatrix(shape),
    matrix = `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(n).join(" ")})`;
  const color = shape.strokeColor ?? "#111111",
    opacity = shape.strokeOpacity ?? 1;
  const style = `stroke="${color}" stroke-opacity="${opacity}" stroke-width="${shape.strokeWidth ?? 0.35}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  let result = "";
  if (isIndicator(shape.kind)) {
    const g = indicatorGeometry(shape, layout.units);
    result = `<path d="${lines(g.lines)}" ${style}/><g fill="${color}" fill-opacity="${opacity}">${g.labels.map((l) => label(l.text, l.point, l.angle, l.fontSize)).join("")}</g>`;
  } else if (shape.kind === "measurement") {
    const g = measurementGeometry(shape, layout.units);
    result = `<path d="${lines(g.lines)}" ${style}/><g fill="${color}" fill-opacity="${opacity}">${g.arrowheads.map((p) => `<path d="M${p.map(xy).join(" L")}Z"/>`).join("")}${label(g.label, g.middle, g.angle, g.fontSize)}</g>`;
  } else if (shape.kind === "text") {
    const size = shape.fontSize ?? 5;
    const shown = displayTemplate(shape.text ?? "", doc.variables);
    result = `<g transform="${matrix}" fill="${color}" fill-opacity="${opacity}">${(
      shown
    )
      .split("\n")
      .map((line, i) =>
        label(
          line,
          {
            x: shape.points[0].x + (shape.textAlign === "right" || shape.textAlign === "center" ? (shape.textAlign === "right" ? 1 : .5) * (measureText(shown, size, shape).width - measureText(line, size, shape).width) : 0),
            y: shape.points[0].y + size * 0.65 + i * size * (shape.lineSpacing ?? 1.2),
          },
          0,
          size,
          false,
          shape,
        ),
      )
      .join("")}</g>`;
  } else if (shape.kind === "image") {
    const [a, b] = shape.points;
    result = `<image transform="${matrix}" x="${n(Math.min(a.x, b.x))}" y="${n(Math.min(a.y, b.y))}" width="${n(Math.abs(b.x - a.x))}" height="${n(Math.abs(b.y - a.y))}" opacity="${shape.fillOpacity ?? 1}" preserveAspectRatio="none" href="${escape(shape.image ?? "")}"/>`;
  } else {
    const path = svgShapePath(shape),
      id = `clip-${shape.id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    let fill = "";
    if (isClosedShape(shape) && !shape.stitchOnly) {
      fill = `<path d="${path}" fill-rule="${shape.kind === "compound" ? "evenodd" : "nonzero"}" fill="${shape.fillColor ?? "#111111"}" fill-opacity="${shape.fillOpacity ?? 0.05}"/>`;
      if (["skiving", "glueing", "cutout"].includes(shape.fillMode ?? "")) {
        const box = bounds([{ ...shape, rotation: 0, transform: undefined }]);
        if (box.width + box.height > 200000)
          throw Error(t("printExport.errors.patternSize"));
        const hatch: string[] = [];
        if (shape.fillMode === "glueing") {
          for (let y = box.y + 2; y <= box.y + box.height - 2; y += 4) {
            hatch.push(`M${n(box.x)} ${n(y)}`);
            for (let x = box.x; x < box.x + box.width; x += 3) {
              const amp = Math.round((x - box.x) / 3) % 2 ? -1.33 : 1.33;
              hatch.push(
                `C${n(x + 1)} ${n(y + amp)} ${n(x + 2)} ${n(y + amp)} ${n(x + 3)} ${n(y)}`,
              );
            }
          }
        } else {
          for (
            let offset = -box.height;
            offset <= box.width;
            offset += 4 * Math.SQRT2
          ) {
            hatch.push(
              `M${n(box.x + offset)} ${n(box.y + box.height)} L${n(box.x + offset + box.height)} ${n(box.y)}`,
            );
            if (shape.fillMode === "cutout")
              hatch.push(
                `M${n(box.x + offset)} ${n(box.y)} L${n(box.x + offset + box.height)} ${n(box.y + box.height)}`,
              );
          }
        }
        fill += `<defs><clipPath id="${id}"><path d="${path}" clip-rule="${shape.kind === "compound" ? "evenodd" : "nonzero"}"/></clipPath></defs><path clip-path="url(#${id})" d="${hatch.join(" ")}" ${style}/>`;
      }
    }
    const dash = outlineDash(shape),
      outline = dash.length ? `${style} stroke-dasharray="${dash.map(n).join(" ")}"` : style;
    result = `<g transform="${matrix}">${fill}${shape.stitchOnly ? "" : `<path d="${path}" ${outline}/>`}</g>`;
  }
  for (const group of printStitchGroups(doc, layout, sourceId))
    result += stitchGeometry(shape, group).holes.map((hole, index) => {
      const hit = holeOutline(group, index, hole);
      return hit.kind === "circle"
        ? `<circle cx="${n(hit.center.x)}" cy="${n(hit.center.y)}" r="${n(hit.radius)}" fill="#111111"/>`
        : `<path d="M${hit.points.map(xy).join(" L")}Z" fill="#111111"/>`;
    }).join("");
  return result;
}
export function orderedPrintPages(layout: PrintLayout) {
  return [...layout.pages].sort((a, b) => a.row - b.row || a.column - b.column);
}
const assemblyTolerance = 1e-7;
function polygonInterior(points: Point[], p: Point) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[j],
      b = points[i];
    const vx = b.x - a.x,
      vy = b.y - a.y;
    const t = Math.max(
      0,
      Math.min(
        1,
        ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy || 1),
      ),
    );
    if (Math.hypot(p.x - a.x - t * vx, p.y - a.y - t * vy) <= assemblyTolerance)
      return false;
    if (
      (a.y > p.y) !== (b.y > p.y) &&
      p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x
    )
      inside = !inside;
  }
  return inside;
}
/** Inclusive segment/rectangle intersection, including a notch wholly inside the box. */
function segmentTouchesRectangle(
  a: Point,
  b: Point,
  left: number,
  top: number,
  right: number,
  bottom: number,
) {
  let enter = 0,
    leave = 1;
  for (const [start, delta, low, high] of [
    [a.x, b.x - a.x, left, right],
    [a.y, b.y - a.y, top, bottom],
  ]) {
    if (Math.abs(delta) <= assemblyTolerance) {
      if (start < low - assemblyTolerance || start > high + assemblyTolerance)
        return false;
    } else {
      const t1 = (low - assemblyTolerance - start) / delta,
        t2 = (high + assemblyTolerance - start) / delta;
      enter = Math.max(enter, Math.min(t1, t2));
      leave = Math.min(leave, Math.max(t1, t2));
      if (enter > leave) return false;
    }
  }
  return true;
}
type PrintItem = ReturnType<typeof resolvedPrintItems>[number];
/** Visible items whose world geometry is computed at most once, however many pages ask for it. */
export function assemblyItems(
  doc: Doc,
  layout: PrintLayout,
  resolved: PrintItem[] = resolvedPrintItems(doc, layout),
) {
  return resolved
    .filter((i) => !i.hidden)
    .map((item) => {
      let box: ReturnType<typeof printArtworkBounds> | undefined,
        contours: Point[][] | undefined;
      return {
        ...item,
        bounds: () => (box ??= printArtworkBounds(doc, layout, item)),
        contours: () =>
          (contours ??= flattenContours(item.shape, 0.01).map((c) => c.points)),
      };
    });
}
/** Paper-space joining marks, shared by exported SVG and the interactive canvas. */
export type AssemblyMark =
  | { kind: "trim"; path: string }
  | { kind: "registration"; id: string; clip: string; path: string }
  | { kind: "label"; text: string; centre: Point };
export function assemblyMarks(
  doc: Doc,
  layout: PrintLayout,
  page: PrintPage,
  items: ReturnType<typeof assemblyItems>,
): AssemblyMark[] {
  const size = printableSize(layout),
    x = page.column * size.width,
    y = page.row * size.height;
  const marks: AssemblyMark[] = [];
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    if (
      !layout.pages.some(
        (p) => p.column === page.column + dx && p.row === page.row + dy,
      )
    )
      continue;
    const edge = dx
      ? x + (dx > 0 ? size.width : 0)
      : y + (dy > 0 ? size.height : 0);
    const crossing = items.some((i) => {
      const b = i.bounds();
      const straddles = dx
        ? b.x < edge - 1e-7 &&
            b.x + b.width > edge + 1e-7 &&
            b.y < y + size.height &&
            b.y + b.height > y
        : b.y < edge - 1e-7 &&
            b.y + b.height > edge + 1e-7 &&
            b.x < x + size.width &&
            b.x + b.width > x;
      if (!straddles) return false;
      const region = dx
        ? { x: edge - 1e-6, y, width: 2e-6, height: size.height }
        : { x, y: edge - 1e-6, width: size.width, height: 2e-6 };
      return printItemIntersects(doc, layout, i, region);
    });
    if (!crossing) continue;
    const neighbour = { column: page.column + dx, row: page.row + dy };
    const pages = orderedPrintPages(layout);
    const pageNumber = (p: PrintPage) =>
      pages.findIndex((q) => q.column === p.column && q.row === p.row) + 1;
    const pair = [pageNumber(page), pageNumber(neighbour)]
      .sort((a, b) => a - b)
      .join("–");
    const length = dx ? size.height : size.width;
    const origin = {
      x: layout.margin + (dx > 0 ? size.width : 0),
      y: layout.margin + (dy > 0 ? size.height : 0),
    };
    const at = (along: number, outward: number): Point => ({
      x: origin.x + (dx ? dx * outward : along),
      y: origin.y + (dy ? dy * outward : along),
    });
    marks.push({ kind: "trim", path: lines([[at(0, 0), at(length, 0)]]) });
    let connector = 0;
    for (const item of items) {
      if (!isClosedShape(item.shape) || item.shape.stitchOnly) continue;
      // Pieces that do not reach this join cannot produce a mark on it.
      const b = item.bounds();
      if (dx ? b.x > edge || b.x + b.width < edge : b.y > edge || b.y + b.height < edge)
        continue;
      const contours = item.contours();
      const interior = (p: Point) => contours.filter(points => polygonInterior(points,p)).length % 2 === 1;
      const hits: number[] = [];
      for (const points of contours) for (let i = 0; i < points.length; i++) {
        const a = points[i],
          b = points[(i + 1) % points.length];
        const av = dx ? a.x : a.y,
          bv = dx ? b.x : b.y;
        if ((av <= edge && bv > edge) || (bv <= edge && av > edge)) {
          const t = (edge - av) / (bv - av);
          hits.push(dx ? a.y + t * (b.y - a.y) - y : a.x + t * (b.x - a.x) - x);
        }
      }
      hits.sort((a, b) => a - b);
      for (let i = 0; i + 1 < hits.length; i += 2) {
        const start = Math.max(0, hits[i]),
          end = Math.min(length, hits[i + 1]);
        const radius = Math.min(2, (end - start) / 4);
        if (radius < 0.5) continue;
        const along = (start + end) / 2;
        const worldCentre = dx
          ? { x: edge, y: y + along }
          : { x: x + along, y: edge };
        const offset = assemblyTolerance * 10;
        if (
          ![-1, 1].every((sign) =>
            interior({
              x: worldCentre.x + (dx ? sign * offset : 0),
              y: worldCentre.y + (dy ? sign * offset : 0),
            }),
          )
        )
          continue;
        // Both pages derive the same diamond; the paper clip retains one half.
        const polygon = [
          at(along - radius, 0),
          at(along, -radius),
          at(along + radius, 0),
        ];
        const id = `assembly-${dx}-${dy}-${connector}`;
        const localOutlines = contours.map(points => points.map((p) => ({
          x: p.x - x + layout.margin,
          y: p.y - y + layout.margin,
        })));
        marks.push({
          kind: "registration",
          id,
          clip: localOutlines.map(points => `M${points.map(xy).join(" L")}Z`).join(" "),
          path: `M${polygon.map(xy).join(" L")}Z`,
        });
        const key = `${pair} ${++connector}`;
        const width = key.length * 1.2;
        // Leave 1 mm between the diamond tip and the nearest label edge.
        // Vertical joins need half the text width; horizontal joins need half its height.
        const centre = at(along, -(radius + 1 + (dx ? width / 2 : 1.5)));
        // Only label generous interior spans; check the complete label rectangle.
        const corners = [-1, 1].flatMap((u) =>
          [-1, 1].map((v) => ({
            x: centre.x + (u * width) / 2,
            y: centre.y + v * 1.5,
          })),
        );
        const worldCorners = corners.map((p) => ({
          x: p.x - layout.margin + x,
          y: p.y - layout.margin + y,
        }));
        const left = worldCorners[0].x,
          top = worldCorners[0].y;
        const right = worldCorners[3].x,
          bottom = worldCorners[3].y;
        const boundaryTouchesLabel = contours.some(points => points.some((p, i) =>
          segmentTouchesRectangle(
            p,
            points[(i + 1) % points.length],
            left,
            top,
            right,
            bottom,
          ),
        ));
        if (
          !boundaryTouchesLabel &&
          corners.every(
            (p) =>
              p.x >= layout.margin &&
              p.x <= layout.width - layout.margin &&
              p.y >= layout.margin &&
              p.y <= layout.height - layout.margin &&
              interior({
                x: p.x - layout.margin + x,
                y: p.y - layout.margin + y,
              }),
          )
        )
          marks.push({ kind: "label", text: key, centre });
      }
    }
  }
  return marks;
}
function assemblyMarkSvg(mark: AssemblyMark) {
  if (mark.kind === "trim")
    return `<path data-assembly="trim" d="${mark.path}" stroke="#555" stroke-width=".15" stroke-dasharray="2 2" fill="none"/>`;
  if (mark.kind === "registration")
    return `<defs><clipPath id="${mark.id}"><path clip-rule="evenodd" d="${mark.clip}"/></clipPath></defs><path data-assembly="registration" clip-path="url(#${mark.id})" d="${mark.path}" stroke="#111" stroke-width=".2" fill="none"/>`;
  return `<g data-assembly="label" fill="#111">${label(mark.text, mark.centre, 0, 2)}</g>`;
}
/**
 * Paint joining marks directly, with the origin at the paper corner. Marks move with
 * the artwork, so the workspace must not decode a new SVG image for each drag frame.
 */
export function drawAssemblyMarks(
  ctx: CanvasRenderingContext2D,
  layout: PrintLayout,
  marks: AssemblyMark[],
) {
  if (!marks.length) return;
  const size = printableSize(layout);
  ctx.save();
  ctx.beginPath();
  ctx.rect(layout.margin, layout.margin, size.width, size.height);
  ctx.clip();
  for (const mark of marks) {
    ctx.save();
    if (mark.kind === "trim") {
      ctx.strokeStyle = "#555";
      ctx.lineWidth = 0.15;
      ctx.setLineDash([2, 2]);
      ctx.stroke(new Path2D(mark.path));
    } else if (mark.kind === "registration") {
      ctx.clip(new Path2D(mark.clip), "evenodd");
      ctx.strokeStyle = "#111";
      ctx.lineWidth = 0.2;
      ctx.stroke(new Path2D(mark.path));
    } else {
      // PatternSans Regular is the same font as the exported PrintSans. Browsers
      // round tiny font sizes, so draw the 2 mm label at 20 px and scale it down.
      ctx.translate(mark.centre.x, mark.centre.y + 0.7);
      ctx.scale(0.1, 0.1);
      ctx.fillStyle = "#111";
      ctx.font = "20px PatternSans";
      ctx.textAlign = "center";
      ctx.fillText(mark.text, 0, 0);
    }
    ctx.restore();
  }
  ctx.restore();
}
export function pageSvg(doc: Doc, layout: PrintLayout, page: PrintPage): string {
  const size = printableSize(layout),
    x = page.column * size.width,
    y = page.row * size.height;
  const items = assemblyItems(doc, layout);
  const artwork = items
    .map((i) => printShapeSvg(doc, i.shape, i.source.id, layout))
    .join("");
  const marks = assemblyMarks(doc, layout, page, items).map(assemblyMarkSvg).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${layout.width}mm" height="${layout.height}mm" viewBox="0 0 ${layout.width} ${layout.height}"><rect width="${layout.width}" height="${layout.height}" fill="white"/><defs><clipPath id="paper-clip"><rect x="${layout.margin}" y="${layout.margin}" width="${size.width}" height="${size.height}"/></clipPath></defs><g clip-path="url(#paper-clip)"><g transform="translate(${n(layout.margin - x)} ${n(layout.margin - y)})">${artwork}</g></g><g clip-path="url(#paper-clip)">${marks}</g></svg>`;
}
