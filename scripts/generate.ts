// Writes every file in dist/ and registry/ from tokens/tokens.ts. Never edit those by hand.
//   pnpm tokens

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { formatHex8, parse, rgb, wcagContrast, type Color } from "culori";
import * as t from "../tokens/tokens.ts";

const root = resolve(import.meta.dirname, "..");
const files = new Map<string, string>();
const out = (path: string, body: string) => files.set(path, body.trimStart());

// ---- Values -----------------------------------------------------------------

function parseColor(value: string): Color {
  const c = parse(value);
  if (!c) throw new Error(`Can't parse colour ${value}`);
  return c;
}

const srgb = (value: string) => {
  const c = rgb(parseColor(value));
  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  return { r: clamp(c.r), g: clamp(c.g), b: clamp(c.b), a: c.alpha ?? 1 };
};

const px = (n: number) => `${n}px`;
const rem = (n: number) => `${+(n / 16).toFixed(4)}rem`;
const bezier = (p: number[]) => `cubic-bezier(${p.join(", ")})`;
const shadowCss = (layers: (typeof t.shadow)["light"]["raised"]) =>
  layers
    .map((l) => `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${l.color}`)
    .join(", ");
const camel = (s: string) => s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

const failures = t.themes.flatMap((theme) =>
  t.contrastPairs.flatMap(([fg, bg, min]) => {
    const ratio = wcagContrast(parseColor(t.color[theme][fg]), parseColor(t.color[theme][bg]));
    return ratio < min ? [`${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1`] : [];
  }),
);
if (failures.length) throw new Error(`Contrast too low:\n  ${failures.join("\n  ")}`);

// ---- CSS variables ----------------------------------------------------------

// Type and weight scale go into plain CSS too, so stacks without Tailwind get them.
const typeVars = (): Record<string, string> => ({
  ...Object.fromEntries(Object.entries(t.weight).map(([k, v]) => [`font-weight-${k}`, String(v)])),
  ...Object.fromEntries(
    Object.entries(t.text).flatMap(([k, [size, leading, tracking]]) => [
      [`text-${k}`, rem(size)],
      [`text-${k}--line-height`, String(+(leading / size).toFixed(3))],
      [`text-${k}--letter-spacing`, `${tracking}em`],
    ]),
  ),
});

const shared: Record<string, string> = {
  radius: rem(t.radii.lg),
  ...Object.fromEntries(Object.entries(t.radii).map(([k, v]) => [`radius-${k}`, v === 9999 ? "9999px" : rem(v)])),
  "font-sans": t.font.sans,
  "font-mono": t.font.mono,
  ...Object.fromEntries(Object.entries(t.ease).map(([k, v]) => [`ease-${k}`, bezier(v)])),
  ...Object.fromEntries(Object.entries(t.duration).map(([k, v]) => [`duration-${k}`, `${v}ms`])),
  "press-scale": String(t.pressScale),
  "enter-scale": String(t.enterScale),
};

const refVar = (ref: string) => (ref.startsWith("oklch(") ? ref : `var(--${ref})`);
const rampVars = (theme: t.Theme) =>
  Object.fromEntries(
    (Object.keys(t.hue) as t.Ramp[]).flatMap((ramp) => t.ramps[theme][ramp].map((v, i) => [`${ramp}-${i + 1}`, v])),
  );

const themed = (theme: t.Theme): Record<string, string> => ({
  ...rampVars(theme),
  ...Object.fromEntries(Object.entries(t.colorRefs[theme]).map(([k, ref]) => [k, refVar(ref)])),
  "shadow-raised": shadowCss(t.shadow[theme].raised),
  "shadow-overlay": shadowCss(t.shadow[theme].overlay),
});

const block = (selector: string, vars: Record<string, string>) =>
  `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  --${k}: ${v};`)
    .join("\n")}\n}`;

out(
  "dist/tokens.css",
  `
/* Generated from tokens/tokens.ts. Do not edit. */
${block(":root", { ...shared, ...typeVars(), ...themed("light") })}

${block(".dark", themed("dark"))}

:root { color-scheme: light; }
.dark { color-scheme: dark; }
`,
);

// ---- Motion -----------------------------------------------------------------

// One nested-CSS tree feeds both the plain CSS file and the shadcn registry item.
// `@utility x` becomes `.x` in plain CSS so non-Tailwind stacks (Effect UI, UI SDK
// without Tailwind) get the same classes.
type Rules = { [selector: string]: Rules | string };

const enterFrom = { opacity: "0", transform: "scale(var(--enter-scale))" };
const motion: Rules = {
  // Shadows differ per theme, so they're utilities over the variables, not theme keys.
  "@utility shadow-raised": { "box-shadow": "var(--shadow-raised)" },
  "@utility shadow-overlay": { "box-shadow": "var(--shadow-overlay)" },
  "@utility press": {
    transition: "transform var(--duration-press) var(--ease-out)",
    "&:active:not(:disabled, [aria-disabled='true'])": { transform: "scale(var(--press-scale))" },
  },
  // Menus, popovers, selects, tooltips. Works with Base UI / UI SDK (data-starting-style,
  // data-ending-style, --transform-origin) and Radix (data-state, its own origin variable).
  "@utility pop": {
    "transform-origin":
      "var(--transform-origin, var(--radix-popper-transform-origin, var(--radix-dropdown-menu-content-transform-origin, center)))",
    transition: "opacity var(--duration-fast) var(--ease-out), transform var(--duration-fast) var(--ease-out)",
    "&[data-starting-style], &[data-ending-style]": enterFrom,
    "&[data-ending-style]": { "transition-duration": "var(--duration-exit)" },
    "&[data-instant]": { "transition-duration": "0ms" },
    "&[data-state='open']": { "@starting-style": enterFrom },
    "&[data-state='closed']": { animation: "ds-pop-out var(--duration-exit) var(--ease-out) forwards" },
  },
  // Dialogs stay centred: they belong to the viewport, not a trigger.
  "@utility dialog": {
    transition: "opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out)",
    "&[data-starting-style], &[data-ending-style]": enterFrom,
    "&[data-ending-style]": { "transition-duration": "var(--duration-fast)" },
    "&[data-state='open']": { "@starting-style": enterFrom },
    "&[data-state='closed']": { animation: "ds-pop-out var(--duration-fast) var(--ease-out) forwards" },
  },
  "@utility sheet": {
    transition: "transform var(--duration-slow) var(--ease-drawer)",
    "&[data-starting-style], &[data-ending-style]": { transform: "translateY(100%)" },
    "&[data-state='open']": { "@starting-style": { transform: "translateY(100%)" } },
  },
  "@utility fade": {
    transition: "opacity var(--duration-fast) var(--ease-out)",
    "&[data-starting-style], &[data-ending-style]": { opacity: "0" },
    "&[data-state='open']": { "@starting-style": { opacity: "0" } },
  },
  "@keyframes ds-pop-out": { to: enterFrom },
  // Reduced motion keeps fades (they help comprehension) and drops movement.
  "@media (prefers-reduced-motion: reduce)": {
    ".press:active, .pop, .dialog, .sheet": { transform: "none !important" },
    ".pop[data-state='closed'], .dialog[data-state='closed']": { animation: "none" },
  },
};

function toCss(rules: Rules, plain: boolean, indent = ""): string {
  return Object.entries(rules)
    .map(([sel, body]) => {
      if (typeof body === "string") return `${indent}${sel}: ${body};`;
      const name = plain && sel.startsWith("@utility ") ? `.${sel.slice(9)}` : sel;
      return `${indent}${name} {\n${toCss(body, plain, indent + "  ")}\n${indent}}`;
    })
    .join("\n");
}

out("dist/motion.css", `/* Generated from tokens/tokens.ts. Do not edit. */\n${toCss(motion, true)}\n`);

// ---- Tailwind v4 + shadcn ---------------------------------------------------

const themeInline: Record<string, string> = {
  ...Object.fromEntries((Object.keys(t.color.light) as t.ColorToken[]).map((k) => [`color-${k}`, `var(--${k})`])),
};

// Static values (not var()) so Tailwind can read them at build time.
// A theme key may never point at a variable of its own name (`--ease-out: var(--ease-out)`
// is a cycle and silently breaks the utility), so shared values are written out here.
const themeStatic: Record<string, string> = {
  ...Object.fromEntries(Object.entries(t.radii).map(([k, v]) => [`radius-${k}`, v === 9999 ? "9999px" : rem(v)])),
  "font-sans": t.font.sans,
  "font-mono": t.font.mono,
  ...Object.fromEntries(Object.entries(t.ease).map(([k, v]) => [`ease-${k}`, bezier(v)])),
  ...typeVars(),
};

for (const [k, v] of Object.entries({ ...themeInline, ...themeStatic })) {
  if (v === `var(--${k})`) throw new Error(`Theme key --${k} points at itself`);
}

out(
  "dist/tailwind.css",
  `
/* Generated from tokens/tokens.ts. Do not edit.
   Use after \`@import "tailwindcss";\` in your app's global CSS. */
@import "./tokens.css";

@custom-variant dark (&:is(.dark *));

${block("@theme inline", themeInline)}

${block("@theme", themeStatic)}

${toCss(motion, false)}

@layer base {
  * { border-color: var(--border); outline-color: color-mix(in oklch, var(--ring) 50%, transparent); }
  html { font-family: var(--font-sans); font-feature-settings: "cv11", "ss01"; -webkit-font-smoothing: antialiased; }
  body { background: var(--background); color: var(--foreground); font-size: var(--text-sm); line-height: var(--text-sm--line-height); }
  :is(h1, h2, h3, h4) { text-wrap: balance; }
  p { text-wrap: pretty; }
  .tabular, td, time { font-variant-numeric: tabular-nums; }
}
`,
);

// shadcn registry item: `npx shadcn add https://design.afiefabd.com/r/afief.json`
// installs the theme and motion utilities into any shadcn app.
const registryItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "afief",
  type: "registry:style",
  title: "Afief design system",
  description: "Tokens, type scale and Emil-style motion utilities.",
  dependencies: ["@fontsource-variable/inter", "@fontsource-variable/jetbrains-mono"],
  cssVars: {
    theme: { ...themeInline, ...themeStatic, ...shared },
    light: themed("light"),
    dark: themed("dark"),
  },
  css: motion,
};
out("registry/afief.json", JSON.stringify(registryItem, null, 2) + "\n");
out(
  "registry.json",
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "afief",
      homepage: "https://design.afiefabd.com",
      items: [{ ...registryItem, $schema: undefined }],
    },
    null,
    2,
  ) + "\n",
);

// ---- JSON + native ----------------------------------------------------------

const hex = (v: string) => formatHex8(parseColor(v)) ?? v;

out(
  "dist/tokens.json",
  JSON.stringify(
    {
      color: Object.fromEntries(
        t.themes.map((th) => [th, Object.fromEntries(Object.entries(t.color[th]).map(([k, v]) => [k, { oklch: v, hex: hex(v) }]))]),
      ),
      weight: t.weight,
      text: Object.fromEntries(Object.entries(t.text).map(([k, [size, leading, tracking]]) => [k, { size, leading, tracking }])),
      spacing: Object.fromEntries(t.spacing.map((s) => [s, s * t.spacingUnit])),
      radius: t.radii,
      shadow: t.shadow,
      ease: t.ease,
      duration: t.duration,
      spring: t.spring,
      pressScale: t.pressScale,
      enterScale: t.enterScale,
    },
    null,
    2,
  ) + "\n",
);

const n = (x: number) => +x.toFixed(4);
const swiftColor = (v: string) => {
  const c = srgb(v);
  return `UIColor(red: ${n(c.r)}, green: ${n(c.g)}, blue: ${n(c.b)}, alpha: ${n(c.a)})`;
};

out(
  "dist/native/Tokens.swift",
  `
// Generated from tokens/tokens.ts. Do not edit.
import SwiftUI
import UIKit

enum DS {
  enum Colors {
${(Object.keys(t.color.light) as t.ColorToken[])
  .map(
    (k) =>
      `    static let ${camel(k)} = Color(UIColor { $0.userInterfaceStyle == .dark ? ${swiftColor(t.color.dark[k])} : ${swiftColor(t.color.light[k])} })`,
  )
  .join("\n")}
  }

  enum Text {
${Object.entries(t.text)
  .map(([k, [size, leading, tracking]]) => `    static let ${camel(k.replace(/^(\d)/, "x$1"))} = (size: CGFloat(${size}), lineHeight: CGFloat(${leading}), tracking: CGFloat(${n(size * tracking)}))`)
  .join("\n")}
  }

  enum Space {
${t.spacing.map((s) => `    static let s${s} = CGFloat(${s * t.spacingUnit})`).join("\n")}
  }

  enum Radius {
${Object.entries(t.radii).map(([k, v]) => `    static let ${camel(k.replace(/^(\d)/, "x$1"))} = CGFloat(${v})`).join("\n")}
  }

  enum Motion {
${Object.entries(t.duration).map(([k, v]) => `    static let ${k} = ${v / 1000}`).join("\n")}
${Object.entries(t.ease).map(([k, p]) => `    static func ${camel(k)}(_ duration: Double = base) -> Animation { .timingCurve(${p.join(", ")}, duration: duration) }`).join("\n")}
${Object.entries(t.spring).map(([k, s]) => `    static let ${k} = Animation.spring(duration: ${s.duration}, bounce: ${s.bounce})`).join("\n")}
    static let pressScale = CGFloat(${t.pressScale})
    static let enterScale = CGFloat(${t.enterScale})
  }
}
`,
);

const argb = (v: string) => {
  const c = srgb(v);
  const h = (x: number) => Math.round(x * 255).toString(16).padStart(2, "0").toUpperCase();
  return `Color(0x${h(c.a)}${h(c.r)}${h(c.g)}${h(c.b)})`;
};
const kotlinColors = (theme: t.Theme) =>
  (Object.keys(t.color[theme]) as t.ColorToken[]).map((k) => `    val ${camel(k)} = ${argb(t.color[theme][k])}`).join("\n");

out(
  "dist/native/Tokens.kt",
  `
// Generated from tokens/tokens.ts. Do not edit.
package design.afief

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

object LightColors {
${kotlinColors("light")}
}

object DarkColors {
${kotlinColors("dark")}
}

object DsText {
${Object.entries(t.text)
  .map(([k, [size, leading, tracking]]) => `    val ${camel(k.replace(/^(\d)/, "x$1"))} = Triple(${size}.sp, ${leading}.sp, ${tracking}.em)`)
  .join("\n")}
}

object DsSpace {
${t.spacing.map((s) => `    val s${s} = ${s * t.spacingUnit}.dp`).join("\n")}
}

object DsRadius {
${Object.entries(t.radii).map(([k, v]) => `    val ${camel(k.replace(/^(\d)/, "x$1"))} = ${v}.dp`).join("\n")}
}

object DsMotion {
${Object.entries(t.duration).map(([k, v]) => `    const val ${k} = ${v}`).join("\n")}
${Object.entries(t.ease).map(([k, p]) => `    val ease${camel("-" + k)} = CubicBezierEasing(${p.map((x) => `${x}f`).join(", ")})`).join("\n")}
    const val pressScale = ${t.pressScale}f
    const val enterScale = ${t.enterScale}f
}
`,
);

for (const [path, body] of files) {
  const full = resolve(root, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, body);
}
console.log(`Wrote ${files.size} files.`);
