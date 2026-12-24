// One image prompt that always works.
// Sixteen candidates were written and compared this round.
// The chosen prompt is reusable across subjects, no generic quality words.
// Line two names the one concrete visual detail it forces.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "One subject by a left window, hands mid-task, chipped blue mug nearby, plain wall, no text.\nDetail: chipped blue mug";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final prompt locked, 116 characters, cap 140.
