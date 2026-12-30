<script setup lang="ts">
/** Dialog that installs, turns off, reloads and removes plugins. */
import { nextTick, ref, watch } from "vue";
import { errorText, t } from "../i18n";
import type { PluginInfo } from "../plugins/api";
import { chooseFile } from "../plugins/files";
import { readPluginHeader } from "../plugins/header";
import { pluginHost, type InstalledPlugin } from "../plugins/host";
import { openExternal } from "../platform";
import { pluginGuideUrl } from "./feedback";
import { pluginManagerOpen } from "./pluginManager";
const { plugins, paused, loadError } = pluginHost;
type Handle = FileSystemFileHandle & { requestPermission?: (options: { mode: "read" }) => Promise<PermissionState> };
interface PluginFile { source: string; handle?: Handle }
const dialog = ref<HTMLDialogElement>();
/** A chosen file waiting for confirmation; none of it has run yet. */
const review = ref<{ file: PluginFile; info: PluginInfo; previous?: PluginInfo }>();
const removing = ref("");
const error = ref("");
const busy = ref(false);
watch(pluginManagerOpen, async (open) => {
  if (!open) { dialog.value?.close(); return; }
  review.value = undefined;
  removing.value = error.value = "";
  await nextTick();
  if (!dialog.value?.open) dialog.value?.showModal();
});
async function run(action: () => Promise<unknown>) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try { await action(); }
  catch (problem) { error.value = errorText(problem); }
  finally { busy.value = false; }
}
/** Browsers with file handles can read the same file again later; elsewhere it is chosen again. */
async function pick(): Promise<PluginFile | undefined> {
  const picker = (window as { showOpenFilePicker?: (options: object) => Promise<Handle[]> }).showOpenFilePicker;
  if (picker) {
    try {
      const [handle] = await picker.call(window, { types: [{ description: t("plugins.fileType"), accept: { "text/javascript": [".js", ".mjs"] } }] });
      return { source: await (await handle.getFile()).text(), handle };
    } catch (problem) {
      if ((problem as Error).name === "AbortError") return;
      throw problem;
    }
  }
  const file = await chooseFile(".js,.mjs");
  return file && { source: await file.text() };
}
const install = () => run(async () => {
  const file = await pick();
  if (!file) return;
  const info = readPluginHeader(file.source);
  review.value = { file, info, previous: pluginHost.find(info.id)?.info };
});
const confirmInstall = () => run(async () => {
  const { file } = review.value!;
  await pluginHost.install(file.source, file.handle);
  review.value = undefined;
});
async function reread(handle: Handle): Promise<PluginFile | undefined> {
  if (handle.requestPermission && (await handle.requestPermission({ mode: "read" })) !== "granted") return;
  return { source: await (await handle.getFile()).text(), handle };
}
const reload = (plugin: InstalledPlugin) => run(async () => {
  const file = plugin.stored.handle ? await reread(plugin.stored.handle) : await pick();
  if (!file) return;
  if (readPluginHeader(file.source).id !== plugin.info.id) throw Error(t("plugins.errors.otherPlugin", { name: plugin.info.name }));
  await pluginHost.install(file.source, file.handle);
});
const remove = (plugin: InstalledPlugin) => run(async () => {
  await pluginHost.remove(plugin);
  removing.value = "";
});
function toggle(plugin: InstalledPlugin, event: Event) {
  void run(() => pluginHost.setEnabled(plugin, (event.target as HTMLInputElement).checked));
}
</script>
<template>
  <dialog ref="dialog" class="plugin-manager" :aria-label="$t('plugins.title')" @close="pluginManagerOpen = false">
    <template v-if="review">
      <h2>{{ $t("plugins.reviewTitle", { name: review.info.name }) }}</h2>
      <p class="plugin-details">{{ review.info.author ? $t("plugins.versionBy", { version: review.info.version, author: review.info.author }) : $t("plugins.version", { version: review.info.version }) }}</p>
      <p v-if="review.info.description">{{ review.info.description }}</p>
      <p v-if="review.previous">{{ $t("plugins.replaces", { version: review.previous.version }) }}</p>
      <p>{{ $t("plugins.warning") }}</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <div class="plugin-actions">
        <button :disabled="busy" @click="confirmInstall">{{ review.previous ? $t("plugins.replace") : $t("plugins.installConfirm") }}</button>
        <button :disabled="busy" @click="review = undefined">{{ $t("common.cancel") }}</button>
      </div>
    </template>
    <template v-else-if="pluginManagerOpen">
      <h2>{{ $t("plugins.title") }}</h2>
      <p>{{ $t("plugins.intro") }}</p>
      <div v-if="paused" class="plugin-paused" role="status">
        <span>{{ $t(`plugins.paused.${paused}`) }}</span>
        <button :disabled="busy" @click="run(() => pluginHost.resume())">{{ $t("plugins.resume") }}</button>
      </div>
      <p v-if="loadError" role="alert">{{ $t("plugins.errors.load", { problem: loadError }) }}</p>
      <ul v-if="plugins.length">
        <li v-for="plugin in plugins" :key="plugin.info.id">
          <label>
            <input type="checkbox" :checked="plugin.stored.enabled" :disabled="busy" @change="toggle(plugin, $event)" />
            <strong>{{ plugin.info.name }}</strong>
            <span class="plugin-details">{{ plugin.info.version && $t("plugins.version", { version: plugin.info.version }) }}</span>
          </label>
          <p v-if="plugin.info.description">{{ plugin.info.description }}</p>
          <p v-if="plugin.error" class="plugin-error" role="status">{{ plugin.error }}</p>
          <div v-if="removing === plugin.info.id" class="plugin-actions">
            <span>{{ $t("plugins.removeQuestion") }}</span>
            <button :disabled="busy" @click="remove(plugin)">{{ $t("plugins.remove") }}</button>
            <button @click="removing = ''">{{ $t("common.cancel") }}</button>
          </div>
          <div v-else class="plugin-actions">
            <button :disabled="busy" :title="$t('plugins.reloadTitle')" :aria-label="$t('plugins.reloadLabel', { name: plugin.info.name })" @click="reload(plugin)">{{ $t("plugins.reload") }}</button>
            <button :disabled="busy" :aria-label="$t('plugins.removeLabel', { name: plugin.info.name })" @click="removing = plugin.info.id">{{ $t("plugins.remove") }}</button>
          </div>
        </li>
      </ul>
      <p v-else-if="!loadError">{{ $t("plugins.none") }}</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <p class="plugin-details">{{ $t("plugins.recovery") }}</p>
      <div class="plugin-actions plugin-footer">
        <button @click="dialog?.close()">{{ $t("common.close") }}</button>
        <button :disabled="busy" @click="install">{{ $t("plugins.install") }}</button>
        <button @click="openExternal(pluginGuideUrl)">{{ $t("plugins.guide") }}</button>
      </div>
    </template>
  </dialog>
</template>
<style scoped>
dialog {
  max-width: 540px;
  width: calc(100vw - 32px);
  max-height: 90vh;
  overflow: auto;
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 30px;
  font: inherit;
}
dialog::backdrop { background: #0008; }
h2 { margin: 0 0 16px; font-size: 18px; }
p { color: var(--muted); line-height: 1.5; margin: 12px 0; overflow-wrap: anywhere; }
[role="alert"], .plugin-error { color: var(--text); }
ul { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
li { padding: 10px 14px; border: 1px solid var(--border); border-radius: 8px; background: var(--input); }
li p { margin: 4px 0 0; font-size: 12px; }
label { display: flex; align-items: center; gap: 8px; }
label strong { flex: 1; min-width: 0; overflow-wrap: anywhere; }
input[type="checkbox"] { accent-color: var(--accent); }
.plugin-details { color: var(--muted); font-size: 12px; }
.plugin-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.plugin-footer { margin-top: 24px; }
.plugin-paused { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
.plugin-paused span { flex: 1; line-height: 1.5; }
</style>
