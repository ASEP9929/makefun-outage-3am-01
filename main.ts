import { mkdirSync, writeFileSync } from "node:fs";

// One calm line for the 3 A.M. outage status page: reassure the reader
// there is nothing they need to do, admit production is down and that
// the team is on it, and promise the next update only when there is
// real news — no invented ETA.
const line =
  "3 A.M.: production's down, nothing for you to do; we're on it with one furiously awake pager — next update when it's news, not hope.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
