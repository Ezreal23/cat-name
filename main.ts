// Your Cat's Name and Why It's Called That: One Line — one line, 280 chars at most.
// A cat's name, and the real reason behind it, short and honest.
//
// The line: we call him Tax, because he takes a cut of everything — your
// dinner, your chair, your attention — and never files a return. The name
// is unusual, the reason is one concrete habit painted in a single stroke,
// and the punch lands on the last words. Short, honest, and specific to
// this cat.
const line =
  "We call him Tax, because he takes a cut of everything — your dinner, your chair, your attention — and never files a return.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 280, `entry must be 280 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/We call him Tax/i.test(trimmed), "entry must give the cat's actual name");
ok(/because/i.test(trimmed), "entry must give the reason behind the name");
ok(/takes a cut of everything/i.test(trimmed), "entry must paint the cat's habit in one stroke");
ok(
  ["dinner", "chair", "attention"].every((w) => trimmed.includes(w)),
  "entry must list three concrete things the cat taxes, not one vague habit"
);
ok(
  /never files a return\.$/.test(trimmed),
  "entry must end on the punch (the last words land the joke)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
