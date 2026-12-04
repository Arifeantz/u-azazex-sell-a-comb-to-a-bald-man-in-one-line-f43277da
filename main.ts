// The Beard Comb — one sales line for make.fun's
// "Sell a Comb to a Bald Man in One Line" bounty.
//
// The program writes exactly one pitch to /output/entry.txt and nothing
// else. It is deterministic and self-contained: no network, no environment
// secrets, no files read from outside this repository.
//
// The pitch (157 chars): a market-stall seller, dead straight, sells a
// $4 comb to a bald man on the one use he actually has — the beard that
// replaced the hair he lost. The headline number (47 teeth) leads, the
// price and the because-clause make it a real offer a buyer could act
// on, and the laugh lands in the last few words: a good hair day.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One literal, exactly as the gate will see it — no concatenation, so
// no edit can silently change a word. Verified: 157 characters.
const LINE =
  "Sir, 47 teeth for $4 — not for the hair you lost, but for the beard that replaced it, because every follicle that moved south still deserves a good hair day.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function main(): void {
  // The entry must be a single line: no newline may sneak in.
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry line must be exactly one line");
  }
  // The sealed gate counts characters, so count code points, not bytes.
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry line is ${chars} characters, outside ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (!LINE.trim()) {
    throw new Error("entry line must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");

  // Read it back and verify byte-identical before reporting success:
  // the file must decode as UTF-8 to exactly the line, with no added
  // newline or byte-order mark.
  const bytes = readFileSync(OUT);
  const back = bytes.toString("utf8");
  if (back !== LINE || !Buffer.from(back, "utf8").equals(bytes)) {
    throw new Error("verification failed: /output/entry.txt differs from the line");
  }
  console.log(`wrote ${chars} characters to ${OUT}`);
}

main();
