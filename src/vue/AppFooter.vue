<script setup lang="ts">
/**
 * Status bar shared by both workspaces. Each workspace supplies its own status, `.center-settings`
 * and readouts; the version, bug report and feedback buttons always end the bar.
 *
 * The centered settings line up with the canvas, not the window, so they share an axis with the
 * status-bar edge tab and floating toolbars above them. The status text yields the room to their left.
 */
import { nextTick, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";
import FooterLinks from "./FooterLinks.vue";
const props = defineProps<{ printActive: boolean; canvas: string }>();
const footer = ref<HTMLElement>();
const gap = 22;
let observer: ResizeObserver | undefined;
let observed: Element[] = [];

function align() {
  const root = footer.value, canvas = document.querySelector(props.canvas);
  if (!root || !canvas) return;
  const bar = root.getBoundingClientRect(), view = canvas.getBoundingClientRect();
  const center = view.left + view.width / 2 - bar.left;
  root.style.setProperty("--center-x", `${center}px`);
  root.style.setProperty("--center-shift", `${center - bar.width / 2}px`);
  const group = root.querySelector(".center-settings"), status = root.querySelector(".status-message");
  if (!group || !status) return;
  const notice = root.querySelector(".measurements-hidden-notice");
  const start = center - group.getBoundingClientRect().width / 2;
  const room = start - (status.getBoundingClientRect().left - bar.left) - gap - (notice ? notice.getBoundingClientRect().width + gap : 0);
  root.style.setProperty("--status-max", `${Math.max(0, room)}px`);
  watch();
}

/** Re-aligns when the canvas, bar, centered group or notice change size. */
function watch() {
  const root = footer.value, canvas = document.querySelector(props.canvas);
  const targets = [root, canvas, root?.querySelector(".center-settings"), root?.querySelector(".measurements-hidden-notice")].filter((el): el is Element => !!el);
  if (targets.length === observed.length && targets.every((el, i) => el === observed[i])) return;
  observer?.disconnect();
  observed = targets;
  observer = new ResizeObserver(() => align());
  for (const el of targets) observer.observe(el);
}

onMounted(() => void nextTick(align));
onUpdated(align);
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <footer ref="footer">
    <slot />
    <FooterLinks :print-active="printActive" />
  </footer>
</template>
