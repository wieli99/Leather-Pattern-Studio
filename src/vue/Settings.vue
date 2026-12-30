<script setup lang="ts">
import DesktopUpdates from "./DesktopUpdates.vue";
import ProjectsFolderSettings from "./ProjectsFolderSettings.vue";
import { isTauri } from "../platform";
import PluginSettings from "./PluginSettings.vue";
import StitchPresets from "./StitchPresets.vue";
import LengthInput from "./LengthInput.vue";
import type { UnitMode } from "../model/units";
import PinnablePopover from "./PinnablePopover.vue";
import { computed } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { t } from "../i18n";
import { languages, languagePreference, setLanguage, systemLanguage, type LanguagePreference } from "../i18n/language";
const e = useEditor();
const systemLanguageName = () => languages.find((language) => language.code === systemLanguage())!.name;
const hasNumberVariables = computed(() => (e.value.variableDocument.variables ?? []).some((v) => v.kind === "number"));
/** Number variables never convert, so a unit switch changes how new formulas read them. */
function setUnits(units: UnitMode) {
  const changed = (units === "mm") !== (editor.units === "mm");
  editor.units = units;
  editor.preferences();
  if (changed && hasNumberVariables.value) {
    editor.message = units === "mm" ? t("settings.variablesNowMillimetres") : t("settings.variablesNowInches");
    editor.notify();
  }
}
</script>
<template>
  <PinnablePopover :label="$t('settings.label')" storage-key="settings">
    <label>
      <input
        type="checkbox"
        :checked="e.rulers"
        @change="
          editor.rulers = ($event.target as HTMLInputElement).checked;
          editor.preferences();
        "
      />
      {{ $t("settings.axisRulers") }}
    </label>
    <label>
      {{ $t("settings.gridStyle") }}
      <select
        :aria-label="$t('settings.gridStyle')"
        :value="e.gridStyle"
        @change="
          editor.gridStyle = ($event.target as HTMLSelectElement).value as
            | 'dots'
            | 'lines';
          editor.preferences();
        "
      >
        <option value="dots">{{ $t("settings.gridDots") }}</option>
        <option value="lines">{{ $t("settings.gridLines") }}</option>
      </select>
    </label>
    <label>{{ $t("settings.units") }}
      <select :aria-label="$t('settings.units')" :value="e.units" @change="setUnits(($event.target as HTMLSelectElement).value as UnitMode)">
        <option value="mm">{{ $t("settings.millimetres") }}</option><option value="in-fractional">{{ $t("settings.inchesFractional") }}</option><option value="in-decimal">{{ $t("settings.inchesDecimal") }}</option>
      </select>
    </label>
    <label>{{ $t("settings.gridSpacing", { unit: e.unitSymbol }) }}
      <span class="grid-spacing-value">
        <LengthInput :step=".1" :aria-label="$t('settings.gridSpacing', { unit: e.unitSymbol })" :value="e.gridSize" :min=".001" @commit="editor.gridSize = $event; editor.preferences()" />
        <StitchPresets :label="$t('settings.gridSpacingPresets')" :values="e.units === 'mm' ? [0.5, 1, 5, 10, 50, 100] : [1/64, 1/32, 1/16, 1/8, 1/4, 1/2, 1].map(n => n * 25.4)" :disabled="false" @choose="editor.gridSize = $event; editor.preferences()" />
      </span>
    </label>
    <label>
      {{ $t("settings.theme") }}
      <select
        :aria-label="$t('settings.theme')"
        :value="e.theme"
        @change="
          editor.theme = ($event.target as HTMLSelectElement).value;
          editor.preferences();
        "
      >
        <option
          v-for="theme in ['dark', 'light', 'solarized', 'nord', 'contrast'] as const"
          :key="theme"
          :value="theme"
        >
          {{ $t(`settings.themes.${theme}`) }}
        </option>
      </select>
    </label>
    <label>
      {{ $t("settings.language") }}
      <select
        :aria-label="$t('settings.language')"
        :value="languagePreference"
        @change="setLanguage(($event.target as HTMLSelectElement).value as LanguagePreference)"
      >
        <option value="auto">{{ $t("settings.languageAuto", { language: systemLanguageName() }) }}</option>
        <option v-for="language in languages" :key="language.code" :value="language.code" :lang="language.code">{{ language.name }}</option>
      </select>
    </label>
    <ProjectsFolderSettings v-if="isTauri()" />
    <PluginSettings />
    <DesktopUpdates v-if="isTauri()" />
  </PinnablePopover>
</template>

<style scoped>
.grid-spacing-value { display: flex; border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.grid-spacing-value :deep(input) { width: 0; min-width: 0; flex: 1; border: 0; border-radius: 0; }
</style>
