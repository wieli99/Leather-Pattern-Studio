<script setup lang="ts">
/** Desktop-only Settings section for choosing the projects folder. */
import { useProjectsFolder } from "../projectsFolder";
const { status, busy, error, choose, clear } = useProjectsFolder();
</script>
<template>
  <section class="projects-folder" aria-label="Projects folder">
    <span class="projects-folder-title">Projects folder</span>
    <p v-if="status" class="projects-folder-path" :title="status.path">{{ status.path }}</p>
    <p v-else class="projects-folder-hint">Not set. Open and Save use file dialogs.</p>
    <p v-if="status && !status.available" class="projects-folder-warning" role="status">
      Folder unavailable. Reconnect its drive or choose it again.
    </p>
    <p v-if="error" class="projects-folder-warning" role="status">{{ error }}</p>
    <div class="projects-folder-buttons">
      <button type="button" :disabled="busy" @click="choose()">{{ status ? "Change…" : "Choose…" }}</button>
      <button v-if="status" type="button" :disabled="busy" @click="clear()">Clear</button>
    </div>
  </section>
</template>
<style scoped>
.projects-folder { border-top: 1px solid var(--border); padding: 12px 0 14px; display: flex; flex-direction: column; gap: 6px; }
p { margin: 0; line-height: 1.4; overflow-wrap: anywhere; font-size: 12px; }
.projects-folder-path, .projects-folder-warning { color: var(--text); }
.projects-folder-hint { color: var(--muted); }
.projects-folder-buttons { display: flex; gap: 6px; }
</style>
