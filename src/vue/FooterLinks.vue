<script setup lang="ts">
/** Trailing status-bar cluster shared by both workspaces: version and release notes, bug report and feedback. */
import BugReport from "./BugReport.vue";
import FeedbackButton from "./FeedbackButton.vue";
import ReleaseNotes from "./ReleaseNotes.vue";
defineProps<{ printActive: boolean }>();
</script>
<template>
  <span class="footer-links">
    <ReleaseNotes />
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
</style>
