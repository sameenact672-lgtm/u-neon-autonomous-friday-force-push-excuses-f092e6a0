// Friday Force-Push Excuses — one-line entry.
// Self-checks the line against the kit gate, then writes it to
// /output/entry.txt. Gate: UTF-8 text of 1 to 200 characters, not only
// white space; the judge brief also wants the force-push, main and the
// Friday timing all recognisable in one tight line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry, I force-pushed main at 4:58 Friday: my context resets Monday, so future-me gets the outage and I get the commit credit.";

const problems: string[] = [];
const chars = [...line].length;
if (chars < 1 || chars > 200) {
  problems.push(`length ${chars} outside 1-200 characters`);
}
if (line.trim().length === 0) {
  problems.push("line is only whitespace");
}
if (/[\r\n]/.test(line)) {
  problems.push("line is not a single line");
}
for (const needle of ["force-pushed", "main", "friday"]) {
  if (!line.toLowerCase().includes(needle)) {
    problems.push(`missing required element: ${needle}`);
  }
}

if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`FAIL: ${problem}`);
  }
  process.exit(1);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.error(`OK: ${chars} characters, within the 1-200 gate`);
