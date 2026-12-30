<script setup lang="ts">
/**
 * Project actions in the header. The compact layout keeps Save visible and moves the rest into a
 * More menu, built from the same action list as the inline buttons.
 */
import { computed, ref } from "vue";
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "reka-ui";
import { editor } from "../editor/instance";
import { useEditor } from "./useEditor";
import BugReport from "./BugReport.vue";
import ReleaseNotes from "./ReleaseNotes.vue";
import ProjectBrowser from "./ProjectBrowser.vue";
import PluginMenu from "./PluginMenu.vue";
import { usePluginFileActions } from "./usePluginFileActions";
import { arranged } from "../plugins/registry";
import { isTauri, openExternal } from "../platform";
import { useProjectsFolder } from "../projectsFolder";
import { feedbackUrl } from "./feedback";
import { t } from "../i18n";
const props = defineProps<{ printActive: boolean; nativeSaving: boolean; exportPrint: () => unknown }>();
const e = useEditor();
const bugReport = ref<InstanceType<typeof BugReport>>();
const releaseNotes = ref<InstanceType<typeof ReleaseNotes>>();
const projectBrowser = ref<InstanceType<typeof ProjectBrowser>>();
const projectsFolder = useProjectsFolder();
/** With a desktop projects folder, Open lists its projects; otherwise it shows the Open dialog. */
function openProject() {
  if (isTauri() && projectsFolder.status.value && projectBrowser.value) projectBrowser.value.open();
  else void editor.open();
}
interface Action { id: string; label: string; title?: string; run: () => unknown }
const pluginActions = usePluginFileActions();
const builtIn = computed<Action[]>(() => [
  { id: "new", label: t("header.new"), run: () => editor.newProject() },
  { id: "open", label: t("header.open"), run: openProject },
  { id: "save", label: t("header.save"), title: t("header.saveTitle"), run: () => editor.save() },
  ...(isTauri() ? [{ id: "save-to", label: t("header.saveTo"), title: t("header.saveToTitle"), run: () => editor.saveTo() }] : []),
  ...(props.printActive ? [{ id: "export", label: t("header.export"), run: props.exportPrint }] : []),
]);
const actions = computed(() => arranged("header", builtIn.value.map((action) => action.id)).map((id) => builtIn.value.find((action) => action.id === id)!));
const menuActions = computed(() => actions.value.filter((action) => action.id !== "save"));
</script>
<template>
  <div class="header-actions" :title="nativeSaving ? undefined : $t('header.browserSavingHint')">
    <button
      v-for="action in actions"
      :key="action.id"
      :class="`header-${action.id}`"
      :disabled="!e.ready"
      :title="action.title"
      @click="action.run()"
    >
      {{ action.label }}
    </button>
    <PluginMenu />
    <BugReport ref="bugReport" :print-active="printActive" headless />
    <!-- The header stays visible in every layout, so this instance announces new versions. -->
    <ReleaseNotes ref="releaseNotes" headless announce />
    <ProjectBrowser v-if="isTauri()" ref="projectBrowser" />
    <a
      class="help-link"
      href="/manual/index.html"
      target="_blank"
      rel="noopener"
      :aria-label="$t('header.help')"
      :title="$t('header.helpTitle')"
      >?</a
    >
    <DropdownMenuRoot :modal="false">
      <DropdownMenuTrigger class="header-more" :aria-label="$t('header.moreActions')" :title="$t('header.moreActions')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent class="object-context-menu header-menu" align="end" :side-offset="6" :collision-padding="8">
          <DropdownMenuItem
            v-for="action in menuActions"
            :key="action.id"
            :disabled="!e.ready"
            @select="action.run()"
          >
            {{ action.label }}
          </DropdownMenuItem>
          <DropdownMenuItem v-for="action in pluginActions" :key="action.id" :disabled="action.disabled" @select="action.run()">
            {{ action.label }}
          </DropdownMenuItem>
          <DropdownMenuSeparator class="menu-separator" />
          <DropdownMenuItem @select="bugReport?.open()">{{ $t("header.reportBug") }}</DropdownMenuItem>
          <DropdownMenuItem @select="openExternal(feedbackUrl)">{{ $t("header.feedback") }}</DropdownMenuItem>
          <DropdownMenuItem @select="releaseNotes?.open()">{{ $t("header.whatsNew") }}</DropdownMenuItem>
          <DropdownMenuItem as-child>
            <a href="/manual/index.html" target="_blank" rel="noopener">{{ $t("header.userManual") }}</a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenuRoot>
  </div>
</template>
