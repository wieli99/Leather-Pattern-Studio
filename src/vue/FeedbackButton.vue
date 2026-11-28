<script setup lang="ts">
/** Footer icon that opens GitHub Discussions for ideas and general feedback. */
import { openExternal } from "../platform";
import { feedbackUrl } from "./feedback";
</script>
<template>
  <button class="feedback-icon-button" aria-label="Feedback" title="Share feedback on GitHub (opens in a new tab)" @click="openExternal(feedbackUrl)">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 5h16v11H10l-5 4v-4H4z" />
    </svg>
  </button>
</template>
<style scoped>
.feedback-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  padding: 4px;
  background: transparent;
  color: var(--muted);
}
.feedback-icon-button:hover { background: var(--button); color: var(--text); }
.feedback-icon-button:focus-visible { outline-color: var(--accent); }
svg { display: block; }
</style>
