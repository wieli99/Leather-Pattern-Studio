<script setup lang="ts">
import { watchOfflineUpdates } from "../offlineUpdates";
import { openHelp, openExternal } from "../platform";
import { desktopOpenRequestPump } from "../desktopOpenRequests";
import { desktopCloseHandler } from "../desktopClose";
import { startDesktopUpdates, useDesktopUpdates } from "../desktopUpdates";
import { useProjectsFolder } from "../projectsFolder";
import SaveConflictDialog from "./SaveConflictDialog.vue";
const desktopUpdates = useDesktopUpdates();
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { isTauri } from "@tauri-apps/api/core";
import ToolRail from "./ToolRail.vue";
import RailButton from "./RailButton.vue";
import { computed } from "vue";
import { i18n, t } from "../i18n";
import PrintWorkspace from "./PrintWorkspace.vue";
import brandIcon from "../assets/leather-studio-icon.svg?no-inline";
import { editorHint } from "../editor/hint";
import { stitchLineIcon } from "../editor/stitchTools";
import ConstructionMeasurements from "./ConstructionMeasurements.vue";
import TransformToolbox from "./TransformToolbox.vue";
import { ref, watch, onMounted, onUnmounted, nextTick } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import Viewport from "./Viewport.vue";
import ModeIcon from "./ModeIcon.vue";
import ToolButton from "./ToolButton.vue";
import RailHistoryButtons from "./RailHistoryButtons.vue";
import EdgeTabs from "./EdgeTabs.vue";
import SnapToggles from "./SnapToggles.vue";
import HeaderActions from "./HeaderActions.vue";
import { closeSidebarForTools, usePanelVisibility } from "./useCompactLayout";
import ObjectPanel from "./ObjectPanel.vue";
import Inspector from "./Inspector.vue";
import PanelSection from "./PanelSection.vue";
import Settings from "./Settings.vue";
import Variables from "./Variables.vue";
import StatusBar from "./StatusBar.vue";
import AppFooter from "./AppFooter.vue";
import ImageImport from "./ImageImport.vue";

import PluginManager from "./PluginManager.vue";
import PluginPanel from "./PluginPanel.vue";
import FavoriteToolButton from "./FavoriteToolButton.vue";
import { pluginManagerOpen } from "./pluginManager";
import { pluginHost } from "../plugins/host";
import { arranged, isPluginKey, pluginPanels, pluginTools, tidyDividers } from "../plugins/registry";
import { tools } from "./tools";
import { handleShortcut, handleClipboard } from "./shortcuts";
// Canvas labels are drawn, not rendered by Vue, so redraw them in the new language.
watch(i18n.global.locale, () => editor.notify());
const printActive = ref(false);
const printWorkspace = ref<InstanceType<typeof PrintWorkspace>>();
const importReviewOpen = ref(false);
let allowDesktopClose = false;
const desktopBridgeReady = ref(!isTauri());
const nativeSaving = isTauri() || "showSaveFilePicker" in window;
const renaming = ref(false);
const draftName = ref("");
function editableName(name: string) {
  return name.replace(/\.leather(?:\.json)?$/i, "");
}
function startRename(event: FocusEvent) {
  if (editor.fileBusy) {
    (event.target as HTMLInputElement).blur();
    return;
  }
  draftName.value = editableName(editor.name);
  renaming.value = true;
}
function finishRename() {
  if (!renaming.value) return;
  editor.rename(draftName.value);
  renaming.value = false;
  draftName.value = editableName(editor.name);
}
const e = useEditor();
watch(
  () => e.value.name,
  (name) => {
    if (!renaming.value) draftName.value = editableName(name);
  },
  { immediate: true },
);
function cancelRename(event: KeyboardEvent) {
  renaming.value = false;
  draftName.value = editableName(editor.name);
  (event.target as HTMLInputElement).blur();
}
function applyRename(event: KeyboardEvent) {
  if (event.isComposing || event.repeat) return;
  finishRename();
  (event.target as HTMLInputElement).blur();
  void editor.save();
}
const editing = ref("");
const numericEditing = ref(false);
const hint = computed(() =>
  editorHint(e.value, editing.value, numericEditing.value),
);
function hintFocus(event: FocusEvent) {
  const target = event.target as HTMLElement;
  const editable =
    target instanceof HTMLTextAreaElement ||
    target.isContentEditable ||
    (target instanceof HTMLInputElement &&
      ["text", "number"].includes(target.type) &&
      !target.readOnly);
  editing.value = editable
    ? (target.closest<HTMLElement>("[data-hint-edit]")?.dataset.hintEdit ?? "")
    : "";
  numericEditing.value =
    editable &&
    !!target.dataset.wheelMode &&
    target.dataset.wheelMode !== "false";
}
watch(
  [
    () => e.value.array?.kind,
    () => e.value.transformTool,
    () => e.value.offsetActive,
    () => e.value.alignActive,
    () => e.value.calibrationActive,
    () => e.value.pluginTool?.key,
    () => e.value.stitch.tool,
    () => e.value.mode,
    () => e.value.revision,
    () => e.value.name,
  ],
  () => {
    if (
      !(document.activeElement instanceof HTMLElement) ||
      !document.activeElement.closest("[data-hint-edit]")
    ) {
      editing.value = "";
      numericEditing.value = false;
    }
  },
  { flush: "post" },
);
const { panel, left, bottom } = usePanelVisibility();
/** Tool rail from top to bottom; plugins can add, hide and reorder its items. */
const railItems = computed(() => {
  const added = pluginTools.filter((entry) => entry.item.rail).map((entry) => entry.key);
  return tidyDividers(arranged("rail", [
    ...tools.flatMap((tool) => tool.id === "text" ? ["divider:stitching", "stitch-line", "divider:text", tool.id] : [tool.id]),
    "image-import",
    ...(added.length ? ["divider:plugins", ...added] : []),
    "divider:history",
    "history",
  ]));
});
const railTool = (id: string) => tools.find((tool) => tool.id === id);
const railDividers = computed<Record<string, string>>(() => ({
  "divider:stitching": t("app.stitchingTools"),
  "divider:text": t("app.textAndIndicatorTools"),
  "divider:plugins": t("plugins.tools"),
}));
/** Sidebar sections from top to bottom. */
const sections = computed(() => arranged("sidebar", ["objects", "properties", ...pluginPanels.map((entry) => entry.key), "help"]));
const pluginPanel = (id: string) => pluginPanels.find((entry) => entry.key === id);
const { paused: pluginsPaused } = pluginHost;
closeSidebarForTools(panel, () => !!e.value.toolSession);
const update = ref<ServiceWorker | null>(null);
const gridSnap = computed({
  get: () => e.value.grid,
  set: (value: boolean) => { editor.grid = value; editor.preferences(); },
});
const objectSnap = computed({
  get: () => e.value.objects,
  set: (value: boolean) => { editor.objects = value; editor.preferences(); },
});
watch(
  () => e.value.theme,
  (theme) => {
    document.documentElement.dataset.theme = theme;
    editor.notify();
  },
  { immediate: true },
);
function reload() {
  if (update.value && editor.confirmReplace()) {
    update.value.postMessage("activate");
    navigator.serviceWorker.addEventListener(
      "controllerchange",
      () => location.reload(),
      { once: true },
    );
  }
}
onMounted(async () => {
  if (!isTauri()) return;
  startDesktopUpdates();
  const projectsFolder = useProjectsFolder();
  void projectsFolder.refresh();
  // Sync services can change the open file at any time; check when the window regains focus
  // and periodically while it has focus.
  const checkFiles = () => { void editor.checkDisk(); void projectsFolder.refresh(); };
  const diskTimer = setInterval(() => { if (document.hasFocus()) void editor.checkDisk(); }, 5000);
  window.addEventListener("focus", checkFiles);
  const openPending = desktopOpenRequestPump({
    available: () => desktopBridgeReady.value && editor.ready && !editor.fileBusy,
    pending: () => invoke<number | null>("pending_files"),
    open: requestId => editor.open(requestId),
    acknowledge: requestId => invoke<void>("clear_pending", { requestId }),
    fail: error => editor.fail(error),
  });
  const timer = setInterval(() => void openPending(), 500);
  let cleanupDesktop = () => {};
  onUnmounted(() => { clearInterval(timer); clearInterval(diskTimer); window.removeEventListener("focus", checkFiles); cleanupDesktop(); });
  const unerror = await listen<string>("desktop-error", event => { editor.message = event.payload; editor.notify(); });
  const unlisten = await listen("project-open", () => void openPending());
  const desktopWindow = getCurrentWindow();
  const requestClose = desktopCloseHandler({
    busy: () => editor.fileBusy,
    confirm: () => editor.confirmReplacement(),
    destroy: async quit => {
      allowDesktopClose = true;
      try { await invoke("close_editor", { quit }); }
      catch (error) { allowDesktopClose = false; throw error; }
    },
    fail: error => editor.fail(error),
  });
  const unclose = await desktopWindow.onCloseRequested(requestClose);
  const unquit = await listen("app-quit-requested", () => {
    void requestClose({ preventDefault() {}, quit: true });
  });
  const links = (event: MouseEvent) => {
    const anchor = (event.target as Element)?.closest?.("a");
    if (!anchor) return;
    if (anchor.pathname === "/manual/index.html") { event.preventDefault(); void openHelp(); }
    else if (/^https?:/.test(anchor.href)) { event.preventDefault(); void openExternal(anchor.href); }
  };
  document.addEventListener("click", links);
  cleanupDesktop = () => { unerror(); unlisten(); unclose(); unquit(); document.removeEventListener("click", links); };
  await invoke("desktop_ready");
  desktopBridgeReady.value = true;
  await nextTick();
  document.querySelector<HTMLCanvasElement>("[data-model-canvas]")?.focus();
});
onMounted(() => {
  const key = (event: KeyboardEvent) =>
    !printActive.value && !importReviewOpen.value && handleShortcut(event, () => {
      void openHelp();
    });
  const clipboard = (event: ClipboardEvent) => { if (!printActive.value && !importReviewOpen.value) handleClipboard(event); };
  const up = (e: KeyboardEvent) => {
    if (e.code === "Space") editor.space = false;
  };
  const blur = () => {
    editor.space = false;
    editor.pauseGesture();
  };
  const leave = (e: BeforeUnloadEvent) => {
    if (!allowDesktopClose && editor.dirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  };
  const releasePan = () => {
    editor.space = false;
  };
  window.addEventListener("focusout", releasePan);
  window.addEventListener("keydown", key);
  window.addEventListener("copy", clipboard);
  window.addEventListener("paste", clipboard);
  window.addEventListener("keyup", up);
  window.addEventListener("blur", blur);
  window.addEventListener("beforeunload", leave);
  onUnmounted(() => {
    window.removeEventListener("focusout", releasePan);
    window.removeEventListener("keydown", key);
    window.removeEventListener("copy", clipboard);
    window.removeEventListener("paste", clipboard);
    window.removeEventListener("keyup", up);
    window.removeEventListener("blur", blur);
    window.removeEventListener("beforeunload", leave);
  });
});
onMounted(() => {
  if (isTauri() || !import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  void navigator.serviceWorker
    .register("/sw.js")
    .then((reg) => watchOfflineUpdates(reg, (worker) => { update.value = worker; }))
    .catch(() =>
      editor.fail(Error(t("app.offlineUnavailable"))),
    );
});
</script>
<template>
  <main :inert="!desktopBridgeReady" @focusin="hintFocus" @focusout="editing = ''">
    <header>
      <div class="brand">
        <img class="brand-icon" :src="brandIcon" alt="" width="32" height="32" />
        <strong>
          LEATHER
          <span>PATTERN</span>
          <span class="brand-subtitle">STUDIO</span>
        </strong>
      </div>
      <span class="document-name">
        <input
          v-model="draftName"
          class="filename-input"
          :aria-label="$t('app.projectFilename')"
          :title="$t('app.renameProject')"
          :disabled="!e.ready"
          :size="Math.max(12, draftName.length)"
          spellcheck="false"
          @focus="startRename"
          @keydown.enter.prevent="applyRename"
          @keydown.esc.prevent="cancelRename"
          @blur="finishRename()"
        />
        <span v-if="e.dirty"> •</span>
      </span>
      <HeaderActions
        :print-active="printActive"
        :native-saving="nativeSaving"
        :export-print="() => printWorkspace?.openExport()"
      />
    </header>
    <div v-if="isTauri() && desktopUpdates.url.value" class="notice" role="status">
      <span>{{ desktopUpdates.message.value }}</span>
      <button @click="openExternal(desktopUpdates.url.value)">{{ $t("app.openGitHubRelease") }}</button>
    </div>
    <PrintWorkspace
      ref="printWorkspace"
      v-model:left="left"
      v-model:panel="panel"
      v-model:bottom="bottom"
      @active="printActive = $event"
    />
    <section v-show="!printActive" class="workspace">
      <ToolRail v-if="left" :aria-label="$t('app.drawingTools')">
        <template v-for="id in railItems" :key="id">
          <div v-if="railDividers[id]" class="rail-divider" role="separator" :aria-label="railDividers[id]" />
          <div v-else-if="id === 'divider:history'" class="rail-divider" />
          <RailButton v-else-if="id === 'stitch-line'" shortcut="I" :title="$t('app.stitchLineTitle')" :aria-label="$t('app.stitchLine')" aria-keyshortcuts="i" :aria-pressed="e.stitchMode" :disabled="!e.ready || !e.canStitch" @click="editor.activateStitch()">
            <span class="tool-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path :d="stitchLineIcon" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
          </RailButton>
          <ImageImport v-else-if="id === 'image-import'" v-model:review-open="importReviewOpen" />
          <RailHistoryButtons v-else-if="id === 'history'" :fit="() => editor.fit()" :fit-disabled="!e.ready" />
          <FavoriteToolButton v-else-if="isPluginKey(id)" :id="id" />
          <ToolButton v-else :tool="railTool(id)!" />
        </template>
      </ToolRail>
      <div :class="`viewport tool-${e.tool}`">
        <TransformToolbox />
        <ConstructionMeasurements />
        <EdgeTabs
          v-model:left="left"
          v-model:panel="panel"
          v-model:bottom="bottom"
          :before-panel-toggle="() => editor.finishProperty()"
        />
        <Viewport />
        <div v-if="!e.ready" class="loading">{{ e.message }}</div>
      </div>
      <aside v-if="panel" :aria-label="$t('app.sidebar')">
        <template v-for="id in sections" :key="id">
          <section v-if="id === 'objects'" class="sidebar-section" :aria-label="$t('app.modelObjects')">
            <ObjectPanel />
          </section>
          <PluginPanel v-else-if="pluginPanel(id)" :entry="pluginPanel(id)!" />
          <PanelSection v-else-if="id === 'properties' && e.active.length" class="sidebar-section" section-key="properties" :title="$t('app.properties')">
            <p class="selection-summary">{{ e.active.length === 1 ? $t(`kinds.${e.active[0].kind}`) : $t("app.objectsSelected", { n: e.active.length }) }}</p>
            <Inspector />
          </PanelSection>
          <PanelSection v-else-if="id === 'help'" class="inspector-hint" section-key="help" :title="$t('app.toolHelp')">
            <p>{{ hint.action }}</p>
            <dl>
              <template v-for="control in hint.controls" :key="control.id"
                ><dt>{{ control.gesture }}</dt>
                <dd>{{ control.action }}</dd></template
              >
            </dl>
          </PanelSection>
        </template>
      </aside>
    </section>
    <div v-if="e.diskChange" class="notice disk-change" role="status">
      <span v-if="e.diskChange === 'missing'">
        {{ $t("app.fileMissing", { name: e.name }) }}
      </span>
      <span v-else-if="e.dirty">{{ $t("app.fileChangedDirty", { name: e.name }) }}</span>
      <span v-else>{{ $t("app.fileChanged", { name: e.name }) }}</span>
      <button v-if="e.diskChange === 'changed'" :disabled="e.fileBusy" @click="editor.reloadFromDisk()">{{ $t("common.reload") }}</button>
    </div>
    <SaveConflictDialog v-if="isTauri()" />
    <div v-if="e.restore" class="notice" role="status">
      <span>
        {{ $t("app.recoverProject", { time: new Date(e.restore.time).toLocaleString() }) }}
      </span>
      <button @click="editor.restoreProject()">{{ $t("app.restore") }}</button>
      <button
        @click="
          editor.restore = undefined;
          editor.notify();
        "
      >
        {{ $t("app.dismiss") }}
      </button>
    </div>
    <div v-if="pluginsPaused" class="notice" role="status">
      <span>{{ $t(`plugins.paused.${pluginsPaused}`) }}</span>
      <button @click="pluginHost.resume()">{{ $t("plugins.resume") }}</button>
      <button @click="pluginManagerOpen = true">{{ $t("plugins.manage") }}</button>
    </div>
    <PluginManager />
    <div v-if="update" class="notice">
      <span>{{ $t("app.updateReady") }}</span>
      <button @click="reload">{{ $t("common.reload") }}</button>
    </div>
    <AppFooter v-if="bottom && !printActive" :print-active="false" canvas=".workspace > .viewport">
      <StatusBar />
      <span v-if="e.measurementObjectsHidden" class="measurements-hidden-notice" role="status">
        {{ $t("app.measurementsHidden") }}
        <button type="button" :title="$t('app.showMeasurementsTitle')" aria-keyshortcuts="Shift+M" @click="editor.toggleMeasurementObjects()">{{ $t("app.showMeasurements") }}</button>
      </span>
      <div class="center-settings">
        <SnapToggles v-model:grid="gridSnap" v-model:objects="objectSnap" />
        <Variables />
        <Settings />
      </div>
      <StatusBar coordinates />
    </AppFooter>
  </main>
</template>
