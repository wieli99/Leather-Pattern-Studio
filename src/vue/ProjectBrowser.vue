<script setup lang="ts">
/** Desktop project browser listing the projects folder; Open shows it when a folder is set. */
import { computed, nextTick, ref } from "vue";
import { errorText } from "../i18n";
import { editor } from "../editor/instance";
import { listProjects, useProjectsFolder, type ProjectEntry } from "../projectsFolder";
const folder = useProjectsFolder();
const dialog = ref<HTMLDialogElement>(), filter = ref<HTMLInputElement>();
const entries = ref<ProjectEntry[]>([]), truncated = ref(false), loading = ref(false), error = ref(""), query = ref("");
let request = 0;
const shown = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return entries.value.filter(entry => words.every(word => entry.path.toLowerCase().includes(word)));
});
async function load() {
  const id = ++request;
  loading.value = true;
  error.value = "";
  try {
    const list = await listProjects();
    if (id !== request) return;
    entries.value = list.entries;
    truncated.value = list.truncated;
  } catch (e) {
    if (id !== request) return;
    entries.value = [];
    truncated.value = false;
    error.value = errorText(e);
  } finally {
    if (id === request) loading.value = false;
  }
}
/** Opens with an empty list, so nothing from an earlier listing can be chosen while loading. */
async function open() {
  request++;
  query.value = "";
  entries.value = [];
  truncated.value = false;
  error.value = "";
  loading.value = true;
  dialog.value?.showModal();
  await nextTick();
  filter.value?.focus();
  await folder.refresh();
  await load();
}
defineExpose({ open });
function close() {
  request++;
  dialog.value?.close();
}
function choose(entry: ProjectEntry | undefined) {
  if (!entry) return;
  close();
  void editor.openFromFolder(entry.path);
}
function browse() {
  close();
  void editor.open();
}
async function chooseFolder() {
  await folder.choose();
  await load();
}
function displayName(name: string) {
  return name.replace(/\.leather(?:\.json)?$/i, "");
}
function modified(time: number | null) {
  return time === null ? "" : new Date(time).toLocaleString();
}
</script>
<template>
  <dialog ref="dialog" class="project-browser" :aria-label="$t('projects.title')" @close="request++">
    <h2>{{ $t("projects.title") }}</h2>
    <p v-if="folder.status.value" class="project-browser-folder" :title="folder.status.value.path">
      {{ folder.status.value.path }}
    </p>
    <input
      ref="filter"
      v-model="query"
      type="search"
      :aria-label="$t('projects.filter')"
      :placeholder="$t('projects.filter')"
      @keydown.enter.prevent="loading || choose(shown[0])"
    />
    <p v-if="loading && !entries.length" role="status">{{ $t("projects.loading") }}</p>
    <p v-else-if="error" role="status">{{ error }}</p>
    <p v-else-if="!entries.length" role="status">{{ $t("projects.empty") }}</p>
    <p v-else-if="!shown.length" role="status">{{ $t("projects.noMatch", { query: query.trim() }) }}</p>
    <ul v-if="shown.length" class="project-list" :aria-label="$t('projects.list')">
      <li v-for="entry in shown" :key="entry.path">
        <button type="button" :title="entry.path" @click="choose(entry)">
          <span class="project-name">{{ displayName(entry.name) }}</span>
          <span class="project-meta">
            <template v-if="entry.folder">{{ $t("projects.folderAndDate", { folder: entry.folder, date: modified(entry.modified) }) }}</template><template v-else>{{ modified(entry.modified) }}</template>
          </span>
        </button>
      </li>
    </ul>
    <p v-if="truncated">{{ $t("projects.truncated") }}</p>
    <div class="project-browser-actions">
      <button type="button" @click="close">{{ $t("common.close") }}</button>
      <button type="button" @click="browse">{{ $t("projects.otherLocation") }}</button>
      <button v-if="error" type="button" :disabled="folder.busy.value" @click="chooseFolder">{{ $t("projects.chooseFolder") }}</button>
      <button v-else type="button" :disabled="loading" @click="load">{{ $t("common.refresh") }}</button>
    </div>
  </dialog>
</template>
<style scoped>
dialog {
  max-width: 560px;
  width: calc(100vw - 32px);
  max-height: 85vh;
  display: none;
  flex-direction: column;
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 24px;
  font: inherit;
}
dialog[open] { display: flex; }
dialog::backdrop { background: #0008; }
h2 { margin: 0 0 6px; font-size: 18px; }
p { color: var(--muted); line-height: 1.5; margin: 10px 0; }
.project-browser-folder { margin: 0 0 12px; font-size: 12px; overflow-wrap: anywhere; }
input[type="search"] {
  width: 100%;
  box-sizing: border-box;
  background: var(--input);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 7px;
}
.project-list { list-style: none; margin: 12px 0 0; padding: 0; overflow: auto; min-height: 0; flex: 1; }
.project-list button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  width: 100%;
  text-align: left;
  background: transparent;
  border-radius: 6px;
  padding: 8px 10px;
}
.project-list button:hover, .project-list button:focus-visible { background: var(--button); }
.project-name { color: var(--text); overflow-wrap: anywhere; }
.project-meta { color: var(--muted); font-size: 12px; overflow-wrap: anywhere; }
.project-browser-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
</style>
