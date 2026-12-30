<script setup lang="ts">
withDefaults(defineProps<{ active: boolean; multiple?: boolean }>(), {multiple:true});
</script>
<template>
  <small v-if="active && multiple">{{ $t("objectPicker.shiftClick") }}</small>
</template>
