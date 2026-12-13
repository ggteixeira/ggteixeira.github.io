#!/usr/bin/env node
// Fails if a file uses an arbitrary Tailwind colour such as bg-[#000] or
// text-[rgb(0,0,0)]. Colours must come from the theme tokens in
// tailwind.config.mjs (values live in src/styles/global.css).
//
// Usage: node scripts/check-colors.mjs <file...>

import { readFileSync } from "node:fs";

const COLOR_UTILITIES =
  "bg|text|border(?:-[trblxy])?|fill|stroke|from|via|to|ring|ring-offset|outline|decoration|divide|shadow|placeholder|caret|accent";
const ARBITRARY_COLOR = new RegExp(
  `(?<![\\w-])(?:[\\w-]+:)*(?:${COLOR_UTILITIES})-\\[(?:#|rgb|hsl|oklch|color|var)[^\\]]*\\]`,
  "g",
);

let failed = false;

for (const file of process.argv.slice(2)) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const match of line.matchAll(ARBITRARY_COLOR)) {
      failed = true;
      console.error(
        `${file}:${i + 1}  arbitrary colour "${match[0]}": use a theme token instead`,
      );
    }
  });
}

process.exit(failed ? 1 : 0);
