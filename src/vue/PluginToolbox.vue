<script setup lang="ts">
/** Settings panel of the open plugin tool, built from the settings the plugin describes. */
import { computed } from "vue";
import { editor } from "../editor/instance";
import { findPluginTool } from "../plugins/registry";
import { isPreviewTool, setSetting, settingValues } from "../plugins/tools";
import type { SettingValue } from "../plugins/api";
import { useEditor } from "./useEditor";
import LengthInput from "./LengthInput.vue";
import ToolField from "./ToolField.vue";
import ToolPopover from "./ToolPopover.vue";
const e = useEditor();
const entry = computed(() => e.value.pluginTool ? findPluginTool(e.value.pluginTool.key) : undefined);
const settings = computed(() => (entry.value && isPreviewTool(entry.value.item) && entry.value.item.settings) || {});
const values = computed(() => entry.value ? settingValues(entry.value) : {});
function set(id: string, value: SettingValue) {
  if (entry.value) setSetting(entry.value, id, value);
}
</script>
<template>
  <ToolPopover
    v-if="entry"
    :key="entry.key"
    class="plugin-tool-options"
    :heading="entry.item.name"
    :aria-label="$t('popover.settings', { tool: entry.item.name })"
    :apply-disabled="!e.canApplyPluginTool"
    :apply="() => editor.applyPluginTool()"
    :cancel="() => editor.cancel()"
  >
    <small v-if="entry.item.description">{{ entry.item.description }}</small>
    <ToolField
      v-for="(setting, id) in settings"
      :key="id"
      :label="setting.type === 'length' ? $t('plugins.lengthSetting', { label: setting.label, unit: e.unitSymbol }) : setting.label"
      data-hint-edit="transform"
    >
      <LengthInput
        v-if="setting.type === 'length' || setting.type === 'number'"
        :scalar="setting.type === 'number'"
        :integer="setting.type === 'number' && setting.integer"
        :min="setting.min"
        :max="setting.max"
        :step="setting.step ?? (setting.type === 'number' && setting.integer ? 1 : undefined)"
        :value="values[id] as number"
        @invalid="set(id, NaN)"
        @commit="set(id, $event)"
      />
      <input v-else-if="setting.type === 'toggle'" type="checkbox" :checked="values[id] as boolean" @change="set(id, ($event.target as HTMLInputElement).checked)" />
      <select v-else-if="setting.type === 'choice'" :value="values[id]" @change="set(id, ($event.target as HTMLSelectElement).value)">
        <option v-for="(label, option) in setting.options" :key="option" :value="option">{{ label }}</option>
      </select>
      <input v-else type="text" :value="values[id]" @input="set(id, ($event.target as HTMLInputElement).value)" />
    </ToolField>
    <p v-if="e.pluginTool?.error" role="alert">{{ e.pluginTool.error }}</p>
  </ToolPopover>
</template>
