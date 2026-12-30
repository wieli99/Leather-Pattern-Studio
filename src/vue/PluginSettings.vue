<script setup lang="ts">
/** Settings section that opens the plugin manager. */
import { pluginHost } from "../plugins/host";
import { pluginManagerOpen } from "./pluginManager";
const { plugins } = pluginHost;
</script>
<template>
  <section class="plugin-settings" :aria-label="$t('plugins.title')">
    <span>{{ $t("plugins.title") }}</span>
    <div class="plugin-settings-row">
      <span class="plugin-count">{{ plugins.length ? $t("plugins.count", { n: plugins.length }, plugins.length) : $t("plugins.noneShort") }}</span>
      <button type="button" aria-haspopup="dialog" @click="pluginManagerOpen = true">{{ $t("plugins.manage") }}</button>
    </div>
  </section>
</template>
<style scoped>
.plugin-settings { border-top: 1px solid var(--border); padding: 10px 0; display: flex; flex-direction: column; gap: 6px; }
.plugin-settings-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.plugin-count { color: var(--muted); }
</style>
