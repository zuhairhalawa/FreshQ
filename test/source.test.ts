import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

// Compiled to .test-build/test/source.test.js; the repository root is two levels up.
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

function sources(dir: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...sources(full));
    else if (/\.(ts|mjs|js|json|md|yml)$/.test(name)) out.push(full);
  }
  return out;
}

test("source files contain no literal zero-width or bidirectional control characters", () => {
  // Invisible characters make code display differently from how it runs ("Trojan Source").
  // Write them as \u escapes instead.
  const invisible = /[\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/;
  const files = [...sources(join(root, "src")), ...sources(join(root, "test")), ...sources(join(root, "scripts"))];
  assert.ok(files.length > 0, "found source files");
  const offending = files.filter((f) => invisible.test(readFileSync(f, "utf8"))).map((f) => relative(root, f));
  assert.deepEqual(offending, []);
});
