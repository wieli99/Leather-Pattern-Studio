<script setup lang="ts">
import DesktopUpdates from "./DesktopUpdates.vue";
import ProjectsFolderSettings from "./ProjectsFolderSettings.vue";
import { isTauri } from "../platform";
import StitchPresets from "./StitchPresets.vue";
import LengthInput from "./LengthInput.vue";
import type { UnitMode } from "../model/units";
import PinnablePopover from "./PinnablePopover.vue";
import { computed } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
const e = useEditor();
const hasNumberVariables = computed(() => (e.value.variableDocument.variables ?? []).some((v) => v.kind === "number"));
/** Number variables never convert, so a unit switch changes how new formulas read them. */
function setUnits(units: UnitMode) {
  const changed = (units === "mm") !== (editor.units === "mm");
  editor.units = units;
  editor.preferences();
  if (changed && hasNumberVariables.value) {
    editor.message = `Variables did not convert: new formulas read them in ${units === "mm" ? "millimetres" : "inches"}. Existing links keep their size.`;
    editor.notify();
  }
}
</script>
<template>
  <PinnablePopover label="Settings" storage-key="settings">
    <label>
      <input
        type="checkbox"
        :checked="e.rulers"
        @change="
          editor.rulers = ($event.target as HTMLInputElement).checked;
          editor.preferences();
        "
      />
      Axis rulers
    </label>
    <label>
      Grid style
      <select
        aria-label="Grid style"
        :value="e.gridStyle"
        @change="
          editor.gridStyle = ($event.target as HTMLSelectElement).value as
            | 'dots'
            | 'lines';
          editor.preferences();
        "
      >
        <option value="dots">Dots</option>
        <option value="lines">Lines</option>
      </select>
    </label>
    <label>Units
      <select aria-label="Units" :value="e.units" @change="setUnits(($event.target as HTMLSelectElement).value as UnitMode)">
        <option value="mm">Millimetres</option><option value="in-fractional">Inches (fractional)</option><option value="in-decimal">Inches (decimal)</option>
      </select>
    </label>
    <label>Grid spacing ({{ e.unitSymbol }})
      <span class="grid-spacing-value">
        <LengthInput :step=".1" :aria-label="`Grid spacing (${e.unitSymbol})`" :value="e.gridSize" :min=".001" @commit="editor.gridSize = $event; editor.preferences()" />
        <StitchPresets label="Grid spacing" :values="e.units === 'mm' ? [0.5, 1, 5, 10, 50, 100] : [1/64, 1/32, 1/16, 1/8, 1/4, 1/2, 1].map(n => n * 25.4)" :disabled="false" @choose="editor.gridSize = $event; editor.preferences()" />
      </span>
    </label>
    <label>
      Theme
      <select
        aria-label="Theme"
        :value="e.theme"
        @change="
          editor.theme = ($event.target as HTMLSelectElement).value;
          editor.preferences();
        "
      >
        <option
          v-for="theme in [
            'dark',
            'light',
            'solarized',
            'nord',
            'contrast',
          ]"
          :key="theme"
          :value="theme"
        >
          {{
            theme === "contrast"
              ? "High Contrast"
              : theme[0].toUpperCase() + theme.slice(1)
          }}
        </option>
      </select>
    </label>
    <ProjectsFolderSettings v-if="isTauri()" />
    <DesktopUpdates v-if="isTauri()" />
  </PinnablePopover>
</template>

<style scoped>
.grid-spacing-value { display: flex; border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.grid-spacing-value :deep(input) { width: 0; min-width: 0; flex: 1; border: 0; border-radius: 0; }
</style>
