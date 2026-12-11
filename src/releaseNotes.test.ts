import { describe, expect, it } from "vitest";
import changelog from "../CHANGELOG.md?raw";
import { existsSync, readFileSync } from "node:fs";
import { changelogLink, githubAnchor, formatReleaseDate, illustratedChanges, imageUrl, notesFor, parseChangelog, parseFocus, parseInline, requiresIllustrations, seenVersionKey, shouldAnnounce } from "./releaseNotes";

/** The changelog's Markdown for an image, to check its title as written. */
const rawChangelogImage = (path: string) => changelog.split(/\r?\n/).find(line => line.includes(`](${path}`)) ?? "";

const sample = `# Release notes

## 1.0.0 — 2026-12-08

The first stable release. See [GitHub Releases](https://example.com).

### New since 0.4.0-beta.4

- **Project variables:** use \`{name}\` in fields,
  across lines.

  ![Variables panel](public/manual/images/variables.png)

- Dashed outlines.

Text between lists.

- A later list is ignored.

### Saved-project format

Projects now use **format 25** to store variables. Older versions cannot open them.

## 0.3.0-beta.3

Adds a **Feedback** link. Tests now wait.

Second paragraph.

## 0.2.0 — preparation

Prepares for public use.
`;

describe("release notes", () => {
  it("reads versions, dates, the first change list and the format note", () => {
    const [stable, beta, prep] = parseChangelog(sample);
    expect(stable.version).toBe("1.0.0");
    expect(stable.date).toBe("2026-12-08");
    expect(stable.changes).toEqual([
      { title: "Project variables", body: [{ text: "Use " }, { text: "{name}", code: true }, { text: " in fields, across lines." }], image: { alt: "Variables panel", path: "public/manual/images/variables.png" } },
      { body: [{ text: "Dashed outlines." }] },
    ]);
    expect(stable.format).toEqual([{ text: "Projects now use " }, { text: "format 25", strong: true }, { text: " to store variables." }]);
    expect(beta).toEqual({ version: "0.3.0-beta.3", anchor: "030-beta3", date: undefined, changes: [{ body: [{ text: "Adds a " }, { text: "Feedback", strong: true }, { text: " link. Tests now wait." }] }], format: undefined });
    expect(prep.version).toBe("0.2.0");
    expect(prep.date).toBeUndefined();
  });

  it("titles only bullets that open with a bold label and a colon", () => {
    const [notes] = parseChangelog("## 1.0.0\n\n- **Align** objects.\n- **Shift+M**: hides all.\n- **Only a title:**\n");
    expect(notes.changes).toEqual([
      { body: [{ text: "Align", strong: true }, { text: " objects." }] },
      { title: "Shift+M", body: [{ text: "Hides all." }] },
      { body: [{ text: "Only a title:", strong: true }] },
    ]);
  });

  it("serves only bundled manual illustrations", () => {
    expect(imageUrl({ alt: "", path: "public/manual/images/variables.png" })).toBe("/manual/images/variables.png");
    expect(imageUrl({ alt: "", path: "./public/manual/images/a-b.webp" })).toBe("/manual/images/a-b.webp");
    expect(imageUrl({ alt: "", path: "https://example.com/manual/images/x.png" })).toBeUndefined();
    expect(imageUrl({ alt: "", path: "public/manual/images/../../secret.png" })).toBeUndefined();
  });

  it("reads an optional image focus from the Markdown title", () => {
    const [notes] = parseChangelog('## 1.0.0\n\n- **A:** b.\n  ![Panel](public/manual/images/a.png "focus 75% 40% zoom 2.5")\n- **C:** d.\n  ![Whole](public/manual/images/c.png "A tooltip")\n');
    expect(notes.changes[0].image).toEqual({ alt: "Panel", path: "public/manual/images/a.png", focus: { x: 0.75, y: 0.4, zoom: 2.5 } });
    expect(notes.changes[1].image).toEqual({ alt: "Whole", path: "public/manual/images/c.png" });
    expect(parseFocus("focus 10% 20%")).toEqual({ x: 0.1, y: 0.2, zoom: 2 });
    expect(parseFocus("focus 120% 20%")).toBeUndefined();
    expect(parseFocus("focus 10% 20% zoom 9")).toBeUndefined();
  });

  it("requires illustrations from 1.0.0 on, except in patch releases", () => {
    expect(requiresIllustrations("0.9.0")).toBe(false);
    expect(requiresIllustrations("1.0.0")).toBe(true);
    expect(requiresIllustrations("1.2.0-beta.1")).toBe(true);
    expect(requiresIllustrations("1.2.1")).toBe(false);
  });

  it("links to a release's section with GitHub's heading anchor", () => {
    expect(githubAnchor("0.4.0-beta.4 — 2026-11-22")).toBe("040-beta4--2026-11-22");
    expect(githubAnchor("0.2.0 — preparation")).toBe("020--preparation");
    expect(githubAnchor("1.0.0")).toBe("100");
    const [stable] = parseChangelog(sample);
    expect(changelogLink(stable)).toBe("https://github.com/wieli99/Leather-Pattern-Studio/blob/main/CHANGELOG.md#100--2026-12-08");
    expect(changelogLink(undefined)).toBe("https://github.com/wieli99/Leather-Pattern-Studio/blob/main/CHANGELOG.md");
  });

  it("reduces links to their text", () => {
    expect(parseInline("See [the releases](https://example.com) and **[bold](x)**.")).toEqual([
      { text: "See the releases and " }, { text: "bold", strong: true }, { text: "." },
    ]);
  });

  it("prefers the running version and falls back to the newest entry", () => {
    const releases = parseChangelog(sample);
    expect(notesFor(releases, "0.3.0-beta.3")).toEqual({ notes: releases[1], exact: true });
    expect(notesFor(releases, "0.4.0-beta.4")).toEqual({ notes: releases[0], exact: false });
    expect(notesFor([], "1.0.0")).toEqual({ notes: undefined, exact: false });
  });

  it("formats release dates without time zone drift", () => {
    expect(formatReleaseDate("2026-12-08")).toBe("8 December 2026");
  });

  it("parses the repository changelog", () => {
    const releases = parseChangelog(changelog);
    expect(releases.length).toBeGreaterThan(0);
    for (const release of releases) {
      expect(release.version).toMatch(/^\d+\.\d+\.\d+/);
      expect(release.changes.length).toBeGreaterThan(0);
      for (const change of release.changes) expect(change.body.length).toBeGreaterThan(0);
      if (release.date) expect(release.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("illustrates the top changes of the version being built", () => {
    const { version } = JSON.parse(readFileSync("package.json", "utf8"));
    const notes = parseChangelog(changelog).find(release => release.version === version);
    for (const change of notes?.changes ?? []) {
      if (!change.image) continue;
      const url = imageUrl(change.image);
      expect(url, `${change.image.path} must be a manual illustration under public/manual/images/`).toBeDefined();
      expect(existsSync(`public${url}`), `${change.image.path} must exist`).toBe(true);
      expect(change.image.alt, `${change.image.path} needs alt text`).not.toBe("");
      const title = /!\[[^\]]*\]\(\S+\s+"([^"]*)"\)/.exec(rawChangelogImage(change.image.path))?.[1];
      if (title?.startsWith("focus")) expect(change.image.focus, `${change.image.path}: invalid "${title}"; use "focus X% Y%" or "focus X% Y% zoom 1–4"`).toBeDefined();
    }
    // From 1.0.0, every version needs a section; feature releases also need screenshots.
    if (Number(version.split(".")[0]) >= 1) {
      expect(notes, `CHANGELOG.md needs a section for ${version}`).toBeDefined();
      // The section is the full changelog: a list of changes, not only a summary paragraph.
      const section = changelog.split(/^## /m).find(part => /^\S+/.exec(part)?.[0].replace(/^v/, "") === version) ?? "";
      expect(section, `CHANGELOG.md ${version} needs a list of its changes`).toMatch(/^[-*] /m);
    }
    if (!requiresIllustrations(version)) return;
    notes!.changes.slice(0, illustratedChanges).forEach((change, index) =>
      expect(change.image, `CHANGELOG.md ${version}: change ${index + 1} needs a manual screenshot on its next line`).toBeDefined());
  });

  it("announces each new version once to returning users only", () => {
    const store = (entries: Record<string, string> = {}) => ({
      entries,
      getItem: (key: string) => entries[key] ?? null,
      setItem: (key: string, value: string) => { entries[key] = value; },
    });
    const fresh = store();
    expect(shouldAnnounce("1.0.0", true, fresh)).toBe(false);
    expect(fresh.entries[seenVersionKey]).toBe("1.0.0");
    expect(shouldAnnounce("1.0.0", true, fresh)).toBe(false);
    expect(shouldAnnounce("1.1.0", true, fresh)).toBe(true);
    expect(shouldAnnounce("1.1.0", true, fresh)).toBe(false);

    const unlisted = store({ [seenVersionKey]: "1.1.0" });
    expect(shouldAnnounce("1.2.0-dev", false, unlisted)).toBe(false);
    expect(unlisted.entries[seenVersionKey]).toBe("1.2.0-dev");

    expect(shouldAnnounce("1.0.0", true, store({ "leather-ui": "{}" }))).toBe(true);
    expect(shouldAnnounce("1.0.0", true, { getItem: () => { throw Error("blocked"); }, setItem: () => {} })).toBe(false);
  });
});
