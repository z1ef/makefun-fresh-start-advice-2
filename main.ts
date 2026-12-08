// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// The entry program: writes exactly one line of advice for someone starting
// over to /output/entry.txt. No input, no network, no randomness — the same
// line on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Cook one meal on your first night, even if it's only toast \u2014 a kitchen that has fed you once is already home.";

mkdirSync("/output", { recursive: true });
try {
  chmodSync("/output", 0o755);
} catch {
  // /output may already exist under another owner; the file chmod below is
  // what matters, and it always runs.
}
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask, so force 0644:
// the grader reads the output as a different user.
chmodSync("/output/entry.txt", 0o644);
