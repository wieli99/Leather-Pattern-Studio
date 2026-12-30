<script setup lang="ts">
import ToolField from "./ToolField.vue";
import ToolFieldPair from "./ToolFieldPair.vue";
import ObjectPickButton from "./ObjectPickButton.vue";
import ToolSearch from "./ToolSearch.vue";
import PathDrawingActions from "./PathDrawingActions.vue";
import SelectionHint from "./SelectionHint.vue";
import PivotSelector from "./PivotSelector.vue";
import ToolObjectPicker from "./ToolObjectPicker.vue";
import LengthInput from "./LengthInput.vue";
import StitchToolbox from "./StitchToolbox.vue";
import StitchToolbar from "./StitchToolbar.vue";
import AlignToolbox from "./AlignToolbox.vue";
import CalibrationToolbox from "./CalibrationToolbox.vue";
import PluginToolbox from "./PluginToolbox.vue";
import ToolPopover from "./ToolPopover.vue";
import TransformFields from "./TransformFields.vue";
import { transformHeading, transformHelp } from "./transformText";
import { computed } from "vue";
import { polygonFillets } from "../model/geometry";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { focusModelCanvas } from "./canvasFocus";
const e = useEditor();
const cancel = () => editor.cancel();
const cornerShape = computed(() =>
  e.value.active.find((s) => s.id === e.value.selectedCorner?.shapeId),
);
const radii = computed(() =>
  cornerShape.value ? polygonFillets(cornerShape.value).corners.map(c => c.chamfer || c.radius) : [],
);
const selectedChamfer = computed(() => e.value.cornerStyleOverride ??
  ((cornerShape.value?.cornerChamfers?.[e.value.selectedCorner?.index ?? 0] ?? 0) > 0));
const bulkCorners = computed(() => e.value.active.flatMap(s => polygonFillets(s).corners));
const bulkValues = computed(() => bulkCorners.value.map(c => c.chamfer || c.radius));
const bulkMixed = computed(() => e.value.bulkCornerStyle === null || !bulkValues.value.every(v => Math.abs(v - bulkValues.value[0]) < 1e-9));
const squareSelection = computed(() => e.value.active.some(s => s.kind === "size-square"));
</script>
<template>
  <div
    v-if="!e.printLayoutActive"
    class="transform-overlay"
  >
    <ToolPopover
      v-if="e.array"
      class="array-options"
      :heading="e.array.kind === 'rectangular' ? $t('array.rectangular') : $t('array.radial')"
      :apply-disabled="!e.canApplyArray"
      :aria-label="$t('popover.settings', { tool: e.array.kind === 'rectangular' ? $t('array.rectangular') : $t('array.radial') })"
      :apply="() => editor.applyArray()"
      :cancel="cancel"
      :back="() => editor.cancelArrayPoint()"
    >
      <ToolObjectPicker />
      <hr />
      <small>{{ $t(`array.stage.${e.arrayStage}`) }}</small>
      <template v-if="e.array.kind === 'rectangular'">
        <button
          :disabled="e.objectPicker || e.arrayStage !== 'review'"
          @click="
            editor.pickArrayPoint('endpoint1');
            focusModelCanvas();
          "
        >
          {{ $t("array.pickEndpoint1") }}
        </button>
        <button
          :disabled="e.objectPicker || e.arrayStage !== 'review'"
          @click="
            editor.pickArrayPoint('endpoint2');
            focusModelCanvas();
          "
        >
          {{ $t("array.pickEndpoint2") }}
        </button>
        <ToolField :label="$t('array.mode')"><select
            :aria-label="$t('array.mode')"
            :value="e.array.extent ? 'extent' : 'spacing'"
            @change="editor.setArrayExtent(($event.target as HTMLSelectElement).value === 'extent')"
          >
            <option value="extent">{{ $t("array.modes.extent") }}</option>
            <option value="spacing">{{ $t("array.modes.spacing") }}</option>
          </select></ToolField>
        <ToolFieldPair v-slot="{ field }" hint="array"
          :fields="([['vector1', $t('array.distance1', { unit: e.unitSymbol })], ['vector2', $t('array.distance2', { unit: e.unitSymbol })]] as const)">
          <LengthInput
            :step="1"
            :min="0.01"
            :value="Math.hypot(e.array[field]?.x ?? 0, e.array[field]?.y ?? 0)"
            @invalid="editor.setArrayDistance(field, NaN)"
            @commit="editor.setArrayDistance(field, $event)"
          />
        </ToolFieldPair>
        <ToolFieldPair v-slot="{ field }" hint="array" :fields="([['columns', $t('array.number')], ['rows', $t('array.repeat')]] as const)">
          <LengthInput
            scalar
            integer
            :min="field === 'columns' ? 2 : 1"
            :max="Math.floor(1001 / (field === 'columns' ? e.array.rows : e.array.columns))"
            :step="1"
            :value="e.array[field]"
            @invalid="editor.setArrayValue(field, NaN)"
            @commit="editor.setArrayValue(field, $event)"
          />
        </ToolFieldPair>
      </template>
      <template v-else>
        <button
          :disabled="e.objectPicker || e.arrayStage !== 'review'"
          @click="
            editor.pickArrayPoint('center');
            focusModelCanvas();
          "
        >
          {{ $t("array.pickCenter") }}
        </button>
        <ToolField :label="$t('array.mode')"><select
            :aria-label="$t('array.mode')"
            :value="e.array.step ? 'spacing' : 'total'"
            @change="editor.setArrayDistribution(($event.target as HTMLSelectElement).value === 'spacing')"
          >
            <option value="total">{{ $t("array.modes.total") }}</option>
            <option value="spacing">{{ $t("array.modes.angleSpacing") }}</option>
          </select></ToolField>
        <ToolFieldPair v-slot="{ field }" hint="array" :fields="([['angle', $t('array.degrees')], ['count', $t('array.number')]] as const)">
          <LengthInput v-if="field === 'angle'" scalar :step="1" :value="e.array.angle"
            @invalid="editor.setArrayValue('angle', NaN)" @commit="editor.setArrayValue('angle', $event)" />
          <LengthInput v-else scalar integer :min="2" :max="1001" :step="1" :value="e.array.count"
            @invalid="editor.setArrayValue('count', NaN)" @commit="editor.setArrayValue('count', $event)" />
        </ToolFieldPair>
        <ToolField :label="$t('array.rotateCopies')"><input
            type="checkbox"
            v-model="e.array.rotate"
            @change="editor.refreshArray()"
        /></ToolField>
      </template>
      <small>{{ $t("array.countHint") }}</small>
      <p v-if="e.array.error" role="alert">{{ e.array.error }}</p>
    </ToolPopover>
    <ToolPopover v-if="e.pathCopy" class="path-copy-options" :heading="$t('pathCopy.heading')" :aria-label="$t('popover.settings', { tool: $t('pathCopy.heading') })"
      :apply-disabled="!e.canApplyPathCopy" :apply="() => editor.applyPathCopy()" :cancel="cancel">
      <ObjectPickButton v-for="role in (['source', 'path'] as const)" :key="role" :pressed="e.pathCopy.picker === role"
        :label="role === 'source' ? $t('pathCopy.pickSource') : $t('pathCopy.pickPath')" :value="e.pathCopy[role] ? '(1)' : $t('common.chooseObject')"
        @toggle="e.pathCopy.picker = e.pathCopy.picker === role ? null : role; editor.refreshPathCopy()" />
      <hr>
      <ToolField :label="$t('pathCopy.distribution')"><select v-model="e.pathCopy.mode" @change="editor.refreshPathCopy()"><option value="spacing">{{ $t("pathCopy.modes.spacing") }}</option><option value="count">{{ $t("pathCopy.modes.count") }}</option></select></ToolField>
      <ToolField v-if="e.pathCopy.mode === 'spacing'" :label="$t('pathCopy.spacing', { unit: e.unitSymbol })" data-hint-edit="path-copy"><LengthInput :min="0.01" :value="e.pathCopy.spacing" @invalid="e.pathCopy.spacing = NaN; editor.refreshPathCopy()" @commit="e.pathCopy.spacing = $event; editor.refreshPathCopy()" /></ToolField>
      <ToolField v-else :label="$t('pathCopy.newCopies')" data-hint-edit="path-copy"><LengthInput scalar integer :min="1" :max="1000" :step="1" :value="e.pathCopy.count" @invalid="e.pathCopy.count = NaN; editor.refreshPathCopy()" @commit="e.pathCopy.count = $event; editor.refreshPathCopy()" /></ToolField>
      <ToolField :label="$t('pathCopy.rotate')"><input v-model="e.pathCopy.rotate" type="checkbox" @change="editor.refreshPathCopy()" /></ToolField>
      <small v-if="e.preview && !e.pathCopy.picker">{{ ((n: number) => $t("pathCopy.newObjects", { n }, n))(e.preview.shapes.filter(s => !e.document.shapes.some(o => o.id === s.id) && !s.stitchParentId).length) }}</small>
      <p v-if="e.pathCopy.error" role="alert">{{ e.pathCopy.error }}</p>
    </ToolPopover>
    <StitchToolbox />
    <StitchToolbar />
    <ToolPopover v-if="e.segmentMode && !e.transformTool && e.segmentSelection.length" class="segment-options" :aria-label="$t('segments.label')"
      :heading="$t('segments.count', { n: e.segmentSelection.length }, e.segmentSelection.length)">
      <small>{{ $t("segments.help") }}</small>
      <template #footer>
        <button :disabled="e.busy" :title="$t('common.withShortcut', { label: $t('segments.separate'), key: 'Ctrl+Shift+D' })" @click="editor.separateSegments()">{{ $t("segments.separate") }}</button>
        <button :disabled="e.busy" :title="$t('common.withShortcut', { label: $t('segments.duplicate'), key: 'Ctrl+D' })" @click="editor.duplicateSegments()">{{ $t("segments.duplicate") }}</button>
        <button :disabled="e.busy" :title="$t('common.withShortcut', { label: $t('segments.delete'), key: $t('keys.delete') })" @click="editor.deleteSegments()">{{ $t("segments.delete") }}</button>
      </template>
    </ToolPopover>
    <ToolPopover v-if="e.trimMode" :aria-label="$t('popover.settings', { tool: e.booleanOperation ? e.booleanLabel : e.mergeMode ? $t('boolean.operations.union') : $t('trim.heading') })"
      :heading="e.booleanOperation ? e.booleanLabel : e.mergeMode ? $t('boolean.operations.union') : $t('trim.heading')"
      :apply-disabled="!e.canApplyTrim" :apply="() => editor.applyTrim()" :cancel="cancel">
      <template v-if="!e.booleanOperation"><ToolObjectPicker /></template>
      <template v-if="e.booleanOperation">
        <ObjectPickButton :pressed="e.boolean?.picker === 'target'" :label="$t('boolean.pickTarget')" :value="e.boolean?.target ? '(1)' : $t('common.chooseObject')"
          :title="e.boolean?.picker === 'target' ? $t('boolean.stopTarget') : $t('boolean.chooseTarget')"
          @toggle="editor.setBooleanPicker('target')" />
        <ObjectPickButton :pressed="e.boolean?.picker === 'cutters'" :value="`(${e.boolean?.cutters.length ?? 0})`"
          :label="e.booleanOperation === 'subtract' ? $t('boolean.pickSubtract') : $t('boolean.pickOthers')"
          :title="e.boolean?.picker === 'cutters' ? $t('boolean.stopOthers') : $t('boolean.chooseOthers')"
          @toggle="editor.setBooleanPicker('cutters')" />
        <SelectionHint :active="e.boolean?.picker === 'cutters'" />
        <p v-if="e.boolean?.error" role="alert">{{ e.boolean.error }}</p>
        <p v-if="e.boolean?.empty" role="status">{{ $t("boolean.empty") }}</p>
      </template>
      <small v-else>{{ e.mergeMode ? $t("boolean.joinHelp") : $t("trim.help") }}</small>
      <p v-if="e.transformError" role="alert">{{ e.transformError }}</p>
    </ToolPopover>
    <AlignToolbox v-if="e.alignActive" />
    <CalibrationToolbox v-if="e.calibrationActive" />
    <PluginToolbox v-if="e.pluginTool" />
    <ToolPopover v-if="e.offsetActive" :heading="$t('offset.heading')" :aria-label="$t('popover.settings', { tool: $t('offset.heading') })"
      :apply-disabled="!e.canApplyOffset" :apply="() => editor.applyOffset()" :cancel="cancel">
      <ToolObjectPicker /><hr>
      <small>{{ $t("offset.help") }}</small>
      <ToolField :label="$t('offset.distance', { unit: e.unitSymbol })" data-hint-edit="transform"><LengthInput fixed non-zero :aria-label="$t('offset.distanceLabel')" :value="e.offsetDistance"
          @invalid="editor.setOffsetDistance(NaN)" @commit="editor.setOffsetDistance($event)" /></ToolField>
      <ToolField :label="$t('offset.cornerStyle')">
        <select :value="e.offsetJoin" @change="editor.setOffsetJoin(($event.target as HTMLSelectElement).value as 'sharp' | 'rounded')">
          <option value="sharp">{{ $t("offset.corners.sharp") }}</option><option value="rounded">{{ $t("offset.corners.rounded") }}</option>
        </select>
      </ToolField>
      <p v-if="e.offset?.error" role="alert">{{ e.offset.error }}</p>
    </ToolPopover>
    <ToolPopover
      v-if="e.transformTool && !e.stitchMode"
      tag="div"
      :heading="transformHeading(e.transformTool)"
      :apply-disabled="!e.canApplyTransform"
      :apply="() => editor.applyTransform()"
      :cancel="cancel"
      :back="() => editor.cancelPivotPlacement()"
    >
      <template v-if="e.segmentMoveActive"><small>{{ $t("segments.transforming") }}</small><hr></template>
      <template v-else><ToolObjectPicker /><hr></template>
      <small>{{ transformHelp(e.transformTool) }}</small>
      <div v-if="e.transformTool === 'corner'" class="corner-inputs" data-hint-edit="transform">
        <template v-if="bulkCorners.length">
          <ToolField :label="$t('corners.allStyle')"><select :disabled="e.objectPicker" :value="e.bulkCornerStyle === null ? 'mixed' : e.bulkCornerStyle ? 'chamfer' : 'round'" @change="editor.setAllCornerStyle(($event.target as HTMLSelectElement).value === 'chamfer')"><option disabled value="mixed">{{ $t("common.mixed") }}</option><option value="round">{{ $t("corners.round") }}</option><option value="chamfer">{{ $t("corners.chamfer") }}</option></select></ToolField>
          <ToolField :title="e.bulkCornerStyle === null ? $t('corners.styleFirst') : e.bulkCornerStyle ? $t('corners.setbackTitle') : $t('corners.radiusTitle')" :label="$t('corners.all', { unit: e.unitSymbol })"><LengthInput clamp :placeholder="$t('common.mixed')" :disabled="e.objectPicker || e.bulkCornerStyle === null" :mixed="bulkMixed" :value="bulkValues[0] ?? 0" :min="0" @invalid="editor.setAllCornerValue(NaN)" @commit="editor.setAllCornerValue($event)" /></ToolField>
        </template>
        <template v-if="cornerShape">
          <ToolField :label="$t('corners.style')"><select :value="selectedChamfer ? 'chamfer' : 'round'" @change="editor.setCornerStyle(($event.target as HTMLSelectElement).value === 'chamfer')"><option value="round">{{ $t("corners.round") }}</option><option value="chamfer">{{ $t("corners.chamfer") }}</option></select></ToolField>
          <ToolField :label="selectedChamfer ? $t('corners.setback', { unit: e.unitSymbol }) : $t('corners.radius', { unit: e.unitSymbol })"><LengthInput clamp :value="radii[e.selectedCorner!.index]" :min="0" @invalid="editor.setCornerValue(NaN)" @commit="editor.setCornerValue($event)" /></ToolField>
        </template>
      </div>
      <TransformFields
        v-if="e.transformTool !== 'corner' && (e.transformTool !== 'mirror' || e.active.length === 1)"
        :tool="e.transformTool === 'mirror' ? null : e.transformTool"
        :values="e.transformValues"
        :unit-symbol="e.unitSymbol"
        :orientation="e.active.length === 1 ? e.transformOrientation : undefined"
        @commit="(field, value) => editor.setTransformValues({ [field]: value })"
        @invalid="(field) => editor.setTransformValues({ [field]: NaN })"
        @orientation="editor.setOrientation($event)"
      />
      <PivotSelector v-if="e.transformTool !== 'corner'" :disabled="e.objectPicker" :mode="e.pivotMode" :placing="e.placingPivot" @change="editor.setPivotMode($event)" @cancel="editor.cancelPivotPlacement()" />
      <p v-if="e.transformError" role="alert">{{ e.transformError }}</p>
    </ToolPopover>
    <PathDrawingActions />
    <ToolSearch v-if="!e.stitchMode" />
  </div>
</template>
