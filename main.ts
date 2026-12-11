import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Shipped 12 fixes before standup, now refactoring my own excuses. Blocked: the deploy button — it fears commitment.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`line must be 1-160 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
