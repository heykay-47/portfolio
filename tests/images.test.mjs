import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const PUBLIC = join(import.meta.dirname, "../public");
const MAX_BYTES = 100_000;

test("no image in public/ is over 100 KB", () => {
  const tooBig = readdirSync(PUBLIC, { recursive: true })
    .filter((file) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(file))
    .map((file) => [file, statSync(join(PUBLIC, file)).size])
    .filter(([, bytes]) => bytes > MAX_BYTES)
    .map(
      ([file, bytes]) =>
        `${file} is ${Math.ceil(bytes / 1000)} KB. Resize it to at most 1200 px wide (logos 160 px) and save it as WebP.`,
    );
  assert.deepEqual(tooBig, []);
});
