<script setup lang="ts">
import LengthInput from "./LengthInput.vue";
import ToolField from "./ToolField.vue";
import type { AlignAction, AlignReference } from "../model/align";
import type { UnitMode } from "../model/units";
import { t } from "../i18n";
/** Align and distribute controls shared by the Model and Print panels. */
const props = defineProps<{
  reference: AlignReference;
  /** Exact gap in millimetres, or null for equal gaps. */
  gap: number | null;
  units: UnitMode;
  unitSymbol: string;
  chosen: (action: AlignAction) => boolean;
  available: (action: AlignAction) => boolean;
  /** Whether equal gaps fit on each axis; omitted while unknown. */
  gapsFit?: { x: boolean; y: boolean };
  disabled?: boolean;
}>();
const emit = defineEmits<{
  toggle: [action: AlignAction, event: MouseEvent];
  reference: [reference: AlignReference];
  gap: [gap: number | null];
}>();
type ItemId = "left" | "centerX" | "right" | "centersX" | "gapsX" | "top" | "centerY" | "bottom" | "centersY" | "gapsY";
type Item = { id: ItemId; action: AlignAction; icon: string };
const label = (item: Item) => t(`align.actions.${item.id}`);
const columns: { axis: "horizontal" | "vertical"; items: Item[] }[] = [
  { axis: "horizontal", items: [
    { id: "left", action: { kind: "align", edge: "left" }, icon: "M3 2v20M6 5h14v5H6ZM6 14h8v5H6Z" },
    { id: "centerX", action: { kind: "align", edge: "center-x" }, icon: "M12 2v20M5 5h14v5H5ZM8 14h8v5H8Z" },
    { id: "right", action: { kind: "align", edge: "right" }, icon: "M21 2v20M4 5h14v5H4ZM10 14h8v5h-8Z" },
    { id: "centersX", action: { kind: "distribute", mode: "centers-x" }, icon: "M4 2v20M12 2v20M20 2v20M2 8h4v8H2ZM9 6h6v12H9ZM18.5 9h3v6h-3Z" },
    { id: "gapsX", action: { kind: "distribute", mode: "gaps-x" }, icon: "M2 6h5v12H2ZM10 8h3v8h-3ZM16 6h6v12h-6ZM7.5 12h2M13.5 12h2" },
  ] },
  { axis: "vertical", items: [
    { id: "top", action: { kind: "align", edge: "top" }, icon: "M2 3h20M5 6h5v14H5ZM14 6h5v8h-5Z" },
    { id: "centerY", action: { kind: "align", edge: "center-y" }, icon: "M2 12h20M5 5h5v14H5ZM14 8h5v8h-5Z" },
    { id: "bottom", action: { kind: "align", edge: "bottom" }, icon: "M2 21h20M5 4h5v14H5ZM14 10h5v8h-5Z" },
    { id: "centersY", action: { kind: "distribute", mode: "centers-y" }, icon: "M2 4h20M2 12h20M2 20h20M8 2h8v4H8ZM6 9h12v6H6ZM9 18.5h6v3H9Z" },
    { id: "gapsY", action: { kind: "distribute", mode: "gaps-y" }, icon: "M6 2h12v5H6ZM8 10h8v3H8ZM6 16h12v6H6ZM12 7.5v2M12 13.5v2" },
  ] },
];
const references: AlignReference[] = ["selection", "first", "last", "largest", "smallest"];
function title(item: Item) {
  if (item.action.kind !== "distribute") return label(item);
  if (item.action.mode.startsWith("gaps") && props.gap !== null) return t("align.minimumObjects", { label: label(item), n: 2 });
  if (item.action.mode.startsWith("gaps") && props.gapsFit?.[item.action.mode.endsWith("x") ? "x" : "y"] === false)
    return t("align.tooWide", { label: label(item) });
  return t("align.minimumObjects", { label: label(item), n: 3 });
}
/** Last exact gap, offered again when switching back from Equal. */
let lastGap = 5;
function setGapMode(mode: string) {
  if (props.gap !== null) lastGap = props.gap;
  emit("gap", mode === "exact" ? lastGap : null);
}
</script>
<template>
  <ToolField :label="$t('align.relativeTo')">
    <select
      :aria-label="$t('align.relativeToLabel')"
      :title="$t('align.relativeToTitle')"
      :value="reference"
      @change="emit('reference', ($event.target as HTMLSelectElement).value as AlignReference)"
    >
      <option v-for="item in references" :key="item" :value="item">{{ $t(`align.references.${item}`) }}</option>
    </select>
  </ToolField>
  <div class="align-axes">
    <div v-for="column in columns" :key="column.axis" class="align-axis" role="group" :aria-label="$t(`align.axes.${column.axis}`)">
      <span>{{ $t(`align.axes.${column.axis}`) }}</span>
      <div class="align-buttons">
        <button
          v-for="item in column.items"
          :key="item.id"
          type="button"
          :title="title(item)"
          :aria-label="label(item)"
          :aria-pressed="chosen(item.action)"
          :disabled="disabled || !available(item.action)"
          @click="emit('toggle', item.action, $event)"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
            stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path :d="item.icon" /></svg>
        </button>
      </div>
    </div>
  </div>
  <ToolField :label="$t('align.gaps')">
    <select
      :aria-label="$t('align.gapSpacing')"
      :title="$t('align.gapSpacingTitle')"
      :value="gap === null ? 'equal' : 'exact'"
      @change="setGapMode(($event.target as HTMLSelectElement).value)"
    >
      <option value="equal">{{ $t("align.gapModes.equal") }}</option>
      <option value="exact">{{ $t("align.gapModes.exact") }}</option>
    </select>
  </ToolField>
  <ToolField v-if="gap !== null" :label="$t('align.gap', { unit: unitSymbol })">
    <LengthInput
      fixed
      :units="units"
      :step=".1"
      :aria-label="$t('align.exactGap')"
      :title="$t('align.exactGapTitle')"
      :value="gap"
      :min="0"
      @commit="emit('gap', $event)"
    />
  </ToolField>
</template>
<style scoped>
.align-axes { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; }
/* The divider shows that one horizontal and one vertical choice combine. */
.align-axes::before { content: ""; grid-column: 2; grid-row: 1; border-left: 1px solid var(--border); }
.align-axis:first-child { grid-column: 1; grid-row: 1; }
.align-axis:last-child { grid-column: 3; grid-row: 1; }
.align-axis { display: grid; gap: 4px; align-content: start; }
.align-axis > span { font-size: 12px; color: var(--muted); }
.align-buttons { display: grid; grid-template-columns: repeat(3, 36px); gap: 2px; }
.align-buttons button { display: grid; place-items: center; width: 36px; height: 36px; padding: 6px; }
</style>
