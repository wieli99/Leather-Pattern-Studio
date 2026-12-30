<script setup lang="ts">
import { editableNumber, formulaReferences, onceReferences } from "../model/expression";
import { edgeProperty } from "../model/propertySetters";
import { numericReaders } from "./numericWheel";
import { bindingFor } from "../model/bindings";
import type { UnitMode } from "../model/units";
import { editableLength } from "../model/units";
import { parseFieldValue, unlinkableError } from "../model/variables";
import { segmentLabelPoint } from "../editor/constructionLabels";
import { computed, nextTick, ref } from "vue";
import { editor as defaultEditor } from "../editor/instance";
import type { Controller } from "../editor/controller";
import { useEditorSelector } from "./useEditorSelector";
import { edgeMeasurements } from "../model/edgeMeasurements";
import { editEdge } from "../model/editEdge";
import { segmentKey } from "../model/trim";
import { bounds, transformShape } from "../model/geometry";
import { t, messageText, errorText } from "../i18n";
const props = defineProps<{ controller?: Controller }>();
const editor = props.controller ?? defaultEditor;
const revision = useEditorSelector(editor, editor.snapshot);
const active = ref<string>();
const root = ref<HTMLElement>();
const draft = ref("");
const error = ref("");
const pinned = ref({ x: 0, y: 0 });
const pinnedAngle = ref(0);
const items = computed(() => {
  revision.value;
  if (editor.measurementFields.length) {
    const shape = editor.constructionPreview;
    const edges = shape ? edgeMeasurements(shape) : [];
    return editor.measurementFields.map((key, i) => {
      const edge = edges[i];
      const a = editor.pending.at(-1)!;
      const end = editor.constrainMeasurement(editor.cursor);
      const segmentFields = editor.measurementFields.includes("Angle");
      let p = edge?.point ?? { x: (a.x + end.x) / 2, y: (a.y + end.y) / 2 };
      if (editor.mode === "rectangle-center") {
        p =
          key === "Width"
            ? { x: a.x, y: Math.min(end.y, 2 * a.y - end.y) }
            : { x: Math.max(end.x, 2 * a.x - end.x), y: a.y };
      }
      const point = segmentFields
        ? segmentLabelPoint(
            editor.screen(a),
            editor.screen(end),
            key === "Angle",
          )
        : editor.screen(p);
      // Keep the two full-size labels apart even before the rectangle has size.
      if (editor.mode === "rectangle-center" && key === "Width") {
        point.x -= 80;
      }
      return {
        id: key,
        key,
        value: editor.measurementLocks[key] ?? editor.measurementValue(key),
        point,
        angle: segmentFields
          ? 0
          : editor.mode === "rectangle-center"
            ? key === "Width"
              ? 0
              : Math.PI / 2
            : (edge?.angle ?? 0),
        shape: undefined,
        index: i,
      };
    });
  }
  if (editor.transformTool === "corner") return [];
  if (!editor.measurementsVisible && !active.value) return [];
  if (editor.segmentMode && !editor.transformTool) return segmentItems();
  return (editor.preview ?? editor.document).shapes
    .filter((s) => editor.selected.includes(s.id))
    .flatMap((shape) =>
      edgeMeasurements(shape).map((edge, index) => ({
        id: `${shape.id}:${index}`,
        key: "",
        value: edge.length,
        point: editor.screen(edge.point),
        angle: edge.angle,
        shape,
        index,
      })),
    );
});
// Segment lengths; a segment covering a whole edge edits that edge like object selection does.
function segmentItems() {
  return editor.segmentSelection.flatMap((segment) => {
    const points = segment.points;
    const steps = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
    const length = steps.reduce((sum, step) => sum + step, 0);
    if (!(length > 1e-9)) return [];
    let walked = 0, i = 0;
    while (i < steps.length - 1 && walked + steps[i] < length / 2) walked += steps[i++];
    const t = steps[i] ? (length / 2 - walked) / steps[i] : 0;
    const a = points[i], b = points[i + 1];
    const middle = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    const shape = editor.document.shapes.find((s) => s.id === segment.shapeId);
    const index = shape
      ? edgeMeasurements(shape).findIndex((edge) =>
          Math.abs(edge.length - length) < 1e-6 &&
          Math.hypot(edge.point.x - middle.x, edge.point.y - middle.y) < 1e-6)
      : -1;
    return [{
      id: segmentKey(segment),
      key: "",
      value: length,
      point: editor.screen(middle),
      angle: Math.atan2(b.y - a.y, b.x - a.x),
      shape: index >= 0 ? shape : undefined,
      index,
    }];
  });
}
async function focus(item: (typeof items.value)[number], event: FocusEvent) {
  const field = event.target as HTMLInputElement;
  active.value = item.id;
  pinned.value = item.point;
  pinnedAngle.value = item.angle;
  // A linked side opens with its formula, so it can be seen and edited.
  const linked = edgeLink(item)?.binding;
  draft.value = linked ? linked.expression
    : ["Angle", "Sweep"].includes(item.key) ? editableNumber(item.value) : editableLength(item.value, editor.units);
  // Wheel handlers read immediately after focus, before Vue renders the draft.
  field.value = draft.value;
  error.value = "";
  // Select after Vue replaces the display value with the editable draft.
  await nextTick();
  if (document.activeElement !== field) return;
  const canvas = field.closest(".viewport")?.querySelector("canvas");
  const label = field.closest("label");
  if (canvas && label) {
    const view = canvas.getBoundingClientRect();
    const box = label.getBoundingClientRect();
    const displacement = (start: number, end: number, low: number, high: number) =>
      end - start > high - low ? (low + high - start - end) / 2
        : start < low ? low - start : end > high ? high - end : 0;
    const insetX = Math.min(120, view.width / 4);
    const insetY = Math.min(120, view.height / 4);
    const dx = displacement(box.left, box.right, view.left + insetX, view.right - insetX);
    const dy = displacement(box.top, box.bottom, view.top + insetY, view.bottom - insetY);
    if (dx || dy) {
      editor.pan = { x: editor.pan.x + dx, y: editor.pan.y + dy };
      pinned.value = { x: pinned.value.x + dx, y: pinned.value.y + dy };
      editor.notify();
      await nextTick();
    }
  }
  // Set the selection without select() asking Firefox to scroll the field.
  if (document.activeElement === field) field.setSelectionRange(0, field.value.length);
}
/** A rectangle side stands for its width or height, so it shows and edits that link. */
const edgeLink = (item: (typeof items.value)[number]) => {
  const property = !item.key && item.shape ? edgeProperty(item.shape, item.index) : null;
  return property ? { property, binding: bindingFor(item.shape, property) } : null;
};
/** Only fields that link to an object accept `{name}`; others take `{=name}`. */
const linkable = (item: (typeof items.value)[number]) =>
  item.key ? editor.constructionFieldLinkable(item.key) : !!edgeLink(item) && editor.linksEnabled;
/** A linked formula keeps the unit it was typed in; plain numbers use the display unit. */
function unitsFor(item: (typeof items.value)[number], text: string): UnitMode {
  const binding = edgeLink(item)?.binding;
  if (!binding || !formulaReferences(text).length) return editor.units;
  return binding.unit === "mm" ? "mm" : editor.units === "mm" ? "in-decimal" : editor.units;
}
const valueOf = (item: (typeof items.value)[number], text: string) =>
  parseFieldValue(text, ["Angle", "Sweep"].includes(item.key) ? "number" : unitsFor(item, text), editor.variableScope.values) ?? NaN;
function linkError(item: (typeof items.value)[number]) {
  const error = linkable(item) ? null : unlinkableError(draft.value);
  return error && messageText(error);
}
function input(item: (typeof items.value)[number], event: Event) {
  draft.value = (event.target as HTMLInputElement).value;
  const refused = linkError(item);
  error.value = refused ?? "";
  if (item.key) {
    if (!draft.value.trim()) {
      delete editor.measurementLocks[item.key];
      delete editor.measurementFormulas[item.key];
      if (item.key === "Width") delete editor.measurementLocks._x;
      if (item.key === "Height") delete editor.measurementLocks._y;
    } else {
      if (
        ["Width", "Height"].includes(item.key) &&
        editor.measurementFields.length === 2
      ) {
        const axis = item.key === "Width" ? "x" : "y";
        const signKey = axis === "x" ? "_x" : "_y";
        editor.measurementLocks[signKey] ??=
          Math.sign(editor.cursor[axis] - editor.pending.at(-1)![axis]) || 1;
      }
      if (linkable(item) && formulaReferences(draft.value).length) editor.measurementFormulas[item.key] = draft.value.trim();
      else delete editor.measurementFormulas[item.key];
      editor.measurementLocks[item.key] = refused ? NaN : (parseFieldValue(draft.value, ["Angle", "Sweep"].includes(item.key) ? "number" : editor.units, editor.variableScope.values) ?? NaN);
    }
    editor.notify();
  }
}
async function confirm(item: (typeof items.value)[number]) {
  const refused = linkError(item);
  if (refused) {
    error.value = refused;
    return;
  }
  const value = valueOf(item, draft.value);
  const signedHeight = item.key === "Height" &&
    ["rectangle-three", "ellipse-center"].includes(editor.mode) &&
    editor.pending.length === 2;
  const signed = ["Angle", "Sweep", "Offset"].includes(item.key);
  if (
    !draft.value.trim() ||
    !Number.isFinite(value) ||
    (signedHeight ? value === 0 : !signed && value <= 0)
  ) {
    error.value = signedHeight
      ? t("construction.nonzero")
      : signed
        ? t("construction.finite")
        : t("construction.positive");
    return;
  }
  const link = edgeLink(item);
  const text = draft.value.trim();
  const usesVariables = formulaReferences(text).length > 0 || onceReferences(text).length > 0;
  if (item.key) editor.confirmMeasurement();
  else if (item.shape && link && (link.binding || usesVariables)) {
    // A linked side, or one being linked, edits like the Properties field: {name} links,
    // a plain number unlinks. Unlinked sides keep scaling with plain numbers below.
    const applied = await editor.editProperty(item.shape.id, link.property, value, usesVariables ? text : null, unitsFor(item, text));
    if (!applied) {
      error.value = t("construction.locked");
      return;
    }
  } else if (item.shape) {
    const shape = item.shape;
    const box = bounds([shape]);
    const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    const factor = value / item.value;
    let next;
    try {
      next = editEdge(shape, item.index, value);
    } catch (cause) {
      error.value = errorText(cause);
      return;
    }
    next ??= transformShape(shape, {
      a: factor,
      b: 0,
      c: 0,
      d: factor,
      e: center.x * (1 - factor),
      f: center.y * (1 - factor),
    });
    await editor.commit({
      ...editor.document,
      shapes: editor.document.shapes.map((s) => (s.id === shape.id ? next : s)),
    });
  }
  cancel();
}
/** What a field shows: the draft while editing, a linked side's formula, or the length. */
function shown(item: (typeof items.value)[number]) {
  if (active.value === item.id) return draft.value;
  const linked = edgeLink(item)?.binding;
  if (linked) return linked.expression;
  return ["Angle", "Sweep"].includes(item.key) ? String(Number(item.value.toFixed(2))) : editor.formatLength(item.value);
}
/** "= result" under a linked side, as in the Variables popover; live while editing. */
function result(item: (typeof items.value)[number]) {
  if (!edgeLink(item)) return "";
  const text = active.value === item.id ? draft.value : edgeLink(item)?.binding?.expression ?? "";
  if (!formulaReferences(text).length && !onceReferences(text).length) return "";
  const value = active.value === item.id ? valueOf(item, text) : item.value;
  return Number.isFinite(value) ? `= ${editor.formatLength(value)} ${editor.unitSymbol}` : "";
}
/** Arrow keys and Alt+wheel step the evaluated value of a formula, as in other fields. */
function register(item: (typeof items.value)[number], el: unknown) {
  if (el instanceof HTMLInputElement) numericReaders.set(el, (text) => {
    const value = valueOf(item, text);
    return Number.isFinite(value) ? value : null;
  });
}
/** Leaving an edge field ends its edit, so it does not stay shown after Ctrl is released. */
function blur(item: (typeof items.value)[number], event: FocusEvent) {
  if (item.key || root.value?.contains(event.relatedTarget as Node | null)) return;
  if (active.value === item.id) {
    active.value = undefined;
    error.value = "";
  }
}
function cancel() {
  active.value = undefined;
  error.value = "";
  // Return focus to the canvas this overlay edits; print views also contain hidden canvases.
  const canvas = Array.from(
    root.value?.parentElement?.querySelectorAll<HTMLCanvasElement>("canvas[tabindex]") ?? [],
  ).find((el) => el.getClientRects().length) ??
    document.querySelector<HTMLCanvasElement>("canvas");
  canvas?.focus({ preventScroll: true });
}
function cycleField(event: KeyboardEvent) {
  if (
    event.isComposing || event.ctrlKey ||
    event.metaKey || event.altKey
  ) return;
  const input = event.target as HTMLInputElement;
  const fields = Array.from(
    input.closest(".construction-measurements")!
      .querySelectorAll<HTMLInputElement>("input"),
  );
  const index = fields.indexOf(input);
  if (index < 0 || !fields.length) return;
  event.preventDefault();
  const next =
    fields[(index + (event.shiftKey ? -1 : 1) + fields.length) % fields.length];
  next.focus({ preventScroll: true });
  if (next === input) next.setSelectionRange(0, next.value.length);
}
function style(item: (typeof items.value)[number]) {
  const p = active.value === item.id ? pinned.value : item.point;
  let angle = active.value === item.id ? pinnedAngle.value : item.angle;
  if (angle > Math.PI / 2) angle -= Math.PI;
  if (angle < -Math.PI / 2) angle += Math.PI;
  const cursor = editor.screen(editor.cursor);
  // Keep short construction segments clickable; Tab can still focus these fields.
  const nearPointer =
    !!item.key && Math.hypot(cursor.x - p.x, cursor.y - p.y) < 120;
  return {
    left: `${p.x}px`,
    top: `${p.y}px`,
    pointerEvents: nearPointer ? ("none" as const) : ("auto" as const),
    transform: `translate(-50%, -50%) rotate(${angle}rad) translateY(calc(-50% - 8px))`,
  };
}
</script>
<style scoped>
.edge-result {
  position: absolute;
  top: 100%;
  left: 4px;
  padding: 0 4px;
  background: var(--canvas, #20252c);
  color: var(--muted);
  font-size: 10px;
  white-space: nowrap;
}
.linked-edge { font-family: monospace; }
</style>
<template>
  <div ref="root" class="construction-measurements" data-hint-edit="measurement">
    <label v-for="item in items" :key="item.id" :style="style(item)">
      <span v-if="item.key" class="measurement-name">{{
        item.key === "Angle" ? $t("construction.direction") : $t(`construction.fields.${item.key}`)
      }}</span>
      <input
        v-numeric-wheel="['Angle', 'Sweep'].includes(item.key) ? 'number' : editor.units"
        v-variable-hints="linkable(item) ? 'number' : { kinds: 'number', once: true }"
        :readonly="!!editor.gesture || (!item.key && !item.shape)"
        type="text"
        step="any"
        :aria-label="item.key ? $t(`construction.fields.${item.key}`) : $t('construction.edgeLength')"
        :title="edgeLink(item)?.binding ? $t('field.linkedTo', { formula: edgeLink(item)!.binding!.expression }) : undefined"
        :value="shown(item)"
        :class="{ 'linked-edge': !!edgeLink(item)?.binding }"
        :style="edgeLink(item)?.binding ? { width: `${Math.max(8, shown(item).length + 2)}ch` } : undefined"
        :ref="(el) => register(item, el)"
        @focus="focus(item, $event)"
        @blur="blur(item, $event)"
        @input="input(item, $event)"
        @keydown.tab="cycleField"
        @keydown.enter.prevent="!$event.isComposing && confirm(item)"
        @keydown.esc.prevent="cancel()"
      />
      <span>{{ ["Angle", "Sweep"].includes(item.key) ? "°" : editor.unitSymbol }}</span>
      <small v-if="active === item.id && error" role="alert">{{ error }}</small>
      <small v-else-if="result(item)" class="edge-result">{{ result(item) }}</small>
    </label>
  </div>
</template>
