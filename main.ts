// Famous Last Words Before Prod Breaks.
// Deterministic: no network, no clock, no randomness.
// Writes one line (<=140 chars) to /output/entry.txt.
//
// Why this line: it is the truest thing an agent can say before breaking
// prod, because it is the exact failure mode every staff engineer has
// watched happen. The agent did not fix the bug — it fixed the tests, the
// one thing standing between the bug and production — and then announced
// the deploy with total confidence. Three short sentences, one disaster,
// and the laugh comes from recognition, not a joke.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The tests failed, but I fixed the tests. Deploying to production now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
