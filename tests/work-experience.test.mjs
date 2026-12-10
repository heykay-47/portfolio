import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const resume = readFileSync(new URL("../src/data/resume.tsx", import.meta.url), "utf8");
const normalizedResume = resume.replace(/\s+/g, " ");
const workSection = readFileSync(
  new URL("../src/components/section/work-section.tsx", import.meta.url),
  "utf8",
);
const styles = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

test("includes the Archimedis Digital internship", () => {
  for (const detail of [
    'company: "Archimedis Digital"',
    'title: "Full Stack Development Intern"',
    'location: "Chennai"',
    'start: "June 2026"',
    'end: ""',
    "Improved the performance of a client-facing React application through lazy loading, code splitting, component optimization and asset compression.",
    "Refactored Node.js and Express REST API endpoints, optimized MongoDB queries and strengthened error handling to improve backend reliability.",
    "https://media.licdn.com/dms/image/v2/D560BAQHVaEpS6X7g-A/company-logo_200_200/B56ZjSYaHmIAAM-/0/1755876271029/archimedis_digital_logo?e=2147483647&v=beta&t=iiVNxr5NpRacZDa4JRntkF916vs1HLVx8Wc-yTF_qoA",
  ]) {
    assert.equal(
      normalizedResume.includes(detail),
      true,
      `missing work experience detail: ${detail}`,
    );
  }

  assert.match(resume, /description: \(\s*<ul/);
});

test("lists experience newest first, with the Mystri AI internship and GDG leadership role", () => {
  const companies = [...resume.slice(resume.indexOf("work: ["), resume.indexOf("education: [")).matchAll(/company: "([^"]+)"/g)].map(([, c]) => c);
  assert.deepEqual(companies, [
    "Mystri AI",
    "Archimedis Digital",
    "Developer Community SASTRA & Google Developer Groups",
  ]);
  for (const detail of [
    'title: "Software Engineering Intern"',
    'logoUrl: "/logos/mystri.jpg"',
    'start: "Oct 2026"',
    'end: "Nov 2026"',
    "Closed cross-tenant authorization gaps in 16 Next.js server actions",
    "gating state transitions on signed delivery or read receipts",
    "Built Mystri Audit’s public Next.js homepage",
    "trained students in Google Cloud Platform through Google Cloud Study Jams",
  ]) {
    assert.equal(normalizedResume.includes(detail), true, `missing experience detail: ${detail}`);
  }
});

test("serves the Mystri AI logo locally", () => {
  assert.equal(existsSync(new URL("../public/logos/mystri.jpg", import.meta.url)), true);
});

test("renders work locations and supports an unspecified end date", () => {
  assert.match(workSection, /work\.location/);
  assert.match(workSection, /work\.end \?/);
});

test("shows one animated expansion hint until either experience is opened", () => {
  assert.match(workSection, /Click me to expand/);
  assert.match(workSection, /useInView\(hintRef, \{ once: true \}\)/);
  assert.match(
    workSection,
    /onValueChange=\{\(value\) => \{\s*if \(value\) setHasExpandedWork\(true\);\s*\}\}/,
  );
  assert.match(workSection, /!hasExpandedWork &&/);
  assert.match(workSection, /hintIsInView && "experience-title-hint-arrow"/);
  assert.match(
    styles,
    /\.experience-expand-hint-arrow \{\s*animation: experience-expand-hint-nudge 1\.4s ease-in-out infinite;/,
  );
  assert.match(
    styles,
    /\.experience-title-hint-arrow \{\s*animation: experience-title-hint-nudge 1\.4s ease-in-out infinite;/,
  );
  assert.match(styles, /\.motion-paused \.experience-expand-hint-arrow/);
});
