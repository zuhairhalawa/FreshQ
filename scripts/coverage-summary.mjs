// Prints the totals from coverage/lcov.info (written by `npm run coverage`) as a Markdown table.
// CI appends the output to the run summary. Usage: node scripts/coverage-summary.mjs [path]
import { readFileSync } from "node:fs";

const path = process.argv[2] ?? "coverage/lcov.info";
const totals = { LF: 0, LH: 0, BRF: 0, BRH: 0, FNF: 0, FNH: 0 };
let files = 0;
for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
  if (line.startsWith("SF:")) files++;
  const m = /^(LF|LH|BRF|BRH|FNF|FNH):(\d+)$/.exec(line);
  if (m) totals[m[1]] += Number(m[2]);
}
const row = (label, hit, found) =>
  `| ${label} | ${hit}/${found} | ${found === 0 ? "n/a" : ((100 * hit) / found).toFixed(2) + "%"} |`;
console.log(
  [
    "### Test coverage (node --test, src/ only)",
    "",
    `${files} source files loaded by the tests. Files that no test imports are not counted.`,
    "",
    "| Metric | Covered | Percent |",
    "| --- | --- | --- |",
    row("Lines", totals.LH, totals.LF),
    row("Branches", totals.BRH, totals.BRF),
    row("Functions", totals.FNH, totals.FNF),
  ].join("\n"),
);
