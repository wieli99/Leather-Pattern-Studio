<script setup lang="ts">
/** Trailing status-bar cluster shared by both workspaces: version, bug report and feedback. */
import BugReport from "./BugReport.vue";
import FeedbackButton from "./FeedbackButton.vue";
defineProps<{ printActive: boolean }>();
const appVersion = __APP_VERSION__;
</script>
<template>
  <span class="footer-links">
    <span class="app-version" title="Application version">v{{ appVersion }}</span>
    <BugReport :print-active="printActive" icon-only />
    <FeedbackButton />
  </span>
</template>
<style scoped>
.footer-links {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 4px;
}
.app-version {
  margin-right: 6px;
  white-space: nowrap;
}
</style>
