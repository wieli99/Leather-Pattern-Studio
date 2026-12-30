<script setup lang="ts">
import { computed, ref, shallowReactive, watchEffect, onMounted, onUnmounted, nextTick } from "vue";
import { isTauri, openExternal } from "../platform";
import { invoke } from "@tauri-apps/api/core";
import MarkdownIt from "markdown-it";
import { i18n, t } from "../i18n";
import { languageStorageKey, readPreference, resolveLanguage, type Language } from "../i18n/language";
const md = new MarkdownIt({ html: false, linkify: false });
/** English articles: always bundled, the fallback for untranslated articles and the source of section ids. */
const english = import.meta.glob("../../docs/manual/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
/** Translated articles in `docs/manual/<language>/`, loaded when their language is shown. */
const translationSources = import.meta.glob("../../docs/manual/*/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;
const translations = shallowReactive(new Map<Language, Map<string, string>>());
const fileId = (path: string) => path.split("/").pop()!.replace(".md", "");
const sectionTitles = (content: string) => [...content.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
const order = [
  "home",
  "getting-started",
  "workspace",
  "drawing",
  "selection",
  "measurements",
  "transforms",
  "stitching",
  "text",
  "indicators",
  "printing",
  "shortcuts",
  "files",
  "plugins",
  "troubleshooting",
];
const articles = Object.entries(english)
  .map(([path, content]) => ({
    id: fileId(path),
    content,
    // Translations keep the English section ids, so links from the editor and bookmarks work in every language.
    sectionIds: sectionTitles(content).map(slug),
  }))
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
/** The language whose articles are shown: the editor's language once its articles have loaded. */
const language = ref<Language>("en");
const pages = computed(() =>
  articles.map((article) => {
    const translated = translations.get(language.value)?.get(article.id);
    const content = translated ?? article.content;
    return {
      id: article.id,
      lang: translated === undefined ? "en" : language.value,
      title: content.split("\n")[0].replace(/^# /, ""),
      content,
      sectionIds: article.sectionIds,
    };
  }),
);
const route = ref(location.hash.slice(1) || "home"),
  query = ref(""),
  ready = ref(false);
const page = computed(() =>
  pages.value.find((p) => p.id === route.value.split("/")[0]),
);
const results = computed(() =>
  pages.value.filter((p) =>
    (p.title + " " + p.content)
      .toLowerCase()
      .includes(query.value.toLowerCase()),
  ),
);
const headings = computed(() =>
  sectionTitles(page.value?.content ?? "").map((title, index) => ({
    title,
    id: page.value?.sectionIds[index] ?? slug(title),
  })),
);
function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
type RenderEnv = { sectionIds: string[]; section: number };
md.renderer.rules.heading_open = (tokens, i, options, env, self) => {
  const title = tokens[i + 1]?.content ?? "";
  const sections = env as RenderEnv | undefined;
  const id = tokens[i].tag === "h2" && sections ? sections.sectionIds[sections.section++] : undefined;
  tokens[i].attrSet("id", id ?? slug(title));
  return self.renderToken(tokens, i, options);
};
const render = (p: { content: string; sectionIds: string[] }) =>
  md.render(p.content, { sectionIds: p.sectionIds, section: 0 } satisfies RenderEnv);
async function loadTranslation(wanted: Language) {
  if (wanted === "en" || translations.has(wanted)) return;
  const sources = Object.entries(translationSources).filter(([path]) => path.split("/").at(-2) === wanted);
  const loaded = await Promise.all(sources.map(async ([path, load]) => [fileId(path), await load()] as const));
  translations.set(wanted, new Map(loaded));
}
/** Shows the language chosen in the editor; articles without a translation stay English. */
async function applyLanguage() {
  const wanted = resolveLanguage(readPreference());
  // If loading fails, untranslated articles fall back to English.
  await loadTranslation(wanted).catch(() => undefined);
  if (resolveLanguage(readPreference()) !== wanted) return;
  language.value = wanted;
  i18n.global.locale.value = wanted;
  document.documentElement.lang = wanted;
}
function followLanguage(event: Event) {
  if (event instanceof StorageEvent && event.key !== languageStorageKey && event.key !== null) return;
  void applyLanguage();
}
watchEffect(() => {
  if (ready.value)
    document.title = t("manual.documentTitle", { page: page.value?.title ?? t("manual.pageNotFound") });
});
async function navigate() {
  route.value = location.hash.slice(1) || "home";
  query.value = "";
  await nextTick();
  const section = route.value.split("/")[1];
  // Preserve bookmarks from before the outline tool was renamed to Join.
  const anchor = page.value?.id === "transforms" && section === "merge" ? "join" : section;
  if (anchor) {
    const requestedRoute = route.value;
    // Illustration loading changes section positions on direct bookmarked visits.
    await Promise.all([...document.querySelectorAll<HTMLImageElement>("article img")].map(img => img.decode().catch(() => undefined)));
    if (route.value === requestedRoute) document.getElementById(anchor)?.scrollIntoView();
  }
  else document.querySelector<HTMLElement>("article")?.focus();
}
onMounted(async () => {
  const click = (event: MouseEvent) => {
    if (!isTauri()) return;
    const anchor = (event.target as Element)?.closest?.("a");
    if (!anchor) return;
    if (anchor.pathname === "/" && !anchor.hash) { event.preventDefault(); void invoke("focus_editor"); }
    else if (/^https?:/.test(anchor.href) && anchor.origin !== location.origin) { event.preventDefault(); void openExternal(anchor.href); }
  };
  document.addEventListener("click", click);
  onUnmounted(() => document.removeEventListener("click", click));
  window.addEventListener("hashchange", navigate);
  window.addEventListener("storage", followLanguage);
  window.addEventListener("languagechange", followLanguage);
  await applyLanguage();
  ready.value = true;
  void navigate();
  if (!isTauri() && import.meta.env.PROD && "serviceWorker" in navigator)
    void navigator.serviceWorker.register("/sw.js");
});
onUnmounted(() => {
  window.removeEventListener("hashchange", navigate);
  window.removeEventListener("storage", followLanguage);
  window.removeEventListener("languagechange", followLanguage);
});
</script>
<template>
  <header>
    <a href="#home">{{ $t("manual.banner") }}</a
    ><a href="/" target="_blank" rel="noopener">{{ $t("manual.openEditor") }}</a>
  </header>
  <div class="layout">
    <aside>
      <label>{{ $t("manual.search") }}<input v-model="query" type="search" /></label>
      <nav :aria-label="$t('manual.articles')">
        <a
          v-for="p in pages"
          :key="p.id"
          :href="`#${p.id}`"
          :aria-current="page?.id === p.id ? 'page' : undefined"
          >{{ p.title }}</a
        >
      </nav>
    </aside>
    <main v-if="ready">
      <section v-if="query" :aria-label="$t('manual.searchResults')">
        <h1>{{ $t("manual.searchResults") }}</h1>
        <p v-if="!results.length">{{ $t("manual.noResults") }}</p>
        <div v-for="p in results" :key="p.id">
          <h2>
            <a :href="`#${p.id}`">{{ p.title }}</a>
          </h2>
          <p>{{ p.content.replace(/[#*|]/g, "").slice(0, 180) }}…</p>
        </div>
      </section>
      <template v-else
        ><nav v-if="headings.length" :aria-label="$t('manual.onThisPage')">
          <a v-for="h in headings" :key="h.id" :href="`#${page?.id}/${h.id}`">{{
            h.title
          }}</a>
        </nav>
        <article tabindex="-1" :lang="page?.lang">
          <div v-if="page" v-html="render(page)" />
          <template v-else
            ><h1>{{ $t("manual.pageNotFound") }}</h1>
            <a href="#home">{{ $t("manual.home") }}</a></template
          >
        </article></template
      >
    </main>
  </div>
</template>
