<script setup lang="ts">
import { t } from "../i18n";
import { createId } from "../model/id";
import { TouchGestureRouter } from "../editor/touchGestures";
import { measureText, textFamily } from "../model/text";
import { ref, onMounted, onUnmounted, computed, nextTick, watch } from "vue";
import { editor as defaultEditor } from "../editor/instance";
import type { Controller } from "../editor/controller";
import { attachRenderer } from "../editor/renderer";
import { useEditorSelector } from "./useEditorSelector";
import { useEditor } from "./useEditor";
import { shapeMatrix, inverse, applyMatrix } from "../model/geometry";
import type { Point, Shape } from "../model/project";
const props = defineProps<{ controller?: Controller; textOnly?: boolean }>();
const editor = props.controller ?? defaultEditor;
const e = useEditor(editor);
const saving = ref(false);
const input = ref<HTMLTextAreaElement | null>(null);
const draft = ref<{ point: Point; text: string; original?: Shape } | null>(
  null,
);
function beginText(point: Point, original?: Shape) {
  editor.editingTextId = original?.id;
  const anchor = original ? point : { x: point.x, y: point.y - (5 * 1.2) / 2 };
  draft.value = { point: anchor, text: original?.text ?? "", original };
  void nextTick(() => {
    input.value?.focus();
    input.value?.select();
  });
}
function focusCanvas() {
  if (props.textOnly) (canvas.value?.parentElement?.querySelector("canvas[data-print-canvas]") as HTMLCanvasElement | null)?.focus();
  else canvas.value?.focus();
}
function cancelText() {
  editor.editingTextId = undefined;
  draft.value = null;
  focusCanvas();
}
async function saveText() {
  const d = draft.value;
  if (!d || saving.value) return;
  saving.value = true;
  try {
    if (!d.text.trim()) {
      if (d.original)
        await editor.commit({
          ...editor.document,
          shapes: editor.document.shapes.filter((s) => s.id !== d.original!.id),
        });
      if (draft.value === d) cancelText();
      return;
    }
    if (d.original?.text === d.text) {
      cancelText();
      return;
    }
    const size = d.original?.fontSize ?? 5;
    const layout = measureText(d.text, size, d.original ?? {});
    const shape: Shape = {
      ...(d.original ?? {}),
      id: d.original?.id ?? createId(),
      name: d.original?.name ?? t("objectNames.text"),
      kind: "text",
      text: layout.text,
      fontSize: size,
      radius: 0,
      rotation: d.original?.rotation ?? 0,
      points: [
        d.point,
        { x: d.point.x + layout.width, y: d.point.y + layout.height },
      ],
    };
    if (d.original) {
      shape.transform = shapeMatrix(d.original);
      shape.rotation = 0;
    }
    const success = await editor.commit({
      ...editor.document,
      shapes: d.original
        ? editor.document.shapes.map((s) => (s.id === shape.id ? shape : s))
        : [...editor.document.shapes, shape],
    });
    if (!success || draft.value !== d) return;
    editor.editingTextId = undefined;
    draft.value = null;
    editor.selected = [shape.id];
    editor.setTool("select");
    focusCanvas();
  } finally {
    saving.value = false;
  }
}
const textStyle = computed(() => {
  const d = draft.value;
  if (!d) return {};
  const state = e.value;
  const m = d.original
    ? shapeMatrix(d.original)
    : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  const p = applyMatrix(m, d.point);
  const size = d.original?.fontSize ?? 5;
  const layout = measureText(d.text, size, d.original ?? {});
  return {
    fontFamily: textFamily(d.original ?? {}),
    fontWeight: d.original?.bold ? "bold" : "normal",
    fontStyle: d.original?.italic ? "italic" : "normal",
    textDecoration: [d.original?.underline ? "underline" : "", d.original?.strikethrough ? "line-through" : ""].join(" "),
    textAlign: (d.original?.textAlign ?? "left") as "left" | "center" | "right",
    lineHeight: d.original?.lineSpacing ?? 1.2,
    width: `${layout.width * state.zoom}px`,
    height: `${layout.height * state.zoom}px`,
    left: `${editor.screen(p).x}px`,
    top: `${editor.screen(p).y}px`,
    fontSize: `${(d.original?.fontSize ?? 5) * state.zoom}px`,
    transform: `matrix(${m.a},${m.b},${m.c},${m.d},0,0)`,
  };
});
watch(
  () => e.value.mode,
  () => {
    if (draft.value) void saveText();
  },
);
function outside(event: PointerEvent) {
  if (
    !draft.value ||
    (event.target instanceof Element &&
      event.target.closest(".canvas-text-editor"))
  )
    return;
  const onCanvas = event.target === canvas.value || (props.textOnly && event.target instanceof HTMLElement && event.target.hasAttribute("data-print-canvas"));
  if (onCanvas) {
    event.preventDefault();
    event.stopPropagation();
  }
  void saveText();
}
function doubleClick(event: MouseEvent) {
  // Touch double taps arrive through `tap`; mobile browsers' own dblclick is unreliable.
  if (pointerType === "touch") return;
  doubleClickAt(event);
}
function tap(event: MouseEvent) {
  const count = pointerType === "touch" ? touch.tapCount : event.detail;
  editor.polylineClick(count);
  if (pointerType === "touch" && count === 2) doubleClickAt(event);
}
function doubleClickAt(event: MouseEvent) {
  if (
    editor.tool === "select" &&
    !editor.gesture &&
    !editor.transformTool &&
    editor.active.length === 1
  ) {
    const shape = editor.active[0];
    if (["rectangle", "polyline", "control-curve", "compound"].includes(shape.kind)) {
      const handle = editor.handleAt(editor.world(pixel(event)));
      if (
        handle?.kind === "vertex" &&
        !handle.handleSide &&
        handle.vertex !== undefined
      ) {
        void editor.toggleAnchorSmooth(shape.id, handle.vertex);
        return;
      }
    }
  }
  editText(event);
}
function editText(event: MouseEvent) {
  const world = editor.world(pixel(event));
  const hit = [...editor.document.shapes].reverse().find((s) => {
    if (s.kind !== "text") return false;
    const p = applyMatrix(inverse(shapeMatrix(s)), world);
    return (
      p.x >= s.points[0].x &&
      p.x <= s.points[1].x &&
      p.y >= s.points[0].y &&
      p.y <= s.points[1].y
    );
  });
  if (hit) beginText(hit.points[0], hit);
}
const canvas = ref<HTMLCanvasElement | null>(null),
  hover = useEditorSelector(editor, editor.hoverSnapshot);
const cursor = computed(() => {
  if (e.value.transformTool === "mirror" && e.value.transform?.mirror.hover) return "pointer";
  if (e.value.offset?.drag) return "grabbing";
  hover.value;
  if (editor.tool === "text") return "none";
  if (editor.array && !editor.objectPicker) return editor.arrayFollowing || editor.arrayCenterPicking ? "crosshair" : "default";
  // Calibration picks points with the drawn crosshair the drawing tools use; review ignores handles.
  if (editor.calibration) return editor.calibrationPicking ? "none" : "default";
  if (editor.placingPivot) return "crosshair";
  if (editor.hoverHandle === "move") return "move";
  return editor.tool !== "select"
    ? "none"
    : editor.gesture?.kind === "rotate" || editor.hoverHandle === "rotate"
      ? "grab"
      : editor.gesture?.kind === "scale" || editor.hoverHandle === "scale"
        ? "nwse-resize"
        : editor.hoverHandle === "vertex"
          ? "move"
          : undefined;
});
const pixel = (event: MouseEvent) => {
  const r = canvas.value!.getBoundingClientRect();
  return { x: event.clientX - r.left, y: event.clientY - r.top };
};
// Fingers: one finger draws and selects as the mouse does; two fingers pan and pinch-zoom.
const touch = new TouchGestureRouter<PointerEvent>({
  begin: (event) => begin(event),
  cancel: () => editor.pauseGesture(),
  panZoom: (center, factor, delta) => editor.pinchZoom(center, factor, delta),
});
let pointerType = "mouse",
  stopTouchReset: (() => void) | undefined;
function down(event: PointerEvent) {
  pointerType = event.pointerType;
  editor.setPointerType(event.pointerType);
  editor.setMeasurementModifier(event.ctrlKey);
  if (draft.value) return;
  // A touch begins after this event; prevent it now so the browser's follow-up mousedown cannot
  // take focus back from the text editor that the tap opens.
  if (event.pointerType === "touch" && editor.tool === "text") event.preventDefault();
  if (!touch.down(event, pixel(event))) begin(event);
}
function begin(event: PointerEvent) {
  if (editor.tool === "text") {
    event.preventDefault();
    editText(event);
    if (draft.value) return;
  }
  canvas.value!.focus();
  // A deferred touch can begin from its pointerup, after the pointer is no longer active.
  try { canvas.value!.setPointerCapture(event.pointerId); } catch { /* already released */ }
  // A finger has no hover before it lands; move there first so snapping and previews start at it.
  if (event.pointerType === "touch")
    editor.pointerMove(pixel(event), event.altKey, event.ctrlKey, event.shiftKey);
  editor.pointerDown(
    pixel(event),
    event.button,
    event.shiftKey,
    event.altKey,
    event.ctrlKey,
  );
}
function wheel(event: WheelEvent) {
  event.preventDefault();
  if (editor.array && event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
    if (event.deltaY) editor.adjustArrayCount(event.deltaY<0 ? 1 : -1);return;
  }
  if ((editor.mode.startsWith("polygon") || editor.mode === "measurement") && event.shiftKey) {
    if (event.deltaY) editor.adjustConstructionCount(event.deltaY < 0 ? 1 : -1);
    return;
  }
  editor.wheel(
    pixel(event),
    event.deltaX,
    event.deltaY,
    event.ctrlKey || event.metaKey,
    {ctrlKey:event.ctrlKey,shiftKey:event.shiftKey,altKey:event.altKey},
  );
}
function updateModifiers(event: KeyboardEvent) {
  if (
    ["Shift", "Alt", "Control", "Meta"].includes(event.key) &&
    !(
      event.target instanceof HTMLElement &&
      event.target.closest("input,textarea,select,[contenteditable=true]")
    )
  )
    editor.updateArrayModifiers(event.altKey, event.ctrlKey, event.shiftKey);
  editor.updateGuideModifiers(event.altKey, event.ctrlKey, event.shiftKey);
  editor.setAnchorModifier(event.altKey);
  editor.setDrawingModifier(event.shiftKey);
  editor.setMeasurementModifier(event.ctrlKey);
  editor.updateCornerModifiers(event.altKey, event.ctrlKey, event.shiftKey);
  editor.updateVertexModifiers(event.altKey, event.ctrlKey, event.shiftKey);
}
function clearModifiers() {
  editor.updateArrayModifiers(false,false,false);
  editor.setAnchorModifier(false);
  editor.setDrawingModifier(false);
  editor.setMeasurementModifier(false);
  editor.updateVertexModifiers(false, false, false);
}
let detach: (() => void) | undefined;
onMounted(() => {
  document.addEventListener("pointerdown", outside, true);
  window.addEventListener("keydown", updateModifiers);
  window.addEventListener("keyup", updateModifiers);
  window.addEventListener("blur", clearModifiers);
  editor.onTextRequested = beginText;
  if (!props.textOnly) detach = attachRenderer(canvas.value!, editor);
  canvas.value!.addEventListener("wheel", wheel, { passive: false });
  stopTouchReset = touch.resetOnFocusLoss();
});
onUnmounted(() => {
  document.removeEventListener("pointerdown", outside, true);
  window.removeEventListener("keydown", updateModifiers);
  window.removeEventListener("keyup", updateModifiers);
  window.removeEventListener("blur", clearModifiers);
  stopTouchReset?.();
  touch.reset();
  editor.editingTextId = undefined;
  editor.onTextRequested = undefined;
  detach?.();
  canvas.value?.removeEventListener("wheel", wheel);
});
defineExpose({ beginText, cancelText });
</script>
<template>
  <canvas
    ref="canvas"
    v-show="!textOnly"
    :style="{ cursor }"
    :aria-label="$t('app.canvas')"
    data-model-canvas
    tabindex="0"
    @pointerdown="down"
    @dblclick="doubleClick"
    @pointermove="
      editor.setPointerType($event.pointerType);
      editor.setMeasurementModifier($event.ctrlKey);
      !touch.move($event, pixel($event)) && editor.pointerMove(
        pixel($event),
        $event.altKey,
        $event.ctrlKey,
        $event.shiftKey,
      );
    "
    @pointerup="
      !touch.up($event, pixel($event)) && editor.pointerUp(
        pixel($event),
        $event.altKey,
        $event.shiftKey,
        $event.ctrlKey,
      )
    "
    @click="tap"
    @pointerleave="editor.leavePointer()"
    @pointercancel="!touch.cancel($event) && editor.pauseGesture()"
    @lostpointercapture="!touch.navigating && (editor.gesture || editor.offset?.drag) && editor.pauseGesture()"
    @contextmenu.prevent
  />
  <div
    v-if="draft"
    class="canvas-text-editor"
    :class="{ 'print-text-editor': textOnly }"
    data-hint-edit="text"
    :style="textStyle"
    @pointerdown.stop
    @keydown.stop
  >
    <textarea
      ref="input"
      v-model="draft.text"
      v-variable-hints="'all'"
      :aria-label="$t('app.labelText')"
      maxlength="10000"
      spellcheck="false"
      @keydown.esc.prevent="!$event.isComposing && cancelText()"
      @keydown.ctrl.enter.prevent="!$event.isComposing && saveText()"
      @keydown.meta.enter.prevent="!$event.isComposing && saveText()"
    />
  </div>
</template>
<style scoped>
.canvas-text-editor {
  position: absolute;
  z-index: 10;
  transform-origin: top left;
}
textarea {
  display: block;
  box-sizing: content-box;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  font: inherit;
  font-family: inherit;
  line-height: inherit;
  text-align: inherit;
  color: var(--text);
  background: transparent;
  border: 0;
  outline: 1px solid var(--accent);
  border-radius: 0;
  resize: none;
  overflow: hidden;
  white-space: pre;
}
.print-text-editor textarea {
  color: #000;
}
</style>
