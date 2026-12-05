<script setup lang="ts">
/** Asks how to continue when a desktop save would overwrite a changed file or replace another one. */
import { computed, ref, watch } from "vue";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
const e = useEditor();
const dialog = ref<HTMLDialogElement>();
const conflict = computed(() => e.value.saveConflict);
watch(conflict, value => {
  const element = dialog.value;
  if (!element) return;
  if (value && !element.open) element.showModal();
  else if (!value && element.open) element.close();
}, { flush: "post" });
type Choice = Parameters<typeof editor.resolveSaveConflict>[0];
function choose(choice: Choice) {
  void editor.resolveSaveConflict(choice);
}
/** Escape and other native closes cancel the save. */
function closed() {
  if (editor.saveConflict) choose("cancel");
}
</script>
<template>
  <dialog ref="dialog" class="save-conflict" aria-labelledby="save-conflict-title" @close="closed">
    <template v-if="conflict?.reason === 'changed'">
      <h2 id="save-conflict-title">File changed on disk</h2>
      <p>
        <strong>{{ conflict.name }}</strong> was changed outside Leather Pattern Studio after you opened or last saved
        it, for example by a sync service on another device. Choose which version to keep.
      </p>
      <div class="save-conflict-actions">
        <button type="button" :disabled="e.fileBusy" @click="choose('copy')">Keep both (save a copy)</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('overwrite')">Overwrite with my version</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('reload')">Reload from disk</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('cancel')">Cancel</button>
      </div>
    </template>
    <template v-else-if="conflict?.reason === 'missing'">
      <h2 id="save-conflict-title">File no longer on disk</h2>
      <p>
        <strong>{{ conflict.name }}</strong> was moved or deleted after you opened or last saved it, possibly by a
        sync service.
      </p>
      <div class="save-conflict-actions">
        <button type="button" :disabled="e.fileBusy" @click="choose('overwrite')">Save it again here</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('elsewhere')">Save as…</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('cancel')">Cancel</button>
      </div>
    </template>
    <template v-else-if="conflict?.reason === 'exists'">
      <h2 id="save-conflict-title">File already exists</h2>
      <p>
        <strong>{{ conflict.name }}</strong> already exists in the projects folder. Replace it, save somewhere else, or
        cancel and rename the project.
      </p>
      <div class="save-conflict-actions">
        <button type="button" :disabled="e.fileBusy" @click="choose('overwrite')">Replace it</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('elsewhere')">Save as…</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('cancel')">Cancel</button>
      </div>
    </template>
  </dialog>
</template>
<style scoped>
dialog {
  max-width: 520px;
  width: calc(100vw - 32px);
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 26px;
  font: inherit;
}
dialog::backdrop { background: #0008; }
h2 { margin: 0 0 14px; font-size: 18px; }
p { color: var(--muted); line-height: 1.5; margin: 0; overflow-wrap: anywhere; }
strong { color: var(--text); font-weight: 600; }
.save-conflict-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 22px; }
</style>
