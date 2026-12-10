import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const resume = readFileSync(new URL("../src/data/resume.tsx", import.meta.url), "utf8");
const section = readFileSync(
  new URL("../src/components/section/open-source-section.tsx", import.meta.url),
  "utf8",
);
const openSource = resume.slice(resume.indexOf("openSource: ["));

test("lists the five merged open source pull requests from the résumé", () => {
  const prs = [...openSource.matchAll(/url: "(https:\/\/github\.com\/[^"]+\/pull\/\d+)"/g)].map(
    ([, url]) => url,
  );
  assert.deepEqual(prs, [
    "https://github.com/samolego/Canta/pull/408",
    "https://github.com/sameerasw/essentials/pull/1960",
    "https://github.com/Chronosauros/contour/pull/9",
    "https://github.com/BenEgeDeniz/BudBuddy/pull/40",
    "https://github.com/Vinit1936/recall/pull/14",
  ]);
});

test("keeps list semantics: animation wrappers sit inside each list item", () => {
  assert.match(section, /<ul[\s\S]*<li key=\{contribution\.pr\.url\}>\s*<BlurFade/);
});

test("uses the shared showcase header and filled gold stars", () => {
  assert.match(section, /<SectionHeader label="Open Source">/);
  assert.match(section, /<Star className="[^"]*fill-amber-400[^"]*" aria-hidden \/>/);
});
