<script setup lang="ts">
import { computed } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import { toolCatalog, toolName } from "./toolCatalog";
import { t } from "../i18n";
import { findPluginTool } from "../plugins/registry";
import { activatePluginTool, pluginToolAvailable } from "../plugins/tools";
import { shortcutLabel } from "../plugins/shortcut";
import ToolIcon from "./ToolIcon.vue";
import type { SegmentTransformTool } from "../editor/controller";
const props = defineProps<{ id: string; label?: string; shortcut?: string }>();
const emit = defineEmits<{ activated: [] }>();
const e = useEditor();
type Transform = "move" | "rotate" | "scale" | "mirror" | "corner";
type Operation = "subtract" | "intersect" | "exclude";
/** How each catalog tool is enabled, shown as pressed and started. */
const behavior = computed((): { disabled: boolean; pressed: boolean; activate: () => unknown; title?: string } | null => {
  const ed = e.value, id = props.id;
  const plugin = findPluginTool(id);
  if (plugin) return { disabled: !pluginToolAvailable(plugin), pressed: ed.pluginTool?.key === id, activate: () => activatePluginTool(id) };
  switch (id) {
    case "rectangular-array": case "radial-array": {
      const kind = id === "rectangular-array" ? "rectangular" : "radial";
      return { disabled: !ed.canStartTransform("move"), pressed: ed.array?.kind === kind, activate: () => editor.activateArray(kind) };
    }
    case "move": case "rotate": case "scale": case "mirror": case "corner": {
      const tool: Transform = id;
      return ed.segmentMode
        ? { disabled: tool === "corner" || !(ed.canEditSegments || ed.segmentMoveActive), pressed: ed.transformTool === tool, activate: () => editor.transformSegments(tool as SegmentTransformTool) }
        : { disabled: !ed.canStartTransform(tool), pressed: ed.transformTool === tool, activate: () => editor.activateTransform(tool) };
    }
    case "path-copy": return { disabled: !ed.canCopyAlongPath, pressed: !!ed.pathCopy, activate: () => editor.activatePathCopy() };
    case "offset": return { disabled: !ed.canOffset, pressed: ed.offsetActive, activate: () => editor.activateOffset() };
    case "align": return { disabled: !ed.canAlign, pressed: ed.alignActive, activate: () => editor.activateAlign() };
    case "calibrate-image": return {
      disabled: !ed.canCalibrateImage,
      pressed: ed.calibrationActive,
      activate: () => editor.activateCalibration(),
      title: ed.calibrationUnavailable
        ? t(`favorites.calibrateUnavailable.${ed.calibrationUnavailable}`)
        : t("favorites.calibrate"),
    };
    case "trim": return { disabled: !ed.canTrim, pressed: ed.trimMode && !ed.mergeMode, activate: () => editor.activateTrim() };
    case "join": return {
      disabled: !ed.canJoin || ed.busy,
      pressed: ed.mergeMode && (!ed.booleanOperation || ed.booleanOperation === "union"),
      activate: () => editor.activateMerge(),
      title: ed.canJoin ? t("favorites.join") : t("favorites.joinUnavailable"),
    };
    case "subtract": case "intersect": case "exclude": {
      const operation: Operation = id;
      return {
        disabled: !ed.canBoolean || ed.busy,
        pressed: ed.booleanOperation === operation,
        activate: () => editor.activateBoolean(operation),
        title: ed.canBoolean ? t(`favorites.${operation}`) : t("favorites.booleanUnavailable"),
      };
    }
  }
  return null;
});
const entry = computed((): [id: string, shortcut: string] | undefined => {
  const plugin = findPluginTool(props.id);
  if (plugin) return [plugin.key, plugin.shortcut ? shortcutLabel(plugin.shortcut) : ""];
  return toolCatalog.find((tool) => tool[0] === props.id);
});
function activate() {
  emit("activated");
  behavior.value?.activate();
}
</script>
<template>
  <button
    v-if="behavior && entry"
    :disabled="behavior.disabled"
    :aria-label="toolName(id)"
    :title="behavior.title ?? (entry[1] ? $t('favorites.withShortcut', { tool: toolName(id), key: entry[1] }) : toolName(id))"
    :aria-pressed="behavior.pressed"
    :aria-keyshortcuts="entry[1] ? entry[1].toLowerCase().replace('ctrl', 'control') : undefined"
    @click="activate"
  >
    <ToolIcon :id="id" />
    <template v-if="label"><span>{{ label }}</span><kbd v-if="shortcut">{{ shortcut }}</kbd></template>
  </button>
</template>
