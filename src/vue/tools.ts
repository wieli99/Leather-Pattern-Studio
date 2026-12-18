import type { Mode } from "../editor/construction";
import { t } from "../i18n";
type RailTool = "select" | "polyline" | "rectangle" | "circle" | "polygon" | "text" | "measurement" | "arrow";
export const tools: { id: RailTool; key: string }[] = [
  { id: "select", key: "V" },
  { id: "polyline", key: "P" },
  { id: "rectangle", key: "R" },
  { id: "circle", key: "C" },
  { id: "polygon", key: "H" },
  { id: "text", key: "T" },
  { id: "measurement", key: "D" },
  { id: "arrow", key: "A" },
] satisfies { id: Mode; key: string }[];
/** The rail button's name, such as "Shapes" for the polygon group. */
export const railToolLabel = (id: RailTool) => t(`tools.${id}`);

export const groupKeys: Record<
  string,
  "select" | "rectangle" | "circle" | "polyline" | "polygon" | "measurement" | "drawing"
> = { v: "select", r: "rectangle", c: "circle", p: "polyline", h: "polygon", d: "measurement", a: "drawing" };
/** Transform tools and their keys; their names are the tool catalog names. */
export const transformShortcuts = [
  ["rotate", "E"],
  ["move", "G"],
  ["scale", "S"],
  ["mirror", "M"],
  ["corner", "B"],
] as const;
