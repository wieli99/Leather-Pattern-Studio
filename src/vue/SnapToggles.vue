<script setup lang="ts">
/** The Grid snap and Object snap checkboxes of the Model and Print status bars. */
const grid = defineModel<boolean>("grid", { required: true });
const objects = defineModel<boolean>("objects", { required: true });
</script>
<template>
  <label><input v-model="grid" type="checkbox" />{{ $t("snap.gridSnap") }}</label>
  <label :title="$t('snap.objectSnapTitle')"
    ><input v-model="objects" type="checkbox" />{{ $t("snap.objectSnap") }}</label
  >
</template>
