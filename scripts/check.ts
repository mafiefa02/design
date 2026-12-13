// Finds design-system violations that can be matched in code, in any app.
//   node scripts/check.ts [dir ...]     (defaults to the current folder)
// Exits 1 when it finds anything, so it can run in CI or a pre-commit hook.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

type Check = { id: string; pattern: RegExp; why: string; exts: string[] };

const web = [".css", ".scss", ".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".html"];
const checks: Check[] = [
  {
    id: "transition-all",
    pattern: /transition(-property)?:\s*all\b|\btransition-all\b|transition=\{\{[^}]*all/,
    why: "Name the exact properties. `all` animates layout and colour you didn't mean to.",
    exts: web,
  },
  {
    id: "ease-in",
    pattern: /\bease-in\b(?!-out)|easeIn\b(?!Out)|cubic-bezier\(0\.(4|5)2?, 0, 1, 1\)/,
    why: "ease-in starts slow, so UI feels late. Use var(--ease-out) or ease-in-out for on-screen movement.",
    exts: web,
  },
  {
    id: "scale-zero",
    pattern: /scale\(0\)|\bscale-0\b|scale:\s*0[,\s}]/,
    why: "Nothing appears from nothing. Enter from scale(var(--enter-scale)) with opacity 0.",
    exts: web,
  },
  {
    id: "slow-ui-motion",
    pattern: /\bduration-(3[5-9]\d|[4-9]\d\d|\d{4,})\b|transition[^;]*\b(3[5-9]\d|[4-9]\d\d|\d{4,})ms|duration:\s*(0\.[4-9]\d*|[1-9])\b/,
    why: "Product UI motion stays at or under 300ms. Use a --duration-* token.",
    exts: web,
  },
  {
    id: "raw-color",
    pattern: /(?<![\w-])#[0-9a-fA-F]{3,8}\b(?![\w-])|\brgba?\(\s*\d|\bhsla?\(\s*\d|\b(bg|text|border|ring|fill|stroke)-(red|blue|green|gray|slate|zinc|neutral|stone|indigo|violet|purple|pink|rose|orange|amber|yellow|lime|emerald|teal|cyan|sky)-\d{2,3}\b/,
    why: "Use a semantic token (bg-primary, text-muted-foreground) so both themes stay right.",
    exts: web,
  },
  {
    id: "hover-on-touch",
    pattern: /(?<!@media \(hover: hover\)[^{]*\{[^}]*):hover\s*\{[^}]*transform/,
    why: "Hover transforms fire on tap. Wrap them in @media (hover: hover) and (pointer: fine).",
    exts: [".css", ".scss"],
  },
];

const skipDirs = new Set(["node_modules", ".git", "dist", "build", ".next", ".output", "registry", "mocks", ".beads"]);
// A line that ends with this comment is allowed through, with the reason written after it.
const allow = /design-ok:/;

function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    if (skipDirs.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (path !== import.meta.filename) yield path;
  }
}

const roots = process.argv.slice(2);
let found = 0;
for (const rootDir of roots.length ? roots : ["."]) {
  for (const file of walk(resolve(rootDir))) {
    const ext = extname(file);
    const active = checks.filter((c) => c.exts.includes(ext));
    if (!active.length) continue;
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (allow.test(line)) return;
        for (const c of active) {
          if (!c.pattern.test(line)) continue;
          found++;
          console.log(`${relative(".", file)}:${i + 1}  ${c.id}  ${c.why}\n    ${line.trim().slice(0, 140)}`);
        }
      });
  }
}

if (found) {
  console.log(`\n${found} issue${found === 1 ? "" : "s"}. Fix them, or end the line with \`/* design-ok: <reason> */\`.`);
  process.exit(1);
}
console.log("No design issues found.");
