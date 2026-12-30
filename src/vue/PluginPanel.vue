<script setup lang="ts">
/** A sidebar section whose content a plugin draws. */
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { PluginPanel } from "../plugins/api";
import type { Entry } from "../plugins/registry";
import PanelSection from "./PanelSection.vue";
const props = defineProps<{ entry: Entry<PluginPanel> }>();
const content = ref<HTMLElement>();
let clear = () => {};
function draw() {
  const { item, guard } = props.entry;
  const cleanup: unknown = guard(() => item.render(content.value!));
  clear = () => { if (typeof cleanup === "function") guard(() => cleanup()); };
}
onMounted(draw);
// A plugin can replace its panel by another one with the same id.
watch(() => props.entry, () => {
  clear();
  content.value!.replaceChildren();
  draw();
}, { flush: "post" });
onBeforeUnmount(() => clear());
</script>
<template>
  <PanelSection class="sidebar-section" :section-key="`plugin-${entry.key}`" :title="entry.item.title">
    <div ref="content" class="plugin-panel" />
  </PanelSection>
</template>
