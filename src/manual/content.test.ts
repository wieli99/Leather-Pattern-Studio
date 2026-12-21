import { test, expect } from "vitest";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { languages } from "../i18n/language";

const files = readdirSync("docs/manual").filter(file => file.endsWith(".md"));
const articles = new Map(files.map(file => [
  file.replace(/\.md$/, ""),
  readFileSync(`docs/manual/${file}`, "utf8"),
]));
const slug = (value: string) => value.toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

test("manual article and section links resolve, and all illustrations have capture scenarios", () => {
  const captureSources = readdirSync("tests")
    .filter(file => file.endsWith(".spec.ts"))
    .map(file => readFileSync(`tests/${file}`, "utf8"))
    .join("\n");
  const captures = new Set(
    [...captureSources.matchAll(/manualScreenshot\(.*?,\s*"([^"]+)"\)/g)]
      .map(match => match[1]),
  );
  const usedImages = new Set<string>();
  for (const [id, content] of articles) {
    expect(content, id).toMatch(/^# .+/);
    for (const match of content.matchAll(/(!?)\[([^\]]*)\]\(([^)]+)\)/g)) {
      const [, image, label, link] = match;
      if (link.startsWith("#")) {
        const [article, section] = link.slice(1).split("/");
        expect(articles.has(article), `${id}: ${link}`).toBe(true);
        if (section) {
          const sections = [...articles.get(article)!.matchAll(/^## (.+)$/gm)]
            .map(heading => slug(heading[1]));
          expect(sections, link).toContain(section);
        }
      } else if (image) {
        expect(label.trim(), id).not.toBe("");
        const basename = link.replace(/^\/manual\//, "").replace(/^images\//, "");
        expect(existsSync(`public/manual/images/${basename}`), link).toBe(true);
        expect(captures.has(basename), link).toBe(true);
        usedImages.add(basename);
      }
    }
  }
  expect(readdirSync("public/manual/images").sort()).toEqual([...usedImages].sort());
});

const translations = readdirSync("docs/manual", { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name);
const targets = (content: string) => [...content.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]).sort();
const sectionCount = (content: string) => [...content.matchAll(/^## /gm)].length;

test("manual translations belong to interface languages", () => {
  const codes: string[] = languages.map(language => language.code).filter(code => code !== "en");
  expect(translations.filter(code => !codes.includes(code))).toEqual([]);
});

test.each(translations)("%s manual translates every article and keeps its sections, links and illustrations", code => {
  expect(readdirSync(`docs/manual/${code}`).sort()).toEqual(files.slice().sort());
  for (const [id, source] of articles) {
    const content = readFileSync(`docs/manual/${code}/${id}.md`, "utf8");
    expect(content, `${code}/${id}`).toMatch(/^# .+/);
    // Section ids come from the English headings in order, so each translated section must exist.
    expect(sectionCount(content), `${code}/${id} sections`).toBe(sectionCount(source));
    expect(targets(content), `${code}/${id} links and illustrations`).toEqual(targets(source));
    for (const match of content.matchAll(/!\[([^\]]*)\]/g)) expect(match[1].trim(), `${code}/${id}`).not.toBe("");
  }
});
