<script setup lang="ts">
import ToolField from "./ToolField.vue";
import ToolPopover from "./ToolPopover.vue";
import LengthInput from "./LengthInput.vue";
import { computed, watch } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { focusModelCanvas } from "./canvasFocus";
import { t } from "../i18n";
const e = useEditor();
// Read the session through `e` each time: it is mutated in place, so a computed holding it would stay stale.
const run = computed(() => e.value.calibration && { ...e.value.calibration });
const measured = computed(() => e.value.calibrationMeasured);
const stageText = computed(() => {
  switch (run.value?.stage) {
    case "point1": return run.value?.confirmed ? t("calibration.stage.point1Shift") : t("calibration.stage.point1");
    case "point2": return t("calibration.stage.point2");
    default: return run.value?.distance === null
      ? t("calibration.stage.distance")
      : t("calibration.stage.review");
  }
});
function pick(stage: "point1" | "point2") {
  editor.pickCalibrationPoint(stage);
  focusModelCanvas();
}
// After both points are first picked, the distance is the only thing left to enter.
// The canvas takes focus on the mousedown that confirms the point, so focus the field afterwards.
watch(() => run.value?.stage, (stage, previous) => {
  if (stage !== "review" || previous !== "point2" || run.value?.distance !== null) return;
  setTimeout(() => document.querySelector<HTMLInputElement>(".calibration-options input[data-known-distance]")?.focus());
});
</script>
<template>
  <ToolPopover
    v-if="run"
    class="calibration-options"
    :heading="$t('calibration.heading')"
    :aria-label="$t('popover.settings', { tool: $t('calibration.heading') })"
    :apply-disabled="!e.canApplyCalibration"
    :apply="() => editor.applyCalibration()"
    :cancel="() => editor.cancel()"
    :back="() => editor.cancelCalibrationPoint()"
  >
    <small>{{ stageText }}</small>
    <button type="button" :disabled="run.stage !== 'review'" @click="pick('point1')">{{ $t("calibration.pick1") }}</button>
    <button type="button" :disabled="run.stage !== 'review'" @click="pick('point2')">{{ $t("calibration.pick2") }}</button>
    <ToolField :label="$t('calibration.measured', { unit: e.unitSymbol })">
      <output :aria-label="$t('calibration.measuredLabel')">{{ measured === null ? "–" : e.formatLength(measured) }}</output>
    </ToolField>
    <ToolField :label="$t('calibration.known', { unit: e.unitSymbol })" data-hint-edit="transform">
      <LengthInput :aria-label="$t('calibration.knownLabel')" data-known-distance :disabled="!run.p1 || !run.p2" :min="0.001" :step="0.1" :value="run.distance ?? 0" :mixed="run.distance === null" :placeholder="$t('calibration.placeholder')"
        @invalid="editor.setCalibrationDistance(NaN)" @commit="editor.setCalibrationDistance($event)" />
    </ToolField>
    <ToolField :label="$t('calibration.scale')">
      <output :aria-label="$t('calibration.scaleLabel')">{{ e.calibrationFactor === null ? "–" : $t("calibration.percent", { value: +(e.calibrationFactor * 100).toFixed(2) }) }}</output>
    </ToolField>
    <p v-if="run.error" role="alert">{{ run.error }}</p>
  </ToolPopover>
</template>
