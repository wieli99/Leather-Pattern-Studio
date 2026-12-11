import { emptyDocument, parseProject, type Doc, type Shape } from "./project";
import { applyMatrix, localCenter, shapeMatrix } from "./geometry";
import { printTree, printRows, printStitchGroups, resolvedPrintItems, type PrintLayout, type PrintNode } from "./printLayout";
import type { ObjectNode } from "./objectTree";
import { withoutBindings } from "./bindings";

/**
 * An editable scene in physical layout coordinates. No source references escape it:
 * property links stay on the model, while `{name}` text still resolves from its variables.
 */
export function printDocument(document: Doc, layout: PrintLayout): Doc {
  const items = resolvedPrintItems(document, layout);
  const tree = (nodes: PrintNode[]): ObjectNode[] => nodes.map(node => node.kind === "instance"
    ? { kind: "object", id: node.id }
    : { kind: "group", id: node.id, name: node.name, hidden: node.hidden, locked: node.locked, children: tree(node.children) });
  return {
    ...emptyDocument(),
    ...(document.variables?.length ? { variables: document.variables } : {}),
    shapes: items.map(item => withoutBindings({ ...item.shape, name: item.instance.name ?? item.source.name })),
    objectTree: tree(printTree(layout)),
    stitchGroups: items.flatMap(item => printStitchGroups(document, layout, item.source.id)
      .map((group, index) => ({ ...group, id: `${item.instance.id}:stitch:${index}`, shapeId: item.instance.id }))),
  };
}

/**
 * Validate an edited print scene. Frozen: receivers' transferred holes are already flattened onto
 * their copies and must not be migrated into separate stitching guide objects.
 */
export function parsePrintDocument(document: Doc): Doc {
  return parseProject(JSON.stringify(document), { frozen: true });
}

/**
 * JSON with sorted keys and without empty fields: parsing a project may reorder fields, and
 * drops the nulls the document worker writes for unset options, without changing them.
 */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, item) => item && typeof item === "object" && !Array.isArray(item)
    ? Object.fromEntries(Object.keys(item).sort().filter(key => item[key] != null).map(key => [key, item[key]]))
    : item);
}

/** Keep untouched linked placements; materialize edits and additions as local snapshots. */
export function applyPrintDocument(layout: PrintLayout, original: Doc, next: Doc): PrintLayout {
  const groups = new Map(printRows(layout).filter(row => row.node.kind === "group").map(row => [row.node.id, row.node]));
  const tree = (nodes: ObjectNode[]): PrintNode[] => nodes.map(node => node.kind === "object"
    ? { kind: "instance", id: node.id }
    : { x: 0, y: 0, rotation: 0, ...groups.get(node.id), ...node, children: tree(node.children) });
  return {
    ...layout,
    tree: tree(next.objectTree ?? next.shapes.map(shape => ({ kind: "object", id: shape.id }))),
    instances: next.shapes.map((shape: Shape) => {
      const old = layout.instances.find(item => item.id === shape.id);
      const groups = (next.stitchGroups ?? []).filter(group => group.shapeId === shape.id);
      if (old && canonical(original.shapes.find(item => item.id === shape.id)) === canonical(shape)
        && canonical((original.stitchGroups ?? []).filter(group => group.shapeId === shape.id)) === canonical(groups)) return old;
      const matrix = shapeMatrix(shape);
      const position = applyMatrix(matrix, localCenter(shape));
      return {
        id: shape.id, sourceId: shape.id, x: position.x, y: position.y,
        rotation: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI,
        name: shape.name, hidden: shape.hidden, locked: shape.locked,
        snapshot: { shape: structuredClone(shape), stitchGroups: structuredClone(groups) },
      };
    }),
  };
}
