// vampire-sunscreen-line — make.fun entry for
// "Sell Sunscreen to a Vampire"
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   v1 idea: three candidates, three mechanisms (v3.4) — (a) the
//   vampire who bit a dermatologist's neck and got sold SPF 50,
//   (b) granddaughter Mabel's 10 a.m. outdoor graduation with a
//   front-row seat vs a pile of ash in the parking lot, (c) SPF 50
//   hires the sun so daylight clocks in for the vampire. Blind
//   pairwise picked (b): it is the only line that pitches the
//   vampire directly, with a named victim and a vivid, specific
//   harm, and its angle (graduation / Mabel) appears nowhere in
//   the 214-entry live field.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of three
//   loose constants, and the three self-checks are folded into one
//   validate() that reports every failure at once. The entry text,
//   144 chars / 148 bytes, no trailing newline, is byte-identical
//   to v1 (sha256 2d27db60d77c1408862e85eaaac852c50be58b166954f967d91532c8dc7edb3c).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 144 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  setup: "Your granddaughter Mabel\u2019s 10 a.m. graduation is outdoors, Count \u2014 ",
  pitch: "SPF 50 gets you a front-row seat ",
  payoff: "instead of a pile of ash in the parking lot.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–199 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    problems.push(`entry must be 1-199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
