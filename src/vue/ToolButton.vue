<script setup lang="ts">
import RailButton from "./RailButton.vue";
import { ref, computed, onUnmounted, watch } from "vue";
import {
  Primitive,
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "reka-ui";
import { editor as defaultEditor } from "../editor/instance";
import type { Controller } from "../editor/controller";
import { variants, modeLabel, type Mode } from "../editor/construction";
import { railToolLabel, type tools } from "./tools";
import { useEditor } from "./useEditor";
import ModeIcon from "./ModeIcon.vue";
const props = defineProps<{ tool: (typeof tools)[number]; controller?: Controller }>(),
  editor = props.controller ?? defaultEditor,
  e = useEditor(editor),
  open = ref(false);
const group = computed(() =>
    props.tool.id === "select" ? "select" :
    props.tool.id === "measurement" ? "measurement" :
    props.tool.id === "arrow" ? "drawing" :
    props.tool.id === "polygon" ||
    props.tool.id === "rectangle" ||
    props.tool.id === "circle" ||
    props.tool.id === "polyline"
      ? props.tool.id
      : null,
  ),
  current = computed(() =>
    // The rail button always returns to object selection; the icon follows the active variant.
    group.value === "select" ? (e.value.mode === "segment-select" ? "segment-select" : "select") :
    group.value === "measurement" ? e.value.lastMeasurement :
    group.value === "drawing" ? e.value.lastDrawing :
    group.value === "rectangle"
      ? e.value.lastRectangle
      : group.value === "circle"
        ? e.value.lastCircle
        : group.value === "polyline"
          ? e.value.lastPolyline
          : group.value === "polygon"
            ? e.value.lastPolygon
            : props.tool.id,
  ),
  active = computed(() =>
    !e.value.stitchMode && (group.value
      ? (variants[group.value] as readonly string[]).includes(e.value.mode)
      : e.value.mode === props.tool.id),
  );
let timer: ReturnType<typeof setTimeout> | undefined,
  long = false;
function down(event: PointerEvent) {
  // Mouse presses must not move focus or select text. Touch keeps its default: WebKit drops the
  // tap's click when a touch pointerdown is prevented, so tools could not be chosen on iPhones.
  if (event.pointerType !== "touch") event.preventDefault();
  long = false;
  if (group.value)
    timer = setTimeout(() => {
      long = true;
      open.value = true;
    }, 500);
}
function release() {
  clearTimeout(timer);
}
// Some touch browsers send no click after a long press; closing the variants ends it instead.
watch(open, (value) => {
  if (!value) long = false;
});
function click(event: MouseEvent) {
  if (long) {
    // The long press already opened the variants; later keyboard context menus toggle again.
    long = false;
    event.preventDefault();
    return;
  }
  editor.setMode(current.value);
  open.value = false;
}
function choose(value: unknown) {
  if (typeof value === "string") editor.setMode(value as Mode);
  open.value = false;
}
onUnmounted(release);
</script>
<template>
  <div class="tool-group">
    <DropdownMenuRoot v-model:open="open" :modal="false">
      <component :is="group ? DropdownMenuTrigger : Primitive" as-child>
        <RailButton
          :shortcut="tool.key + (group ? ' ▾' : '')"
          :disabled="!e.ready"
          :title="$t('favorites.withShortcut', { tool: railToolLabel(tool.id), key: tool.key })"
          :aria-label="$t('favorites.withShortcut', { tool: railToolLabel(tool.id), key: tool.key })"
          :aria-pressed="active"
          :aria-keyshortcuts="tool.key.toLowerCase()"
          @pointerdown.capture="down"
          @pointerup="release"
          @pointerleave="release"
          @pointercancel="release"
          @click.capture.prevent="click"
          @contextmenu.prevent="group && !long && (open = !open)"
          @keydown.down.prevent="group && (open = true)"
        >
          <span class="tool-icon"><ModeIcon :mode="current" /></span>
        </RailButton>
      </component>
      <DropdownMenuPortal>
        <DropdownMenuContent
          v-if="group"
          class="tool-menu vue-tool-menu"
          side="right"
          align="start"
          :side-offset="6"
          :aria-label="$t('tools.variants', { tool: railToolLabel(tool.id) })"
          aria-labelledby=""
        >
          <DropdownMenuRadioGroup
            :model-value="e.mode"
            @update:model-value="choose"
          >
            <DropdownMenuRadioItem
              v-for="mode in variants[group]"
              :key="mode"
              :value="mode"
              as-child
            >
              <button>
                <ModeIcon :mode="mode" />
                {{ modeLabel(mode) }}
              </button>
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenuRoot>
  </div>
</template>
