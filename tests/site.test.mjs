import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { createElement, isValidElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import "./support/load-src.mjs";

const { DATA } = await import("@/data/resume");

const ORIGIN = "https://www.krithik.dev";
const OUT = join(import.meta.dirname, "../out");
const TAG = /<[^>]+>/g;
const NOT_RENDERED = /<script[\s\S]*?<\/script>|<template[\s\S]*?<\/template>|<!--[\s\S]*?-->/g;

const decode = (html) =>
  html
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const collapse = (text) => text.replace(/\s+/g, " ").trim();
const normalize = (html) => collapse(decode(html));
const textOf = (html) => normalize(html.replace(TAG, " "));

function loadPage(path) {
  const html = readFileSync(join(OUT, `${path}.html`), "utf8").replace(NOT_RENDERED, "");
  return {
    url: ORIGIN + (path === "/index" ? "" : path),
    html,
    body: html.slice(html.indexOf("<body")),
  };
}

const posts = readdirSync(join(OUT, "blog")).filter((file) => file.endsWith(".html"));
const home = loadPage("/index");
const pages = [
  home,
  loadPage("/blog"),
  ...posts.map((file) => loadPage(`/blog/${file.replace(".html", "")}`)),
];
const homeSections = new Map(
  home.body
    .split(/(?=<section id=")/)
    .slice(1)
    .map((html) => [html.match(/id="([^"]+)"/)[1], html]),
);

test("every page has one h1 and one main", () => {
  for (const { url, html } of pages) {
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${url}: number of <h1>`);
    assert.equal(html.match(/<main[\s>]/g)?.length, 1, `${url}: number of <main>`);
  }
});

test("every page declares its own canonical URL", () => {
  for (const { url, html } of pages) {
    assert.ok(html.includes(`<link rel="canonical" href="${url}"/>`), `canonical is not ${url}`);
  }
});

test("the homepage keeps the order the owner chose, and its banner links to a listed project", () => {
  assert.deepEqual(
    [...homeSections.keys()],
    ["hero", "about", "open-source", "projects", "work", "education", "skills", "hackathons", "contact"],
  );

  const [, href, content] = homeSections.get("hero").match(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
  const project = DATA.projects.find((project) => project.href === decode(href));
  assert.ok(project, `no project links to ${href}`);
  assert.ok(textOf(content).includes(project.title), `the banner does not name ${project.title}`);
});

test("every local link, anchor and image resolves", () => {
  for (const page of pages) {
    for (const [, value] of page.html.matchAll(/<(?:a|img|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
      const { origin, pathname, hash } = new URL(decode(value), page.url);
      if (origin !== ORIGIN) continue;

      const path = pathname === "/" ? "/index" : decodeURIComponent(pathname);
      const file = [path, `${path}.html`]
        .map((name) => join(OUT, name))
        .find((name) => statSync(name, { throwIfNoEntry: false })?.isFile());
      assert.ok(file, `${page.url}: ${value} is not in the export`);
      if (hash) {
        const target = readFileSync(file, "utf8");
        assert.ok(target.includes(`id="${hash.slice(1)}"`), `${page.url}: no element for ${value}`);
      }
    }
  }
});

test("links and buttons have an accessible name", () => {
  for (const { url, html } of pages) {
    for (const [element, , attributes, content] of html.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
      const named = /aria-label="[^"]+"/.test(attributes) || textOf(content) || /alt="[^"]+"/.test(content);
      assert.ok(named, `${url}: unnamed ${element.slice(0, 160)}`);
    }
  }
});

function* textsIn(value, path) {
  if (typeof value === "string" || typeof value === "number") {
    yield [path, String(value)];
  } else if (isValidElement(value)) {
    yield* textsIn(value.props.children, path);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (key !== "icon") yield* textsIn(child, `${path}.${key}`);
    }
  }
}

function shows(html, expected) {
  const text = collapse(expected);
  const attributes = [...html.matchAll(/ (?:href|src|aria-label)="([^"]*)"/g)].map(([, value]) => normalize(value));
  return (
    textOf(html).includes(text) ||
    normalize(html.replace(TAG, "")).includes(text) ||
    attributes.includes(text)
  );
}

const urlsIn = (html) => [...html.matchAll(/ (?:href|src)="([^"]*)"/g)].map(([, url]) => decode(url));

function showsMarkdown(html, markdown) {
  const rendered = renderToStaticMarkup(createElement(Markdown, null, markdown));
  const text = normalize(rendered.replace(TAG, ""));
  const source = collapse(markdown);
  const showsSource = source !== text && textOf(html).includes(source);
  const urls = urlsIn(html);
  return shows(html, text) && !showsSource && urlsIn(rendered).every((url) => urls.includes(url));
}

test("every DATA field is on the homepage, in its own section if it has one", () => {
  // Radix leaves closed accordion panels out of the HTML, so their text is only in the page's React data.
  // React writes short strings there as JSON and long ones as they are.
  const closedPanel = /^DATA\.work\.\d+\.description/;
  const reactData = readFileSync(join(OUT, "index.txt"), "utf8");
  const inReactData = (text) => [text, JSON.stringify(text).slice(1, -1)].some((form) => reactData.includes(form));
  const markdown = /^DATA\.(summary|projects\.\d+\.description)$/;
  const { url, name, ...content } = DATA;
  assert.equal(url, `${ORIGIN}/`);
  assert.ok(decode(homeSections.get("hero")).includes(` alt="${name}"`), `DATA.name: no image is labelled ${name}`);

  const missing = [];
  for (const [key, value] of Object.entries(content)) {
    const sectionId = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const html = homeSections.get(sectionId) ?? home.body;
    for (const [path, text] of textsIn(value, `DATA.${key}`)) {
      const found = closedPanel.test(path)
        ? inReactData(text)
        : markdown.test(path)
          ? showsMarkdown(html, text)
          : shows(html, text);
      if (!found) missing.push(`${path}: ${JSON.stringify(text)}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("content the owner removed stays off the site", () => {
  for (const { url, body } of pages) {
    for (const removed of ["CounterTally", "Team 1nf1n1ty"]) {
      assert.ok(!textOf(body).includes(removed), `${url} contains ${removed}`);
    }
  }
});
