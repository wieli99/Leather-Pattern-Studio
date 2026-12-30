import { computed } from "vue";
import { t } from "../i18n";
import { runExporter, runImporter } from "../plugins/files";
import { pluginExporters, pluginImporters } from "../plugins/registry";
import { useEditor } from "./useEditor";
/** Import and export actions of running plugins, for the Plugins menu and the phone's More menu. */
export function usePluginFileActions() {
  const e = useEditor();
  return computed(() => [
    ...pluginImporters.map((entry) => ({
      id: `import:${entry.key}`,
      label: t("plugins.import", { format: entry.item.name }),
      // Files are added to the model, which print tabs cannot change.
      disabled: !e.value.ready || e.value.printLayoutActive,
      run: () => runImporter(entry),
    })),
    ...pluginExporters.map((entry) => ({
      id: `export:${entry.key}`,
      label: t("plugins.export", { format: entry.item.name }),
      disabled: !e.value.ready,
      run: () => runExporter(entry),
    })),
  ]);
}
