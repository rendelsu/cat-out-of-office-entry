import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// Cat's Out-of-Office: one line, judged head to head. The cat is covering
// the inbox while its human is on vacation, and its whole support workflow
// is feline: a 3 a.m. opening, a scream, and a reply typed by sitting on
// the keyboard. No stock puns; the joke is the cat's idea of coverage.
const line =
  "I'm the cat covering this inbox while my human is on vacation: " +
  "I'll open your email at 3 a.m., scream at it, and reply by sitting on the keyboard.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line, "utf8");
