<script setup lang="ts">
/** Renders parsed changelog text: plain, bold and code segments, without HTML injection. */
import type { InlineSegment } from "../releaseNotes";
defineProps<{ segments: InlineSegment[] }>();
</script>
<template><template v-for="(part, i) in segments" :key="i"><code v-if="part.code">{{ part.text }}</code><strong v-else-if="part.strong">{{ part.text }}</strong><template v-else>{{ part.text }}</template></template></template>
