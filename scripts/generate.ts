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

const rem = (n: number) => `${+(n / 16).toFixed(4)}rem`;
const bezier = (p: number[]) => `cubic-bezier(${p.join(", ")})`;
const shadowCss = (layers: (typeof t.shadow)["light"]["raised"]) =>
  layers
    .map((l) => `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${l.color}`)
    .join(", ");
const camel = (s: string) => s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

const failures = t.accentNames.flatMap((accent) =>
  t.themes.flatMap((theme) =>
    t.contrastPairs.flatMap(([fg, bg, min]) => {
      const c = t.accentColors[accent][theme];
      const ratio = wcagContrast(parseColor(c[fg]), parseColor(c[bg]));
      return ratio < min ? [`${accent} ${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${min}:1`] : [];
    }),
  ),
);
if (failures.length) throw new Error(`Contrast too low:\n  ${failures.join("\n  ")}`);

// ---- CSS variables ----------------------------------------------------------

type Rules = { [selector: string]: Rules | string };

const controlVars = (pointer: keyof typeof t.control): Record<string, string> =>
  Object.fromEntries([
    ...Object.entries(t.control[pointer]).map(([k, v]) => [`control-${k}`, `${v}px`]),
    ["control-text", rem(t.controlText[pointer])],
  ]);
// Unlayered, so it beats Tailwind utilities (an input's `text-sm` would bring iOS zoom back),
// and `:root:root` so it wins over a plain `:root` wherever the shadcn CLI places it.
const touchVars: Rules = {
  "@media (pointer: coarse)": {
    ":root:root": Object.fromEntries(Object.entries(controlVars("coarse")).map(([k, v]) => [`--${k}`, v])),
    // iOS zooms into any field under 16px and never zooms back out.
    "input, textarea, select": { "font-size": "max(16px, 1em)" },
  },
};

const fontVars = (name: t.FontPresetName): Record<string, string> => {
  const { body, heading } = t.fontPresets[name];
  return {
    "font-sans": `${body.family}, ${t.font.fallback}`,
    "font-heading": `${heading.family}, ${t.font.fallback}`,
    ...Object.fromEntries(Object.entries(body.weight).map(([k, v]) => [`font-weight-${k}`, String(v)])),
    "heading-weight": String(heading.weight),
    "font-tracking": `${body.tracking}em`,
    "heading-tracking": `${heading.tracking}em`,
    "font-size-adjust": body.xHeight === t.font.xHeight ? "none" : String(t.font.xHeight),
  };
};

const headingFrom = 20;
// Type scale goes into plain CSS too, so stacks without Tailwind get it.
const typeVars = (): Record<string, string> =>
  Object.fromEntries(
    Object.entries(t.text).flatMap(([k, [size, leading, tracking]]) => [
      [`text-${k}`, rem(size)],
      [`text-${k}--line-height`, String(+(leading / size).toFixed(3))],
      [`text-${k}--letter-spacing`, `calc(${tracking}em + var(--${size >= headingFrom ? "heading" : "font"}-tracking))`],
    ]),
  );

const shared: Record<string, string> = {
  ...controlVars("fine"),
  "min-target": `${t.minTarget.web}px`,
  "control-leading": String(t.controlText.leading),
  radius: rem(t.radii.lg),
  ...Object.fromEntries(Object.entries(t.radii).map(([k, v]) => [`radius-${k}`, v === 9999 ? "9999px" : rem(v)])),
  ...fontVars(t.defaultFontPreset),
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

const accentVars = (accent: t.AccentPresetName, theme: t.Theme) => ({
  ...Object.fromEntries(t.accentRamps[accent][theme].accent.map((v, i) => [`accent-${i + 1}`, v])),
  ...Object.fromEntries(t.accentTokens.map((k) => [k, refVar(t.colorRefs[theme][k])])),
});
// Two classes deep on both sides, so they beat tokens.css's `.dark` whatever the
// import order. The dark rule comes last so a swatch inside a dark area wins, and it
// also matches a `.dark` area nested under the accent, which would otherwise reset to ink.
const accentRules: Rules = Object.fromEntries(
  t.accentNames.flatMap((a) => [
    [`[data-accent="${a}"]:not(.dark)`, Object.fromEntries(Object.entries(accentVars(a, "light")).map(([k, v]) => [`--${k}`, v]))],
    [`.dark[data-accent="${a}"], .dark [data-accent="${a}"], [data-accent="${a}"] .dark`, Object.fromEntries(Object.entries(accentVars(a, "dark")).map(([k, v]) => [`--${k}`, v]))],
  ]),
);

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

${toCss(accentRules, true)}

${toCss(touchVars, true)}
`,
);

// ---- Motion -----------------------------------------------------------------

// One nested-CSS tree feeds both the plain CSS file and the shadcn registry item.
// `@utility x` becomes `.x` in plain CSS so non-Tailwind stacks (Effect UI, UI SDK
// without Tailwind) get the same classes.

const enterFrom = { opacity: "0", transform: "scale(var(--enter-scale))" };
const composedShadow =
  "var(--tw-inset-shadow, 0 0 #0000), var(--tw-inset-ring-shadow, 0 0 #0000), var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)"; // design-ok: transparent fallback, as Tailwind writes it
// Radix keeps an element mounted only while a CSS animation runs, not a transition,
// so every class needs a keyframe exit for data-state="closed".
const radixExit = (name: string, duration: string) => ({
  "&[data-state='closed']": { animation: `${name} ${duration} var(--ease-out) forwards` },
});
const motion: Rules = {
  // Shadows differ per theme, so they're utilities over the variables, not theme keys.
  // They also keep Tailwind's ring-* working; the fallbacks cover stacks without Tailwind.
  "@utility shadow-raised": { "--tw-shadow": "var(--shadow-raised)", "box-shadow": composedShadow },
  "@utility shadow-overlay": { "--tw-shadow": "var(--shadow-overlay)", "box-shadow": composedShadow },
  // A pseudo-element keeps the drawn size unchanged, at a cost: it can't work on
  // replaced elements (native checkboxes), under overflow clipping, or on elements
  // that already use ::after. Positioned elements keep their own position.
  "@utility hit": {
    "@media (pointer: coarse)": {
      "&:where(:not(.absolute, .fixed, .sticky))": { position: "relative" },
      "&::after": {
        content: '""',
        position: "absolute",
        inset: "50% auto auto 50%",
        translate: "-50% -50%",
        width: "max(100%, var(--min-target))",
        height: "max(100%, var(--min-target))",
      },
    },
  },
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
    // Radix tooltips open as "delayed-open" or "instant-open", so match the suffix.
    "&[data-instant], &[data-state='instant-open']": { "transition-duration": "0ms" },
    "&[data-state$='open']": { "@starting-style": enterFrom },
    ...radixExit("ds-pop-out", "var(--duration-exit)"),
  },
  // Dialogs stay centred: they belong to the viewport, not a trigger.
  "@utility dialog": {
    transition: "opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out)",
    "&[data-starting-style], &[data-ending-style]": enterFrom,
    "&[data-ending-style]": { "transition-duration": "var(--duration-fast)" },
    "&[data-state='open']": { "@starting-style": enterFrom },
    ...radixExit("ds-pop-out", "var(--duration-fast)"),
  },
  "@utility sheet": {
    transition: "transform var(--duration-slow) var(--ease-drawer)",
    "&[data-starting-style], &[data-ending-style]": { transform: "translateY(100%)" },
    "&[data-state='open']": { "@starting-style": { transform: "translateY(100%)" } },
    ...radixExit("ds-sheet-out", "var(--duration-base)"),
  },
  "@utility fade": {
    transition: "opacity var(--duration-fast) var(--ease-out)",
    "&[data-starting-style], &[data-ending-style]": { opacity: "0" },
    "&[data-state='open']": { "@starting-style": { opacity: "0" } },
    ...radixExit("ds-fade-out", "var(--duration-fast)"),
  },
  "@keyframes ds-pop-out": { to: enterFrom },
  "@keyframes ds-sheet-out": { to: { transform: "translateY(100%)" } },
  "@keyframes ds-fade-out": { to: { opacity: "0" } },
  // Reduced motion keeps fades (they help comprehension) and drops movement.
  "@media (prefers-reduced-motion: reduce)": {
    ".press:active, .pop, .dialog, .sheet": { transform: "none !important" },
    ".pop[data-state='closed'], .dialog[data-state='closed'], .sheet[data-state='closed']": {
      "animation-name": "ds-fade-out",
    },
  },
};

const headingStyle: Rules = {
  "font-family": "var(--font-heading)",
  "font-weight": "var(--heading-weight)",
  "font-size-adjust": "none",
};

const typeUtils: Rules = { "@utility heading": headingStyle };

const base: Rules = {
  "@layer base": {
    ":root": { "color-scheme": "light" },
    ".dark": { "color-scheme": "dark" },
    "*": { "border-color": "var(--border)" },
    html: {
      "font-family": "var(--font-sans)",
      "font-size-adjust": "var(--font-size-adjust)",
      "-webkit-font-smoothing": "antialiased",
      "-webkit-tap-highlight-color": "transparent",
      "-webkit-text-size-adjust": "100%",
    },
    // Controls fire on tap without the double-tap-zoom wait, and a long press doesn't select their label.
    "button, [role='button'], [role='tab'], [role='menuitem'], [role='option'], [role='switch'], [role='checkbox']": {
      "touch-action": "manipulation",
      "user-select": "none",
      "-webkit-user-select": "none",
    },
    "a": { "touch-action": "manipulation" },

    body: {
      background: "var(--background)",
      color: "var(--foreground)",
      "font-size": "var(--text-sm)",
      "line-height": "var(--text-sm--line-height)",
      "letter-spacing": "var(--text-sm--letter-spacing)",
    },
    // shadcn renders dialog and sheet titles as h2; those carry data-slot and stay in the body font.
    ":is(h1, h2):not([data-slot])": { ...headingStyle, "letter-spacing": "var(--heading-tracking)" },
    ":is(h1, h2, h3, h4)": { "text-wrap": "balance" },
    p: { "text-wrap": "pretty" },
    ".tabular, td, time": { "font-variant-numeric": "tabular-nums" },
    ":focus-visible": { outline: "2px solid var(--ring)", "outline-offset": "1px" },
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
out("dist/base.css", `/* Generated from tokens/tokens.ts. Do not edit. */\n${toCss(base, true)}\n${toCss({ "@layer utilities": typeUtils }, true)}\n`);

// ---- Tailwind v4 + shadcn ---------------------------------------------------

const themeInline: Record<string, string> = {
  "spacing-control-sm": "var(--control-sm)",
  "spacing-control": "var(--control-md)",
  "spacing-control-lg": "var(--control-lg)",
  "spacing-control-row": "var(--control-row)",
  "spacing-control-field": "var(--control-field)",
  "spacing-control-item": "var(--control-item)",
  "spacing-control-pad": "var(--control-pad)",
  "spacing-control-pad-icon": "var(--control-pad-icon)",
  "text-control": "var(--control-text)",
  "text-control--line-height": "var(--control-leading)",
  "spacing-target": "var(--min-target)",
  ...Object.fromEntries((Object.keys(t.color.light) as t.ColorToken[]).map((k) => [`color-${k}`, `var(--${k})`])),
};

// Static values (not var()) so Tailwind can read them at build time.
// A theme key may never point at a variable of its own name (`--ease-out: var(--ease-out)`
// is a cycle and silently breaks the utility), so shared values are written out here.
const themeStatic: Record<string, string> = {
  ...Object.fromEntries(Object.entries(t.radii).map(([k, v]) => [`radius-${k}`, v === 9999 ? "9999px" : rem(v)])),
  "font-sans": fontVars(t.defaultFontPreset)["font-sans"],
  "font-mono": t.font.mono,
  ...Object.fromEntries(Object.entries(t.fontPresets[t.defaultFontPreset].body.weight).map(([k, v]) => [`font-weight-${k}`, String(v)])),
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

${toCss(typeUtils, false)}

${toCss(base, false)}
`,
);

const registryItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "afief",
  type: "registry:style",
  title: "Afief design system",
  description: "Tokens, type scale and Emil-style motion utilities.",
  dependencies: [t.fontPresets[t.defaultFontPreset].body.pkg, t.fontPresets[t.defaultFontPreset].heading.pkg, t.font.monoPkg].filter((p, i, all) => all.indexOf(p) === i),
  cssVars: {
    theme: { ...themeInline, ...themeStatic },
    // Shared values go to :root too: Tailwind drops theme variables no utility reads,
    // and the motion classes read these only through var().
    light: { ...shared, ...themed("light") },
    dark: themed("dark"),
  },
  css: { ...accentRules, ...touchVars, ...motion, ...typeUtils, ...base },
};
// `:root:root` so it wins over tokens.css and Tailwind's theme layer in any import order.
for (const name of Object.keys(t.fontPresets) as t.FontPresetName[]) {
  out(`dist/fonts/${name}.css`, `/* Generated from tokens/tokens.ts. Do not edit. */\n${block(":root:root", fontVars(name))}\n`);
}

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
      accentPresets: Object.fromEntries(
        t.accentNames.map((a) => [
          a,
          {
            label: t.accentPresets[a].label,
            ...Object.fromEntries(
              t.themes.map((th) => [th, Object.fromEntries(t.accentTokens.map((k) => [k, { oklch: t.accentColors[a][th][k], hex: hex(t.accentColors[a][th][k]) }]))]),
            ),
          },
        ]),
      ),
      defaultAccent: t.defaultAccent,
      weight: t.weight,
      font: t.font,
      fontPresets: t.fontPresets,
      defaultFontPreset: t.defaultFontPreset,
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

  enum Accent: String, CaseIterable {
${t.accentNames.map((a) => `    case ${a}`).join("\n")}

    var label: String {
      switch self {
${t.accentNames.map((a) => `      case .${a}: return "${t.accentPresets[a].label}"`).join("\n")}
      }
    }

${t.accentTokens
  .map(
    (k) => `    var ${camel(k)}: Color {
      switch self {
${t.accentNames.map((a) => `      case .${a}: return Color(UIColor { $0.userInterfaceStyle == .dark ? ${swiftColor(t.accentColors[a].dark[k])} : ${swiftColor(t.accentColors[a].light[k])} })`).join("\n")}
      }
    }`,
  )
  .join("\n\n")}
  }

  enum Text {
${Object.entries(t.text)
  .map(([k, [size, leading, tracking]]) => `    static let ${camel(k.replace(/^(\d)/, "x$1"))} = (size: CGFloat(${size}), lineHeight: CGFloat(${leading}), tracking: CGFloat(${n(size * tracking)}))`)
  .join("\n")}
  }

  enum Space {
${t.spacing.map((s) => `    static let s${s} = CGFloat(${s * t.spacingUnit})`).join("\n")}
  }

  /// Native apps are always touch, so they use the touch sizes. Controls under minTarget need .dsHitTarget().
  enum Control {
${Object.entries(t.control.coarse).map(([k, v]) => `    static let ${camel(k)} = CGFloat(${v})`).join("\n")}
    static let text = CGFloat(${t.controlText.coarse})
    static let minTarget = CGFloat(${t.minTarget.ios})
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

extension View {
  /// Grows the tap area to the touch target and lays out at that size, without changing how the control draws.
  func dsHitTarget() -> some View {
    frame(minWidth: DS.Control.minTarget, minHeight: DS.Control.minTarget).contentShape(Rectangle())
  }
}
`,
);

const argb = (v: string) => {
  const c = srgb(v);
  const h = (x: number) => Math.round(x * 255).toString(16).padStart(2, "0").toUpperCase();
  return `Color(0x${h(c.a)}${h(c.r)}${h(c.g)}${h(c.b)})`;
};
const colorKeys = Object.keys(t.color.light) as t.ColorToken[];
const kotlinPalette = (theme: t.Theme, accent: t.AccentPresetName = t.defaultAccent) =>
  colorKeys.map((k) => `    ${camel(k)} = ${argb(t.accentColors[accent][theme][k])},`).join("\n");
const pascal = (s: string) => s[0].toUpperCase() + s.slice(1);
// Compose springs take stiffness and damping ratio; convert from Apple's duration + bounce.
const kotlinSpring = ({ duration, bounce }: { duration: number; bounce: number }) =>
  `spring<Float>(dampingRatio = ${n(1 - bounce)}f, stiffness = ${n((2 * Math.PI / duration) ** 2)}f)`;

out(
  "dist/native/Tokens.kt",
  `
// Generated from tokens/tokens.ts. Do not edit.
package design.afief

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

data class DsColors(
${colorKeys.map((k) => `    val ${camel(k)}: Color,`).join("\n")}
)

enum class DsAccent(val label: String) { ${t.accentNames.map((a) => `${pascal(a)}("${t.accentPresets[a].label}")`).join(", ")} }

private val lightAccents = mapOf(
${t.accentNames.map((a) => `    DsAccent.${pascal(a)} to DsColors(\n${kotlinPalette("light", a).replace(/^/gm, "    ")}\n    ),`).join("\n")}
)

private val darkAccents = mapOf(
${t.accentNames.map((a) => `    DsAccent.${pascal(a)} to DsColors(\n${kotlinPalette("dark", a).replace(/^/gm, "    ")}\n    ),`).join("\n")}
)

val LightColors = lightAccents.getValue(DsAccent.${pascal(t.defaultAccent)})
val DarkColors = darkAccents.getValue(DsAccent.${pascal(t.defaultAccent)})

@Composable
fun dsColors(accent: DsAccent = DsAccent.${pascal(t.defaultAccent)}): DsColors =
    (if (isSystemInDarkTheme()) darkAccents else lightAccents).getValue(accent)

object DsText {
${Object.entries(t.text)
  .map(([k, [size, leading, tracking]]) => `    val ${camel(k.replace(/^(\d)/, "x$1"))} = Triple(${size}.sp, ${leading}.sp, ${tracking}.em)`)
  .join("\n")}
}

object DsSpace {
${t.spacing.map((s) => `    val s${s} = ${s * t.spacingUnit}.dp`).join("\n")}
}

object DsControl {
${Object.entries(t.control.coarse).map(([k, v]) => `    val ${camel(k)} = ${v}.dp`).join("\n")}
    val text = ${t.controlText.coarse}.sp
    val minTarget = ${t.minTarget.android}.dp
}

object DsRadius {
${Object.entries(t.radii).map(([k, v]) => `    val ${camel(k.replace(/^(\d)/, "x$1"))} = ${v}.dp`).join("\n")}
}

object DsMotion {
${Object.entries(t.duration).map(([k, v]) => `    const val ${k} = ${v}`).join("\n")}
${Object.entries(t.ease).map(([k, p]) => `    val ease${camel("-" + k)} = CubicBezierEasing(${p.map((x) => `${x}f`).join(", ")})`).join("\n")}
${Object.entries(t.spring).map(([k, sp]) => `    val ${k} = ${kotlinSpring(sp)}`).join("\n")}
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
