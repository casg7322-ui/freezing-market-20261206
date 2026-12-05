// One Emoji for the Market Today (Node 22, standard library only).
//
// The entry is a single emoji: the freezing face. Quantum-panic headlines
// froze the market on 5 Dec 2026 — Fear & Greed near 9, billions
// liquidated — and quantum machines run near absolute zero, so a shivering
// face is the day's read in one glyph.
//
// This program writes that one emoji to entry.txt in the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and nowhere else:
// no words, no spaces, no trailing newline, so the file holds exactly one
// emoji and nothing else. Running it twice from any folder produces the
// same bytes and leaves the working directory untouched.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const emoji = "🥶";

// The gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// white space. The judge's first criterion is stricter — exactly one emoji
// and nothing else — so refuse anything that is not a single grapheme
// cluster holding a single codepoint (no joiner sequences, no variation
// selectors, no stray newline).
const codepoints = [...emoji];
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(emoji)];
if (codepoints.length !== 1 || graphemes.length !== 1 || emoji.trim().length === 0) {
  throw new Error(`entry.txt must hold exactly one emoji, got ${codepoints.length} codepoints`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), emoji, "utf8");
