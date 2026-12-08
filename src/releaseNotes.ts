/**
 * Release notes shown in the editor, read from CHANGELOG.md at build time.
 *
 * The changelog is parsed instead of rendered: the editor shows only a release's metadata and its
 * first few changes, then links to the full changelog on GitHub.
 */

export const changelogUrl = "https://github.com/wieli99/Leather-Pattern-Studio/blob/main/CHANGELOG.md";

/** Inline text with the changelog's emphasis; links keep only their text. */
export type InlineSegment = { text: string; strong?: boolean; code?: boolean };

/** One change. A bullet that opens with `**Title:**` gets that title; the rest describes it. */
/**
 * A changelog image, as written: a repository path such as `public/manual/images/variables.png`. An
 * optional Markdown title `"focus 75% 60%"` (optionally `"focus 75% 60% zoom 2.5"`) shows a 16:10 crop
 * around that point instead of the whole image, magnified by `zoom` (1 to 4, default 2).
 */
export type ChangeImage = { path: string; alt: string; focus?: ImageFocus };
export type ImageFocus = { x: number; y: number; zoom: number };

const focusTitle = /^focus\s+(\d{1,3})%\s+(\d{1,3})%(?:\s+zoom\s+(\d+(?:\.\d+)?))?$/;
/** Reads a `focus X% Y% [zoom Z]` image title; anything else is rejected. */
export function parseFocus(title: string): ImageFocus | undefined {
  const match = focusTitle.exec(title.trim());
  if (!match) return undefined;
  const x = Number(match[1]), y = Number(match[2]), zoom = match[3] ? Number(match[3]) : 2;
  return x <= 100 && y <= 100 && zoom >= 1 && zoom <= 4 ? { x: x / 100, y: y / 100, zoom } : undefined;
}

/**
 * One change. A bullet that opens with `**Title:**` gets that title; the rest describes it. An image on
 * the bullet's continuation line illustrates it.
 */
export type Change = { title?: string; body: InlineSegment[]; image?: ChangeImage };

/**
 * New feature releases illustrate their first changes with manual screenshots, from 1.0.0 on. Patch
 * releases are exempt. The changelog test enforces this for the version being built.
 */
export const illustratedChanges = 3;
export function requiresIllustrations(version: string) {
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version);
  return !!match && Number(match[1]) >= 1 && match[3] === "0";
}

const manualImage = /^(?:\.\/)?public(\/manual\/images\/[\w.-]+\.(?:png|jpe?g|webp|svg))$/;
/**
 * Where the editor serves a changelog image: only bundled manual illustrations, which work offline
 * and on the desktop app; other paths are not shown.
 */
export function imageUrl(image: ChangeImage) {
  return manualImage.exec(image.path)?.[1];
}

export type ReleaseNotes = {
  version: string;
  /** The heading's anchor in the changelog on GitHub, such as `100--2026-12-08`. */
  anchor: string;
  /** Release date from a `## 1.0.0 — 2026-12-08` heading, as YYYY-MM-DD. */
  date?: string;
  /** The first bullet list's items, or the first paragraph when a release has no list. */
  changes: Change[];
  /** Saved-project format note: the first sentence of a section whose heading mentions "format". */
  format?: InlineSegment[];
};

const heading = /^##\s+v?(\d+\.\d+\.\d+(?:-[\w.]+)?)(?:\s+[—–-]\s+(\d{4}-\d{2}-\d{2}))?\b/;

/** GitHub's heading anchor: lowercase, punctuation removed, each space a hyphen. */
export function githubAnchor(heading: string) {
  return heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M} _-]/gu, "").replace(/ /g, "-");
}

/** The changelog on GitHub, opened at a release's section when one is given. */
export function changelogLink(notes?: Pick<ReleaseNotes, "anchor">) {
  return notes ? `${changelogUrl}#${notes.anchor}` : changelogUrl;
}

/** Splits a changelog into releases, newest first, as they appear in the file. */
export function parseChangelog(markdown: string): ReleaseNotes[] {
  const releases: ReleaseNotes[] = [];
  let lines: string[] = [];
  let current: { version: string; date?: string; anchor: string } | undefined;
  const flush = () => { if (current) releases.push({ ...current, ...parseBody(lines) }); };
  for (const line of markdown.split(/\r?\n/)) {
    if (/^##\s/.test(line)) {
      flush();
      const match = heading.exec(line);
      current = match ? { version: match[1], date: match[2], anchor: githubAnchor(line.replace(/^##\s+/, "")) } : undefined;
      lines = [];
    } else if (/^#\s/.test(line)) {
      flush();
      current = undefined;
    } else lines.push(line);
  }
  flush();
  return releases;
}

function parseBody(lines: string[]): Pick<ReleaseNotes, "changes" | "format"> {
  const bullets: string[] = [], paragraphs: string[] = [];
  let format: string | undefined, section = "", inList = false, listDone = false, paragraph: string[] = [];
  const endParagraph = () => {
    if (!paragraph.length) return;
    const text = paragraph.join(" ");
    if (/format/i.test(section)) format ??= firstSentence(text);
    else if (!section) paragraphs.push(text);
    paragraph = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    const sub = /^###\s+(.*)/.exec(line);
    const item = /^[-*]\s+(.*)/.exec(line);
    // As in Markdown, blank lines and indented lines (such as an image) stay within a list item;
    // unindented text or a heading ends the list.
    if (sub) { endParagraph(); section = sub[1]; if (inList) listDone = true; inList = false; }
    else if (item) {
      endParagraph();
      if (!listDone && !/format/i.test(section)) { bullets.push(item[1]); inList = true; }
    } else if (!line) endParagraph();
    else if (inList && /^\s/.test(raw)) bullets[bullets.length - 1] += " " + line;
    else {
      if (inList) { listDone = true; inList = false; }
      paragraph.push(line);
    }
  }
  endParagraph();
  const changes = bullets.length ? bullets : paragraphs.slice(0, 1);
  return { changes: changes.map(parseChange), format: format === undefined ? undefined : parseInline(format) };
}

function parseChange(raw: string): Change {
  const images = [...raw.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g)];
  const [, alt, path, title] = images[0] ?? [];
  const focus = title === undefined ? undefined : parseFocus(title);
  const image = images.length ? { alt: alt.trim(), path, ...(focus && { focus }) } : undefined;
  const text = raw.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  return image ? { ...parseText(text), image } : parseText(text);
}

function parseText(text: string): Change {
  const titled = /^\*\*([^*]+?)(?::\*\*|\*\*:)\s*(.*)$/.exec(text);
  if (!titled?.[2]) return { body: parseInline(text) };
  const body = parseInline(titled[2]);
  if (!body[0].strong && !body[0].code) body[0].text = body[0].text.charAt(0).toUpperCase() + body[0].text.slice(1);
  return { title: titled[1].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"), body };
}

function firstSentence(text: string) {
  return /^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text;
}

/** Parses `**bold**` and `` `code` `` and reduces `[text](url)` links to their text. */
export function parseInline(text: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  const push = (segment: InlineSegment) => {
    const last = segments[segments.length - 1];
    if (last && !last.strong && !last.code && !segment.strong && !segment.code) last.text += segment.text;
    else if (segment.text) segments.push(segment);
  };
  const pattern = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\([^)]*\)/g;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    push({ text: text.slice(index, match.index) });
    if (match[1] !== undefined) push({ text: match[1].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"), strong: true });
    else if (match[2] !== undefined) push({ text: match[2], code: true });
    else push({ text: match[3] });
    index = match.index + match[0].length;
  }
  push({ text: text.slice(index) });
  return segments;
}

/** The running version's notes, or the newest entry when the changelog doesn't list this version. */
export function notesFor(releases: ReleaseNotes[], version: string): { notes?: ReleaseNotes; exact: boolean } {
  const exact = releases.find(r => r.version === version.replace(/^v/, ""));
  return exact ? { notes: exact, exact: true } : { notes: releases[0], exact: false };
}

/** Formats a YYYY-MM-DD date as e.g. "8 December 2026", independent of the local time zone. */
export function formatReleaseDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}

export const seenVersionKey = "leather-seen-version";

type VersionStorage = Pick<Storage, "getItem" | "setItem">;

/**
 * Whether to open the release notes by themselves: once per newly deployed version, and only when the
 * changelog has that version's notes. Records the running version either way.
 *
 * First visits record silently, so new users are not greeted with release notes. Visitors from before
 * versions were recorded are recognized by their saved editor preferences and see the notes once.
 */
export function shouldAnnounce(version: string, hasNotes: boolean, storage: VersionStorage = localStorage) {
  try {
    const seen = storage.getItem(seenVersionKey);
    if (seen === version) return false;
    storage.setItem(seenVersionKey, version);
    const returning = seen !== null || storage.getItem("leather-ui") !== null;
    return returning && hasNotes;
  } catch {
    // Without storage every start would look new; never announce then.
    return false;
  }
}
