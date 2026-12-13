#!/usr/bin/env node
// Exits 1 on any finding so CI and pre-commit hooks can block on it.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

// A per-line check is a pattern. A check that needs context across lines reads the
// whole file and returns the 0-based line indexes it flags.
// A `warn` check prints but doesn't fail the run, for patterns with real false positives.
type Check = { id: string; why: string; exts: string[]; warn?: true } & ({ line: RegExp } | { file: (text: string) => number[] });

const web = [".css", ".scss", ".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".html"];
const slowMs = String.raw`(30[1-9]|3[1-9]\d|[4-9]\d\d|\d{4,})ms`;
const slowS = String.raw`(0?\.(3[1-9]|[4-9])\d*|[1-9]\d*(\.\d+)?)s`;

const checks: Check[] = [
  {
    id: "transition-all",
    line: /transition(-property)?:\s*all\b|\btransition-all\b|transition=\{\{[^}]*all/,
    why: "Name the exact properties. `all` animates layout and colour you didn't mean to.",
    exts: web,
  },
  {
    id: "ease-in",
    line: /\bease-in\b(?!-out)|easeIn\b(?!Out)|cubic-bezier\(0\.(4|5)2?, 0, 1, 1\)/,
    why: "ease-in starts slow, so UI feels late. Use var(--ease-out) or ease-in-out for on-screen movement.",
    exts: web,
  },
  {
    id: "scale-zero",
    line: /scale\(0\)|\bscale-0\b|scale:\s*0\s*[,;}]/,
    why: "Nothing appears from nothing. Enter from scale(var(--enter-scale)) with opacity 0.",
    exts: web,
  },
  {
    id: "slow-ui-motion",
    line: new RegExp(
      [
        String.raw`\bduration-(30[1-9]|3[1-9]\d|[4-9]\d\d|\d{4,})\b`,
        String.raw`\bduration-\[${slowMs}\]`,
        String.raw`(transition|animation)[^;]*\b${slowMs}`,
        String.raw`(transition|animation)[^;]*(?<![\w.])${slowS}\b`,
        String.raw`duration:\s*(0?\.(3[1-9]|[4-9])\d*|[1-9])\b`,
      ].join("|"),
    ),
    why: "Product UI motion stays at or under 300ms. Use a --duration-* token.",
    exts: web,
  },
  {
    id: "raw-color",
    line: /(?<![\w-])#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(rgba?|hsla?|oklch|oklab|lab|lch)\(\s*[\d.]|\b(bg|text|border|ring|fill|stroke|outline|from|to|via)-(red|blue|green|gray|slate|zinc|neutral|stone|indigo|violet|purple|pink|rose|orange|amber|yellow|lime|emerald|teal|cyan|sky)-\d{2,3}\b/,
    why: "Use a semantic token (bg-primary, text-muted-foreground) so both themes stay right.",
    exts: web,
  },
  {
    id: "raw-font-family",
    line: /font-family:\s*(?!var\(|inherit\b|unset\b|initial\b)\S|fontFamily:\s*["'`](?!var\()|\bfont-\[(?!var\(|\d)|(?<![\w-])font:\s*[^;{}]*\d(px|rem|em|%)(\/\S+)?\s+(?!var\()["'A-Za-z]/,
    why: "Fonts come from the preset (`design fonts <preset>`). Use font-sans, font-mono or `heading`.",
    exts: web,
  },
  {
    id: "fixed-control-height",
    file: (text) =>
      text.split("\n").flatMap((line, i) =>
        [...line.matchAll(/(["'`])(.*?)\1/g)].some(
          ([, , cls]) => /\bpress\b/.test(cls) && /(?<![\w-])(min-)?(h|size)-(6|7|8|9)\b/.test(cls),
        )
          ? [i]
          : [],
      ),
    why: "Size controls with h-control-sm / h-control / h-control-lg (or h-control-field, h-control-item, min-h-control-row), so they grow on touch screens.",
    exts: web,
  },
  {
    id: "control-without-hit",
    file: (text) =>
      text.split("\n").flatMap((line, i) =>
        [...line.matchAll(/(["'`])(.*?)\1/g)].some(
          ([, , cls]) => /\bpress\b/.test(cls) && /(?<![\w-])(h|size)-control(-sm|-lg)?\b/.test(cls) && !/\bhit\b/.test(cls),
        )
          ? [i]
          : [],
      ),
    why: "On touch, buttons draw under 48px. Add `hit` so the tap area still reaches the touch target.",
    exts: web,
  },
  {
    id: "zoom-disabled",
    line: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/,
    why: "Never disable zoom. Fields at 16px stop iOS zooming in; the base styles already do it.",
    exts: web,
  },
  {
    id: "hover-on-touch",
    file: (text) => {
      // Blank out @media (hover: hover) blocks, keeping newlines so line numbers hold.
      let masked = text;
      for (const m of text.matchAll(/@media[^{]*\(hover:\s*hover\)[^{]*\{/g)) {
        let depth = 0;
        let end = m.index;
        for (; end < text.length; end++) {
          if (text[end] === "{") depth++;
          else if (text[end] === "}" && --depth === 0) break;
        }
        masked = masked.slice(0, m.index) + text.slice(m.index, end + 1).replace(/[^\n]/g, " ") + masked.slice(end + 1);
      }
      return [...masked.matchAll(/:hover[^{]*\{[^}]*\btransform\s*:/g)].map(
        (m) => masked.slice(0, m.index).split("\n").length - 1,
      );
    },
    why: "Hover transforms fire on tap. Wrap them in @media (hover: hover) and (pointer: fine).",
    exts: [".css", ".scss"],
  },
  {
    id: "drag-without-touch-action",
    // Pointer capture, or down + move together, means dragging; move alone is often a hover effect.
    file: (text) =>
      !(/setPointerCapture/.test(text) || (/onPointerDown|["']pointerdown["']/.test(text) && /onPointerMove|["']pointermove["']/.test(text))) ||
      /touch-action:\s*(none|pan-)|\btouch-(none|pan-[xy])\b|touchAction:\s*["'](none|pan-)/.test(text)
        ? []
        : text.split("\n").flatMap((l, i) => (/onPointer(Down|Move)|["']pointer(down|move)["']|setPointerCapture/.test(l) ? [i] : [])),
    why: "Dragged elements set touch-action: none (and select-none), or the page scrolls and text selects under the finger.",
    exts: web,
  },
  {
    id: "plain-math",
    warn: true,
    file: (text) => {
      // Code, links and $…$ math are fine, so blank them before matching.
      const masked = text.replace(/https?:\/\/\S+|```[\s\S]*?```|`[^`\n]*`|\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, (m) => m.replace(/[^\n]/g, " "));
      return masked.split("\n").flatMap((l, i) => (/[\w)\]]\^[\d({a-z]|(?<![\w\\])[a-zA-Z]_[\d{]/.test(l) ? [i] : []));
    },
    why: "Typeset math with KaTeX or LaTeX ($x^2$), not plain text.",
    exts: [".md", ".mdx"],
  },
];

const args = process.argv.slice(2);
const skip = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  ".output",
  ...args.filter((a) => a.startsWith("--skip=")).flatMap((a) => a.slice(7).split(",")),
]);
const allow = /design-ok:/;

function* walk(path: string): Generator<string> {
  if (!statSync(path).isDirectory()) {
    if (path !== import.meta.filename) yield path;
    return;
  }
  for (const name of readdirSync(path)) if (!skip.has(name)) yield* walk(join(path, name));
}

const roots = args.filter((a) => !a.startsWith("--"));
let found = 0;
let warned = 0;
for (const root of roots.length ? roots : ["."]) {
  for (const file of walk(resolve(root))) {
    const active = checks.filter((c) => c.exts.includes(extname(file)));
    if (!active.length) continue;
    const text = readFileSync(file, "utf8");
    const lines = text.split("\n");
    for (const c of active) {
      const hits = "line" in c ? lines.flatMap((l, i) => (c.line.test(l) ? [i] : [])) : c.file(text);
      for (const i of hits) {
        if (allow.test(lines[i])) continue;
        if (c.warn) warned++;
        else found++;
        console.log(`${relative(".", file)}:${i + 1}  ${c.id}${c.warn ? " (warning)" : ""}  ${c.why}\n    ${lines[i].trim().slice(0, 140)}`);
      }
    }
  }
}

if (found) {
  console.log(`\n${found} issue${found === 1 ? "" : "s"}. Fix them, or end the line with \`/* design-ok: <reason> */\`.`);
  process.exit(1);
}
console.log(warned ? `${warned} warning${warned === 1 ? "" : "s"}, no blocking issues.` : "No design issues found.");
