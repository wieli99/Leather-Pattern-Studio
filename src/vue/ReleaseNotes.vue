<script setup lang="ts">
/**
 * Status-bar version that opens a short "What's new" summary: the release's version, date, saved-project
 * format note and first few changes, illustrated by manual screenshots where the changelog names them,
 * with a link to the full changelog on GitHub. `headless` renders only the dialog, for the compact
 * header menu, which calls `open`. Exactly one instance sets `announce`, so the notes open by themselves on the first start of a new version.
 */
import { onMounted, ref, useId } from "vue";
import changelog from "../../CHANGELOG.md?raw";
import { openExternal } from "../platform";
import { changelogLink, formatReleaseDate, imageUrl, notesFor, parseChangelog, shouldAnnounce, type ImageFocus } from "../releaseNotes";
import InlineText from "./InlineText.vue";

const props = defineProps<{ headless?: boolean; announce?: boolean }>();
const shown = 5;
const appVersion = __APP_VERSION__;
const { notes, exact } = notesFor(parseChangelog(changelog), appVersion);
const more = Math.max(0, (notes?.changes.length ?? 0) - shown);
/**
 * Places a focused screenshot in its 16:10 frame: cropped and magnified so that the focus point stays
 * at the same relative position, which keeps the crop inside the image.
 */
function shotStyle(focus?: ImageFocus) {
  if (!focus) return undefined;
  const size = focus.zoom * 100, shift = (focus.zoom - 1) * 100;
  return {
    width: `${size}%`, height: `${size}%`, left: `${-shift * focus.x}%`, top: `${-shift * focus.y}%`,
    objectPosition: `${focus.x * 100}% ${focus.y * 100}%`,
  };
}
const dialog = ref<HTMLDialogElement>();
const titleId = useId();
// Screenshots load only while the dialog is open: a closed dialog never loads lazy images,
// so they would stay undecoded and cost a download on every start.
const isOpen = ref(false);
function open() { isOpen.value = true; dialog.value?.showModal(); }
defineExpose({ open });
onMounted(() => { if (props.announce && shouldAnnounce(appVersion, exact)) open(); });
</script>
<template>
  <button v-if="!headless" class="app-version" :aria-label="$t('releaseNotes.buttonLabel', { version: appVersion })" :title="$t('releaseNotes.buttonTitle')" aria-haspopup="dialog" @click="open">v{{ appVersion }}</button>
  <dialog ref="dialog" class="release-notes" :aria-labelledby="titleId" @close="isOpen = false">
    <h2 :id="titleId" tabindex="-1" autofocus>{{ $t("releaseNotes.title") }} <span>v{{ appVersion }}<template v-if="notes && exact && notes.date"> · <time :datetime="notes.date">{{ formatReleaseDate(notes.date) }}</time></template></span></h2>
    <p v-if="!notes" class="release-note">{{ $t("releaseNotes.none") }}</p>
    <template v-else>
      <p v-if="!exact" class="release-note">
        <i18n-t v-if="notes.date" keypath="releaseNotes.notInChangelogDated" scope="global">
          <template #version>{{ notes.version }}</template>
          <template #date><time :datetime="notes.date">{{ formatReleaseDate(notes.date) }}</time></template>
        </i18n-t>
        <template v-else>{{ $t("releaseNotes.notInChangelog", { version: notes.version }) }}</template>
      </p>
      <ul class="release-changes">
        <li v-for="(change, index) in notes.changes.slice(0, shown)" :key="index">
          <strong v-if="change.title">{{ change.title }}</strong>
          <span :class="{ described: change.title }"><InlineText :segments="change.body" /></span>
          <span v-if="isOpen && change.image && imageUrl(change.image)" class="release-shot" :class="{ focused: change.image.focus }">
            <img :src="imageUrl(change.image)" :alt="change.image.alt" :style="shotStyle(change.image.focus)" />
          </span>
        </li>
        <li v-if="more" class="release-more">{{ $t("releaseNotes.more", { n: more }, more) }}</li>
      </ul>
      <p v-if="exact && notes.format" class="release-format">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>
        <span><InlineText :segments="notes.format" /></span>
      </p>
    </template>
    <div class="release-actions">
      <button @click="dialog?.close()">{{ $t("common.close") }}</button>
      <button :title="$t('releaseNotes.fullChangelogTitle')" @click="openExternal(changelogLink(notes))">{{ $t("releaseNotes.fullChangelog") }}</button>
    </div>
  </dialog>
</template>
<style scoped>
/* The hover padding extends outside the text so the status bar keeps its layout. */
.app-version {
  margin: 0 0 0 -6px;
  border: 0;
  padding: 0 6px;
  height: 24px;
  line-height: 24px;
  white-space: nowrap;
  background: transparent;
  color: inherit;
  font: inherit;
}
.app-version:hover { background: var(--button); color: var(--text); }
.app-version:focus-visible { outline-color: var(--accent); }
dialog {
  max-width: 540px;
  width: calc(100vw - 32px);
  max-height: 90vh;
  overflow: auto;
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 30px;
  font: inherit;
  /* The status bar's small type is for readouts; notes use the editor's body size. */
  font-size: 1rem;
  text-align: left;
  white-space: normal;
}
dialog::backdrop { background: #0008; }
h2 span { font-weight: 400; letter-spacing: 0; }
.release-note { color: var(--muted); line-height: 1.5; margin: 0 0 14px; }
.release-changes {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1.5;
}
.release-changes li {
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--input);
}
.release-changes li.release-more { padding: 2px 0 0; border: 0; background: none; }
.release-changes strong { color: var(--text); }
.release-changes .described { display: block; margin-top: 2px; color: var(--muted); font-size: 12px; }
.release-changes :deep(code) { font-size: 0.95em; }
/* Screenshots show whole, or as a 16:10 crop around their focus point. */
.release-shot {
  position: relative;
  display: block;
  margin-top: 10px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 6px;
}
.release-shot img { display: block; width: 100%; height: auto; }
.release-shot.focused { aspect-ratio: 16 / 10; }
.release-shot.focused img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
h2:focus { outline: none; }
.release-more { color: var(--muted); font-size: 12px; }
.release-format {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}
.release-format svg { flex-shrink: 0; margin-top: 2px; }
.release-format :deep(strong) { color: var(--text); }
.release-actions { display: flex; justify-content: flex-start; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
</style>
