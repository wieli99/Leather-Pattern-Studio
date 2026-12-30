<script setup lang="ts">
/** Desktop-only Settings section for choosing the projects folder. */
import { computed } from "vue";
import { useProjectsFolder } from "../projectsFolder";
const { status, busy, error, choose, clear } = useProjectsFolder();
/** Only the last folder name is shown; the full path is the tooltip. */
const shortName = computed(() => (status.value?.name ? `…/${status.value.name}` : status.value?.path ?? ""));
</script>
<template>
  <section class="projects-folder" :aria-label="$t('projectsFolder.title')">
    <span class="projects-folder-title">{{ $t("projectsFolder.title") }}</span>
    <div class="projects-folder-row">
      <span v-if="status" class="projects-folder-name" :title="status.path">{{ shortName }}</span>
      <span v-else class="projects-folder-name projects-folder-unset" :title="$t('projectsFolder.notSetTitle')">{{ $t("projectsFolder.notSet") }}</span>
      <button
        type="button"
        :disabled="busy"
        :aria-label="status ? $t('projectsFolder.change') : $t('projectsFolder.choose')"
        :title="status ? $t('projectsFolder.change') : $t('projectsFolder.choose')"
        @click="choose()"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z" />
          <path d="m14.5 5.5 3 3" />
        </svg>
      </button>
      <button
        v-if="status"
        type="button"
        :disabled="busy"
        :aria-label="$t('projectsFolder.clear')"
        :title="$t('projectsFolder.clearTitle')"
        @click="clear()"
      >
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
    <p v-if="status && !status.available" class="projects-folder-warning" role="status">
      {{ $t("projectsFolder.unavailable") }}
    </p>
    <p v-if="error" class="projects-folder-warning" role="status">{{ error }}</p>
  </section>
</template>
<style scoped>
.projects-folder { border-top: 1px solid var(--border); padding: 10px 0; display: flex; flex-direction: column; gap: 6px; }
.projects-folder-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.projects-folder-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text);
}
.projects-folder-unset { color: var(--muted); }
.projects-folder-row button { flex: none; display: grid; place-items: center; width: 26px; height: 26px; padding: 0; }
p { margin: 0; line-height: 1.4; overflow-wrap: anywhere; font-size: 12px; color: var(--text); }
</style>
