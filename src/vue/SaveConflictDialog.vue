<script setup lang="ts">
/** Asks how to continue when a desktop save would overwrite a changed file or recreate a missing one. */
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
      <h2 id="save-conflict-title">{{ $t("saveConflict.changedTitle") }}</h2>
      <i18n-t tag="p" keypath="saveConflict.changed" scope="global">
        <template #name><strong>{{ conflict.name }}</strong></template>
      </i18n-t>
      <div class="save-conflict-actions">
        <button type="button" :disabled="e.fileBusy" @click="choose('copy')">{{ $t("saveConflict.keepBoth") }}</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('overwrite')">{{ $t("saveConflict.overwrite") }}</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('reload')">{{ $t("saveConflict.reload") }}</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('cancel')">{{ $t("common.cancel") }}</button>
      </div>
    </template>
    <template v-else-if="conflict?.reason === 'missing'">
      <h2 id="save-conflict-title">{{ $t("saveConflict.missingTitle") }}</h2>
      <i18n-t tag="p" keypath="saveConflict.missing" scope="global">
        <template #name><strong>{{ conflict.name }}</strong></template>
      </i18n-t>
      <div class="save-conflict-actions">
        <button type="button" :disabled="e.fileBusy" @click="choose('overwrite')">{{ $t("saveConflict.saveAgain") }}</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('elsewhere')">{{ $t("header.saveTo") }}</button>
        <button type="button" :disabled="e.fileBusy" @click="choose('cancel')">{{ $t("common.cancel") }}</button>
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
