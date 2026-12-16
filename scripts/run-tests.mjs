// Cross-platform test runner: finds compiled *.test.js files and runs them with node --test.
// Usage: node scripts/run-tests.mjs [--coverage]
//   --coverage  also measures line, branch and function coverage of src/ with Node's built-in
//               coverage (mapped back to the TypeScript sources), prints the table and writes
//               coverage/lcov.info. There is no threshold: the numbers are information, not a gate.
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

function collect(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...collect(full));
    else if (name.endsWith(".test.js")) out.push(full);
  }
  return out;
}

const files = collect(join(".test-build", "test"));
if (files.length === 0) {
  console.error("No compiled test files found. Did the TypeScript build fail?");
  process.exit(1);
}

const args = ["--test"];
if (process.argv.includes("--coverage")) {
  mkdirSync("coverage", { recursive: true });
  args.push(
    "--experimental-test-coverage",
    "--enable-source-maps",
    "--test-reporter=spec",
    "--test-reporter-destination=stdout",
    "--test-reporter=lcov",
    `--test-reporter-destination=${join("coverage", "lcov.info")}`,
  );
}
const result = spawnSync(process.execPath, [...args, ...files], { stdio: "inherit" });
process.exit(result.status ?? 1);
