<script setup lang="ts">
import { useEditor } from "./useEditor";
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
} from "reka-ui";
const e = useEditor();
defineProps<{ label: string; values: readonly number[]; disabled: boolean }>();
const emit = defineEmits<{ choose: [number] }>();
</script>
<template>
  <DropdownMenuRoot :modal="false">
    <DropdownMenuTrigger
      class="preset-arrow"
      :disabled="disabled"
      :aria-label="$t('stitch.presets', { label })"
      >▾</DropdownMenuTrigger
    >
    <DropdownMenuPortal
      ><DropdownMenuContent
        class="tool-menu stitch-preset-menu"
        side="top"
        align="end"
        :side-offset="4"
        @keydown.enter.stop
        @keydown.esc.stop
      >
        <DropdownMenuItem
          v-for="value in values"
          :key="value"
          class="stitch-preset-item"
          @select="emit('choose', value)"
          >{{ e.units === 'mm' ? value.toFixed(2) : e.formatLength(value) }} {{ e.unitSymbol }}</DropdownMenuItem
        >
      </DropdownMenuContent></DropdownMenuPortal
    >
  </DropdownMenuRoot>
</template>

<style scoped>
:global(.tool-menu.stitch-preset-menu) {
  position: relative;
  z-index: 30;
  top: auto;
  left: auto;
  width: max-content;
  min-width: 135px;
}
:global(.stitch-preset-item) {
  padding: 8px 10px;
  border-radius: 4px;
  cursor: pointer;
  user-select: none;
}
:global(.stitch-preset-item[data-highlighted]) {
  background: color-mix(in srgb, var(--accent) 18%, var(--panel));
  outline: none;
}
.preset-arrow {
  border: 0;
  border-left: 1px solid var(--border);
  border-radius: 0;
  padding: 4px 7px;
  background: var(--panel);
  color: var(--text);
}
</style>
