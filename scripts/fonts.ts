#!/usr/bin/env node
// `design fonts [preset]`: installs a preset's font packages and writes the app's fonts.css.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

type Face = { family: string; pkg: string };
type Tokens = {
  font: { monoPkg: string };
  fontPresets: Record<string, { label: string; body: Face; heading: Face }>;
  defaultFontPreset: string;
};

// Read from the built JSON, not tokens.ts: Node won't strip types inside node_modules.
const tokens: Tokens = JSON.parse(readFileSync(new URL("../dist/tokens.json", import.meta.url), "utf8"));
const marker = "Written by `design fonts";

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const name = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--out");
const out = resolve(option("out") ?? "src/styles/fonts.css");

if (!name) {
  console.log(`Font presets (default: ${tokens.defaultFontPreset})\n`);
  for (const [key, p] of Object.entries(tokens.fontPresets)) console.log(`  ${key.padEnd(12)}${p.label}`);
  console.log("\nUsage: design fonts <preset> [--out src/styles/fonts.css] [--no-install] [--force]");
  process.exit(0);
}

const preset = tokens.fontPresets[name];
if (!preset) {
  console.error(`No preset "${name}". Pick one of: ${Object.keys(tokens.fontPresets).join(", ")}`);
  process.exit(1);
}

const previous = existsSync(out) ? readFileSync(out, "utf8") : undefined;
if (previous !== undefined && !previous.includes(marker) && !flag("force")) {
  console.error(`${out} exists and wasn't written by this command. Pass --force to replace it.`);
  process.exit(1);
}

const pkgs = [...new Set([preset.body.pkg, preset.heading.pkg, tokens.font.monoPkg])];

if (!flag("no-install")) {
  const pm = existsSync("pnpm-lock.yaml") ? "pnpm" : existsSync("bun.lock") || existsSync("bun.lockb") ? "bun" : existsSync("yarn.lock") ? "yarn" : "npm";
  const cmd = [pm === "npm" ? "install" : "add", ...pkgs];
  try {
    execFileSync(pm, cmd, { stdio: "inherit" });
  } catch {
    console.error(`\nInstalling the fonts failed. Run \`${pm} ${cmd.join(" ")}\` yourself, then rerun with --no-install.`);
    process.exit(1);
  }
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(
  out,
  `/* ${marker} ${name}\`. Run it again to switch presets. */\n` +
    pkgs.map((p) => `@import "${p}";`).join("\n") +
    `\n@import "@afiefabd/design/fonts/${name}.css";\n`,
);
console.log(`\nWrote ${out} (${preset.label}).`);

const unused = [...(previous ?? "").matchAll(/@import "(@fontsource[^"]+)"/g)].map((m) => m[1]).filter((p) => !pkgs.includes(p));
if (unused.length) console.log(`No longer used: ${unused.join(", ")}. Remove them if nothing else imports them.`);
if (previous === undefined) console.log(`Import it in your global CSS, after "@afiefabd/design/tailwind.css".`);
