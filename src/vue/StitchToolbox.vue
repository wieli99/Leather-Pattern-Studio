<script setup lang="ts">
import ToolField from "./ToolField.vue";
import { t, errorText } from "../i18n";
import { stitchToolLabel, stitchToolHint } from "../editor/stitchTools";
import LengthInput from "./LengthInput.vue";
import StitchPresetManager from "./StitchPresetManager.vue";
import StitchTransfers from "./StitchTransfers.vue";
import StitchHolePanel from "./StitchHolePanel.vue";
import { receivingWarnings, holeAppearance, holeTouchesEdge, stitchEdgeContacts } from "../model/stitchLayers";
import StitchPresets from "./StitchPresets.vue";
import { stitchGeometry } from "../model/stitchGeometry";
import { computed, watch } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import ToolPopover from "./ToolPopover.vue";
import {
  stitchSpacingPresets,
  stitchInsetPresets,
  type StitchSettings,
} from "../model/stitch";

const e = useEditor();
const selected = computed(() =>
  e.value.stitchGroups.find((g) => g.id === e.value.stitchSelected[0]),
);
const operationLines = computed(() => {
  const doc=e.value.stitch.original ?? e.value.document;
  return e.value.stitchOperationGroups.map(group=>{
    const shape=doc.shapes.find(s=>s.id===group.shapeId)!;
    let holes: number | null=null;
    try { holes=stitchGeometry(shape,group,doc.stitchGroups).holes.length; } catch { /* The operation reports invalid geometry. */ }
    return {id:group.id,name:editor.displayName(shape.name),holes,edges:group.edges.map(edgeLabel).join(", ")};
  });
});
const dependentTransfers = computed(() => (e.value.stitch.original?.stitchTransfers ?? []).filter(t=>e.value.stitch.operationSelection.includes(t.masterId)).length);
const settings = computed(
  () =>
    e.value.stitch.draft?.settings ??
    selected.value?.settings ??
    e.value.stitchSettings,
);
// Probe the same geometry validation used by previews, including continuations.
const wheelHoleLimit = computed(() => {
  const group = e.value.stitch.draft ?? selected.value;
  if (!group) return 100000;
  const shape = e.value.document.shapes.find(s => s.id === group.shapeId);
  if (!shape) return null;
  const fits = (holeCount: number) => {
    try {
      editor.stitchGeometry(shape, { ...group, holes: undefined, settings: { ...settings.value, holeCount } });
      return true;
    } catch { return false; }
  };
  if (!fits(1)) return null;
  let low = 1, high = 100000;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (fits(middle)) low = middle;
    else high = middle - 1;
  }
  return low;
});
function fixedCount(event: Event) {
  const value=(event.target as HTMLSelectElement).value;
  let count=1;
  if (selected.value) {
    try { count=editor.stitchGeometry(e.value.document.shapes.find(s=>s.id===selected.value!.shapeId)!,selected.value).holes.length; } catch { /* A valid entered count can repair the line. */ }
  }
  editor.setStitchSettings({ ...settings.value, holeCount:value==="auto" ? undefined : Math.max(1,count) });
}
/** Enter only applies a ready draft; placing transferred stitching stays on the canvas. */
function applyDraft() {
  if (editor.canApplyStitchTool) return editor.applyStitch();
}
function cancelDraft() {
  invalidFields.clear();
  editor.cancelStitchOperation();
}
function edgeLabel(key: string) {
  const parts = key.split(":");
  const n = Number(parts.at(-1)) + 1;
  return parts.at(-2) === "corner" ? t("stitch.edges.corner", { n }) : t("stitch.edges.edge", { n });
}
const invalidFields = new Set<keyof StitchSettings>();
watch(() => e.value.stitchMode, () => invalidFields.clear());
watch(() => selected.value?.id, () => invalidFields.clear());
function numberValue(key: keyof StitchSettings, value: number) {
  if (Number.isFinite(value)) invalidFields.delete(key);
  else invalidFields.add(key);
  editor.setStitchSettings({ ...settings.value, [key]: value });
  if (invalidFields.size) {
    editor.stitch.error = t("stitch.invalidDimensions");
    editor.notify();
  }
}
function chooseNumber(key: "spacing" | "inset", value: number) {
  numberValue(key, value);
}
function update(key: keyof StitchSettings, event: Event) {
  const raw = (event.target as HTMLInputElement).value;
  if (key === "roundDiameter" || key === "flatLength") {
    numberValue(key, raw.trim() ? Number(raw) : NaN);
    return;
  }
  editor.setStitchSettings({ ...settings.value, [key]: raw });
  if (invalidFields.size) {
    editor.stitch.error = t("stitch.invalidDimensions");
    editor.notify();
  }
}
const warnings = computed(() =>
  [...e.value.stitchGroups.flatMap((g) => {
    try {
      const shape=e.value.document.shapes.find(s => s.id === g.shapeId)!;
      const geometry=editor.stitchGeometry(shape,g);
      const hits=stitchEdgeContacts(e.value.document,shape,g).size;
      return hits ? [{ id:g.id, key:g.id, name:g.edges.map(edgeLabel).join(", ") || t("stitch.detachedHoles"), message:t("stitch.edgeContact", { n: hits }, hits) }] : [];
    } catch (error) {
      return [
        {
          id: g.id,
          key: g.id,
          name: g.edges.map(edgeLabel).join(", "),
          message: errorText(error),
        },
      ];
    }
  }), ...receivingWarnings(e.value.document).map(warning=>({ id:warning.masterId,key:warning.id,name:e.value.document.shapes.find(s=>s.id===warning.targetId)?.name ?? t("stitch.receivingPiece"),message:errorText(warning.error) }))],
);
</script>
<template>
  <div id="stitch-panel-anchor" class="stitch-panel-anchor">
  <ToolPopover
    v-if="e.stitchMode && e.stitch.tool"
    :key="`${e.stitch.tool}:${selected?.id ?? 'defaults'}`"
    class="stitch-options"
    :heading="e.stitchToolInfo ? stitchToolLabel(e.stitchToolInfo.id) : ''"
    :apply-disabled="!e.canApplyStitchTool"
    :apply="applyDraft"
    :cancel="cancelDraft"
    :aria-label="$t('stitch.settings')"
    data-hint-edit="stitch"
  >
    <div v-if="e.stitch.transferPlacement" class="transfer-guide">
      <strong>{{ e.stitch.transferPlacement.phase==='placed' ? $t('stitch.transfer.reviewHeading') : $t('stitch.transfer.placeHeading') }}</strong>
      <small>{{ e.stitch.transferPlacement.phase==='placed' ? $t('stitch.transfer.reviewHelp') : $t('stitch.transfer.placeHelp') }}</small>
      <p>{{ $t("stitch.transfer.ready", { angle: e.stitch.transferPlacement.angle.toFixed(1), n: e.stitchTransferPreview.results.length }, e.stitchTransferPreview.results.length) }}</p>
      <small v-if="!e.stitchTransferPreview.transfers.length">{{ $t("stitch.transfer.noTarget") }}</small>
      <small v-for="result in e.stitchTransferPreview.results" :key="result.group.id">{{ $t("stitch.transfer.result", { name: editor.displayName(result.target.name), included: result.included, excluded: result.excluded, contacts: result.edgeHits.length }) }}</small>
      <small v-for="reason in e.stitchTransferPreview.skipped" :key="reason">{{ $t("stitch.transfer.skippedLine", { reason }) }}</small>

    </div>
    <div v-else-if="['link','unlink','merge','split','delete'].includes(e.stitch.tool!)" class="operation-settings">
      <small>{{ e.stitchToolInfo ? stitchToolHint(e.stitchToolInfo.id) : "" }}</small>
      <p>{{ $t("stitch.operation.selected", { n: e.stitch.operationSelection.length }, e.stitch.operationSelection.length) }}</p>
      <p v-for="line in operationLines" :key="line.id">{{ $t("stitch.operation.line", { name: line.name, holes: line.holes === null ? $t("stitch.operation.invalid") : $t("stitch.holeCount", { n: line.holes }, line.holes), edges: line.edges }) }}</p>
      <template v-if="e.stitch.tool==='split'">
        <ToolField :label="$t('stitch.split.method')"><select :aria-label="$t('stitch.split.methodLabel')" :value="e.stitchSplitMethod" :disabled="e.stitchToolPending" @change="editor.stitchSplitMethod=($event.target as HTMLSelectElement).value as 'all'|'junction'; editor.previewStitchOperation()"><option value="all">{{ $t("stitch.split.all") }}</option><option value="junction">{{ $t("stitch.split.junction") }}</option></select></ToolField>
        <ToolField v-if="e.stitchSplitMethod==='junction'" :label="$t('stitch.split.location')"><select :aria-label="$t('stitch.split.locationLabel')" :value="e.stitchSplitJunction" :disabled="e.stitchToolPending" @change="editor.stitchSplitJunction=Number(($event.target as HTMLSelectElement).value); editor.previewStitchOperation()"><option v-for="(edge,index) in e.stitchOperationGroups[0]?.edges ?? []" :key="edge" :value="index" :disabled="index===0 && !e.stitchOperationGroups[0]?.closed">{{ $t("stitch.split.before", { edge: edgeLabel(edge) }) }}</option></select></ToolField>
      </template>
      <small v-if="e.stitch.tool==='delete'">{{ $t("stitch.operation.deleteHelp", { n: dependentTransfers }, dependentTransfers) }}</small>
      <small v-else-if="e.stitch.tool==='link'">{{ $t("stitch.operation.linkHelp") }}</small>
      <small v-else-if="e.stitch.tool==='merge'">{{ $t("stitch.operation.mergeHelp") }}</small>
    </div>
    <StitchHolePanel v-else-if="e.stitch.editingHoles" />
    <div v-else-if="e.selectedTransfer">
      <p>{{ $t("stitch.transfer.linkedHelp") }}</p>
      <button type="button" @click="editor.stitchSelected=[e.selectedTransfer!.masterId]; editor.notify()">{{ $t("stitch.transfer.editSource") }}</button>
      <StitchTransfers />
    </div>
    <template v-else>
    <small v-if="selected?.holes">{{ $t("stitch.customPlacement") }}</small>
    <small v-else>{{ selected ? $t("stitch.editSelected") : $t("stitch.hoverEdge") }}</small>
    <StitchPresetManager v-if="e.stitch.tool==='line' || e.stitch.tool==='convert'" :settings="settings" />
    <template v-if="e.stitch.tool!=='continue'">
    <ToolField :label="$t('stitch.style')">
      <select
        :disabled="e.busy"
        :aria-label="$t('stitch.styleLabel')"
        :value="settings.style"
        @change="update('style', $event)"
      >
        <option value="french">{{ $t("stitch.styles.french") }}</option>
        <option value="japanese">{{ $t("stitch.styles.japanese") }}</option>
        <option value="round">{{ $t("stitch.styles.round") }}</option>
        <option value="flat">{{ $t("stitch.styles.flat") }}</option>
      </select></ToolField>
    <ToolField v-if="settings.style === 'round' || settings.style === 'flat'" :label="settings.style === 'round' ? $t('stitch.diameter', { unit: e.unitSymbol }) : $t('stitch.length', { unit: e.unitSymbol })">
      <LengthInput :value="settings.style === 'round' ? (settings.roundDiameter ?? .8) : (settings.flatLength ?? 1.4)" :min=".1" :max="5" :aria-label="settings.style === 'round' ? $t('stitch.diameterLabel') : $t('stitch.lengthLabel')" @invalid="numberValue(settings.style === 'round' ? 'roundDiameter' : 'flatLength', NaN)" @commit="numberValue(settings.style === 'round' ? 'roundDiameter' : 'flatLength', $event)" />
    </ToolField>
    <ToolField :label="$t('stitch.reverseIron')"><input type="checkbox" :checked="settings.reversed" @change="editor.setStitchSettings({ ...settings, reversed: !settings.reversed })" /></ToolField>
    </template>
    <ToolField :label="$t('stitch.spacing', { unit: e.unitSymbol })">
      <span class="tool-field-control"
        > <LengthInput fixed :aria-label="$t('stitch.spacingLabel')" :disabled="e.busy" :value="settings.spacing" :min=".01" @invalid="numberValue('spacing', NaN)" @commit="numberValue('spacing', $event)" /><StitchPresets
          :label="$t('stitch.spacingPresets')"
          :values="stitchSpacingPresets"
          :disabled="e.busy"
          @choose="chooseNumber('spacing', $event)" /></span
    ></ToolField>

    <template v-if="e.stitch.tool!=='continue'">
    <ToolField :label="$t('stitch.inset', { unit: e.unitSymbol })">
      <span class="tool-field-control"
        > <LengthInput fixed :aria-label="$t('stitch.insetLabel')" :disabled="e.busy" :value="settings.inset" :min="0" @invalid="numberValue('inset', NaN)" @commit="numberValue('inset', $event)" /><StitchPresets
          :label="$t('stitch.insetPresets')"
          :values="stitchInsetPresets"
          :disabled="e.busy"
          @choose="chooseNumber('inset', $event)" /></span
    ></ToolField>

    <ToolField :label="$t('stitch.alignment')">
      <select
        :disabled="e.busy || !!selected?.continuation"
        :aria-label="$t('stitch.alignmentLabel')"
        :value="settings.alignment"
        @change="update('alignment', $event)"
      >
        <option value="center">{{ $t("stitch.alignments.center") }}</option>
        <option value="start">{{ $t("stitch.alignments.start") }}</option>
        <option value="end">{{ $t("stitch.alignments.end") }}</option>
      </select></ToolField>
    <ToolField
      v-if="!selected?.continuation"
      v-for="field in ['startClearance', 'endClearance'] as const"
      :key="field"
      :label="field === 'startClearance' ? $t('stitch.startClearance', { unit: e.unitSymbol }) : $t('stitch.endClearance', { unit: e.unitSymbol })"
      ><LengthInput fixed :value="settings[field] ?? 0" :min="0" :disabled="e.busy || !!selected?.continuation" @invalid="numberValue(field, NaN)" @commit="numberValue(field, $event)" /></ToolField>
    </template>
    <ToolField v-if="e.stitch.tool==='continue'" :label="$t('stitch.endClearance', { unit: e.unitSymbol })"><LengthInput :value="settings.endClearance ?? 0" :min="0" @commit="numberValue('endClearance', $event)" /></ToolField>
    <div class="stitch-count">
      <ToolField :label="$t('stitch.count.label')"><select :aria-label="$t('stitch.count.modeLabel')" :value="settings.holeCount == null ? 'auto' : 'fixed'" :disabled="e.busy" @change="fixedCount"><option value="auto">{{ $t("stitch.count.auto") }}</option><option value="fixed">{{ $t("stitch.count.fixed") }}</option></select></ToolField>
      <ToolField v-if="settings.holeCount != null" :label="$t('stitch.count.number')"><LengthInput scalar integer :value="settings.holeCount" :min="1" :max="100000" :step="1" :wheel="wheelHoleLimit !== null" :data-wheel-max="wheelHoleLimit" :aria-label="$t('stitch.count.numberLabel')" :disabled="e.busy" @invalid="numberValue('holeCount', NaN)" @commit="numberValue('holeCount', $event)" /></ToolField>
      <small v-if="settings.holeCount != null">{{ $t("stitch.count.help") }}</small>
    </div>
    <ToolField v-if="selected?.continuation" :label="$t('stitch.continuationGap', { unit: e.unitSymbol })"><LengthInput :aria-label="$t('stitch.continuationGapLabel')" :value="selected.continuation.gap" :min=".001" :disabled="e.busy" @commit="editor.setContinuationGap($event)" @invalid="editor.stitch.error=$t('stitch.continuationGapInvalid'); editor.notify()" /></ToolField>
    <small v-if="e.stitch.addingRun">{{ $t("stitch.addingRun") }}</small>
    <StitchTransfers />
    <p v-if="selected">
      {{ $t("stitch.selectedMaster", { n: e.stitchSelected.length, edges: selected.edges.map(edgeLabel).join(", "), info: editor.stitchHoleInfo }) }}
    </p>
    </template>
    <p v-if="e.stitch.error" role="alert">{{ e.stitch.error }}</p>
    <p v-for="warning in warnings" :key="warning.key" role="alert">
      {{ $t("stitch.warning", { name: editor.displayName(warning.name), message: warning.message }) }}
    </p>
  </ToolPopover>
  </div>
</template>
<style scoped>
.stitch-options { max-height: min(60vh, calc(100vh - 220px)); }
details { flex-shrink:0; border-top: 1px solid var(--border); padding-top: 6px; }
.stitch-count { display:grid; gap:6px; }
.transfer-guide, .operation-settings {display:grid;gap:8px;}
summary { cursor:pointer; padding:4px 0; font-size:12px; font-weight:600; }
summary:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
fieldset { border:0; padding:4px 0; margin:0; display:grid; gap:6px; min-width:0; }
legend { font-size:12px; }
p {
  font-size: 12px;
}
.stitch-options :deep(.actions) {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

</style>
