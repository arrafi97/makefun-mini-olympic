// Rejected Olympic Sports — a make.fun Mini entry.
//
// The brief asks for one funny single line: a sport the Olympics
// rejected, real enough to sound like a broadcast, absurd enough to be
// funny, short enough to fit in 200 characters. The winner is the line
// a commentator would have to read with a straight face.
//
// Synchronised doomscrolling is that sport. Four athletes, one phone
// each, judged on posture, screen time, and who looks up last — every
// word of it sounds like a real event brief until you notice nobody is
// moving. The straight-face test is the whole joke: the commentator
// has to say "judged on who looks up last" like it is a scoring
// criterion and not a cry for help.
//
// Node 24, standard library only, no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An invented event is built from its parts the way a broadcast
// graphics package would list them: the name, the field, and the
// scoring. Keeping them as separate strings lets the reader see the
// event take shape one clause at a time, like a commentator building
// up to the absurdity instead of blurting it.
const EVENT_NAME = "Synchronised doomscrolling";
const FIELD = "four athletes, one phone each";
const SCORING = "judged on posture, screen time, and who looks up last";

// The line is assembled from the event parts with a template, so the
// broadcast cadence — name, colon, field, comma, scoring — is the
// shape of the program, not an accident of one long string literal.
function buildLine(): string {
  // The event parts are constants, so the build is pure: same inputs,
  // same line, every run. No clock, no randomness, no environment —
  // the broadcast is pre-recorded.
  return `${EVENT_NAME}: ${FIELD}, ${SCORING}.`;
}

// The gate sealed in the bounty kit, wrapped in a closure so the
// limit travels with the check: the entry must be UTF-8 text of 1 to
// 200 characters, not only white space, and a single line.
const checkSport = ((): ((line: string) => void) => {
  const MAX = 200;
  return (line: string): void => {
    const length = [...line].length;
    if (line.trim() === "") {
      throw new Error("sport line must not be blank");
    }
    if (length < 1 || length > MAX) {
      throw new Error(`sport line must be 1-${MAX} characters, got ${length}`);
    }
    if (/\r|\n/.test(line)) {
      throw new Error("sport line must be a single line");
    }
    if (!line.startsWith(EVENT_NAME)) {
      throw new Error("sport line must open with the event name");
    }
  };
})();

// Where the entry goes: $MAKEFUN_OUTPUT_DIR when the harness sets it,
// otherwise a local /output folder. The folder is created if needed.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const line = buildLine();
  checkSport(line);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline and no extra bytes: the file is the line and
  // nothing else, so two runs always produce byte-identical output.
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
