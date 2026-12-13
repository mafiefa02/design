import { clampChroma } from "culori";

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

// ---- Color ------------------------------------------------------------------
//
// Two tiers. Ramps are primitives: 12 steps per hue, Radix-style, where each step
// has a job (1 page, 2 subtle surface, 3 control, 4 hover, 5 selected, 6 separator,
// 7 border, 8 strong border / focus, 9 solid fill, 10 fill hover, 11 secondary
// text, 12 primary text). Semantic tokens point at a step and are the only tier
// components use. Change `hue.accent` and the whole system re-brands.

// Accent is a clear cobalt, bluer than Linear's indigo (~275). Grays lean the same way so they sit with it.
export const hue = { neutral: 255, accent: 256, danger: 25, warning: 75, success: 155 };
export type Ramp = keyof typeof hue;
export const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export type Step = (typeof steps)[number];

// OKLCH lightness per step. Finer at the light end; dark mode is its own scale, not a mirror.
const lightness: Record<Theme, number[]> = {
  light: [0.993, 0.982, 0.963, 0.946, 0.929, 0.906, 0.872, 0.8, 0.52, 0.47, 0.49, 0.215],
  dark: [0.145, 0.178, 0.21, 0.243, 0.272, 0.305, 0.355, 0.44, 0.555, 0.63, 0.735, 0.965],
};

// Vividness peaks at the solid step and fades at both ends. Dark mode runs calmer.
const vivid = [0.006, 0.014, 0.03, 0.045, 0.06, 0.075, 0.095, 0.125, 0.19, 0.18, 0.15, 0.05];
const chroma = (ramp: Ramp, theme: Theme, i: number) => {
  if (ramp === "neutral") return i >= 8 && i <= 10 ? 0.01 : 0.005;
  const scale = (theme === "dark" ? 0.88 : 1) * (ramp === "warning" ? 0.85 : 1);
  return vivid[i] * scale;
};

// Warning's solid step sits lighter: amber at L 0.52 turns brown.
const stepLightness = (ramp: Ramp, theme: Theme, i: number) =>
  ramp === "warning" && theme === "light" && (i === 8 || i === 9) ? 0.72 + (i - 8) * -0.04 : lightness[theme][i];

// Chroma is pulled back into sRGB so browsers, the contrast check and native apps
// all see the same color.
const oklch = (l: number, c: number, h: number) => {
  const fit = clampChroma({ mode: "oklch", l, c, h }, "oklch");
  return `oklch(${+l.toFixed(3)} ${+(fit.c ?? 0).toFixed(3)} ${h})`;
};

export const ramps = Object.fromEntries(
  themes.map((theme) => [
    theme,
    Object.fromEntries(
      (Object.keys(hue) as Ramp[]).map((ramp) => [
        ramp,
        steps.map((_, i) => oklch(stepLightness(ramp, theme, i), chroma(ramp, theme, i), hue[ramp])),
      ]),
    ),
  ]),
) as Record<Theme, Record<Ramp, string[]>>;

type Ref = `${Ramp}-${Step}` | `oklch(${string})`;

// Names match shadcn/ui's variables so shadcn components work untouched.
// `faint`, `success` and `warning` are ours.
const semantic = (theme: Theme) =>
  ({
    background: "neutral-1",
    foreground: "neutral-12",
    card: theme === "light" ? "oklch(1 0 0)" : "neutral-2",
    "card-foreground": "neutral-12",
    popover: theme === "light" ? "oklch(1 0 0)" : "neutral-3",
    "popover-foreground": "neutral-12",
    primary: "accent-9",
    "primary-foreground": "oklch(0.99 0 0)",
    secondary: "neutral-3",
    "secondary-foreground": "neutral-12",
    muted: "neutral-3",
    "muted-foreground": "neutral-11",
    faint: theme === "light" ? `oklch(0.6 0.01 ${hue.neutral})` : `oklch(0.56 0.01 ${hue.neutral})`,
    accent: "neutral-4",
    "accent-foreground": "neutral-12",
    destructive: theme === "light" ? "danger-9" : "danger-10",
    success: "success-11",
    warning: "warning-11",
    border: "neutral-6",
    input: "neutral-7",
    ring: "accent-9",
    "chart-1": "accent-9",
    "chart-2": "oklch(0.68 0.12 185)",
    "chart-3": "oklch(0.76 0.14 75)",
    "chart-4": "oklch(0.64 0.18 330)",
    "chart-5": "oklch(0.66 0.14 145)",
    sidebar: "neutral-2",
    "sidebar-foreground": "neutral-12",
    "sidebar-primary": "accent-9",
    "sidebar-primary-foreground": "oklch(0.99 0 0)",
    "sidebar-accent": "neutral-4",
    "sidebar-accent-foreground": "neutral-12",
    "sidebar-border": "neutral-6",
    "sidebar-ring": "accent-9",
  }) satisfies Record<string, Ref>;

export type ColorToken = keyof ReturnType<typeof semantic>;

export const colorRefs: Record<Theme, Record<ColorToken, Ref>> = { light: semantic("light"), dark: semantic("dark") };

export const resolve = (theme: Theme, ref: Ref): string => {
  if (ref.startsWith("oklch(")) return ref;
  const [ramp, step] = ref.split("-") as [Ramp, string];
  return ramps[theme][ramp][Number(step) - 1];
};

export const color = Object.fromEntries(
  themes.map((theme) => [
    theme,
    Object.fromEntries(Object.entries(colorRefs[theme]).map(([k, ref]) => [k, resolve(theme, ref)])),
  ]),
) as Record<Theme, Record<ColorToken, string>>;

// Text that must stay readable on its background. The generator fails if any
// pair drops below its minimum WCAG contrast in either theme.
export const contrastPairs: [fg: ColorToken, bg: ColorToken, min: number][] = [
  ["foreground", "background", 7],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["muted-foreground", "accent", 4.5],
  ["faint", "background", 3],
  ["primary-foreground", "primary", 4.5],
  ["popover-foreground", "popover", 7],
  ["accent-foreground", "accent", 7],
  ["sidebar-foreground", "sidebar", 7],
  ["destructive", "background", 4.5],
  ["destructive", "secondary", 4.5],
  ["success", "background", 4.5],
  ["warning", "background", 4.5],
  ["ring", "background", 3],
];

// A preset is a whole type voice: body font for text and controls, heading font for
// page and section titles (20px and up). Weights and tracking travel with the font
// because each family looks right at different values.
// Tracking is added to the type scale's own tracking: `body` on sizes up to `lg`,
// `heading` on `xl` and up.
type Face = { family: string; pkg: string };
export type FontPreset = {
  label: string;
  body: Face & { weight: { regular: number; medium: number; semibold: number; bold: number }; tracking: number };
  heading: Face & { weight: number; tracking: number };
};

const jakarta: Face = { family: '"Plus Jakarta Sans Variable", "Plus Jakarta Sans"', pkg: "@fontsource-variable/plus-jakarta-sans" };
const jakartaBody = { ...jakarta, weight: { regular: 400, medium: 500, semibold: 650, bold: 700 }, tracking: 0.012 };

export const fontPresets = {
  jakarta: { label: "Plus Jakarta Sans for everything", body: jakartaBody, heading: { ...jakarta, weight: 700, tracking: -0.006 } },
  bricolage: {
    label: "Bricolage Grotesque headings, Plus Jakarta Sans text",
    body: jakartaBody,
    heading: { family: '"Bricolage Grotesque Variable", "Bricolage Grotesque"', pkg: "@fontsource-variable/bricolage-grotesque", weight: 650, tracking: -0.006 },
  },
  calm: {
    label: "Manrope headings, DM Sans text",
    body: { family: '"DM Sans Variable", "DM Sans"', pkg: "@fontsource-variable/dm-sans", weight: { regular: 400, medium: 500, semibold: 600, bold: 700 }, tracking: 0 },
    heading: { family: '"Manrope Variable", "Manrope"', pkg: "@fontsource-variable/manrope", weight: 700, tracking: -0.006 },
  },
} satisfies Record<string, FontPreset>;
export type FontPresetName = keyof typeof fontPresets;
export const defaultFontPreset: FontPresetName = "jakarta";

export const font = {
  fallback: "ui-sans-serif, system-ui, sans-serif",
  mono: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace',
  monoPkg: "@fontsource-variable/jetbrains-mono",
  // Every preset's text is scaled to this x-height, so 13px reads as 13px in any font
  // and the control sizes stay right. Headings keep their natural size.
  xHeight: 0.546,
};

export const weight = fontPresets[defaultFontPreset].body.weight;

// [size px, line-height px, letter-spacing em]. App UI text defaults to `sm`.
export const text: Record<string, [size: number, leading: number, tracking: number]> = {
  "2xs": [11, 16, 0.01],
  xs: [12, 16, 0],
  sm: [13, 20, 0],
  base: [14, 22, -0.003],
  lg: [16, 24, -0.006],
  xl: [20, 28, -0.012],
  "2xl": [24, 32, -0.016],
  "3xl": [32, 40, -0.02],
  "4xl": [48, 52, -0.024],
  "5xl": [64, 68, -0.028],
};

// Tailwind's own 4px spacing scale is kept on the web; native gets it from here.
export const spacingUnit = 4;
export const spacing = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24];

// Controls. A mouse is precise, so desktop stays dense. On touch screens controls draw
// only a little taller (Android's own buttons look 40dp), with bigger text and padding so
// they keep their shape; `hit` stretches the tap area to the full touch target.
// Fields and menu items draw at the full 44: `hit` can't wrap an <input>, and menu items
// sit flush, where stretched tap areas would overlap.
export const control = {
  fine: { sm: 24, md: 28, lg: 32, row: 36, field: 28, item: 28, pad: 10, "pad-icon": 8 },
  coarse: { sm: 32, md: 40, lg: 44, row: 44, field: 44, item: 44, pad: 14, "pad-icon": 12 },
};
// Control label size in px, separate because it scales with the reader's font setting.
export const controlText = { fine: 13, coarse: 15, leading: 1.25 };
export const minTarget = { ios: 44, android: 48, web: 48 };

// Fixed steps instead of shadcn's multiples of one base, so nesting stays exact:
// an 8px item inside a menu with 4px padding needs a 12px menu (8 + 4).
export const radii = { sm: 6, md: 8, lg: 10, xl: 12, "2xl": 16, full: 9999 };

type ShadowLayer = { x: number; y: number; blur: number; spread: number; color: string; inset?: boolean };

// Raised = menus, popovers, cards that float. Overlay = dialogs and sheets.
// One even hairline ring, then a soft shadow held close to the surface. No top highlight:
// it doubled the top edge. Dark mode needs a stronger shadow to show at all.
export const shadow: Record<Theme, Record<"raised" | "overlay", ShadowLayer[]>> = {
  light: {
    raised: [
      { x: 0, y: 0, blur: 0, spread: 1, color: `oklch(0.215 0.008 ${hue.neutral} / 9%)` },
      { x: 0, y: 2, blur: 8, spread: -2, color: `oklch(0.215 0.008 ${hue.neutral} / 8%)` },
    ],
    overlay: [
      { x: 0, y: 0, blur: 0, spread: 1, color: `oklch(0.215 0.008 ${hue.neutral} / 9%)` },
      { x: 0, y: 12, blur: 32, spread: -12, color: `oklch(0.215 0.008 ${hue.neutral} / 16%)` },
    ],
  },
  dark: {
    raised: [
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(1 0 0 / 8%)" },
      { x: 0, y: 4, blur: 16, spread: -4, color: "oklch(0 0 0 / 40%)" },
    ],
    overlay: [
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(1 0 0 / 9%)" },
      { x: 0, y: 16, blur: 40, spread: -12, color: "oklch(0 0 0 / 55%)" },
    ],
  },
};

// Motion follows Emil Kowalski's rules: ease-out for anything entering or exiting,
// nothing slower than 300ms in product UI, and exits faster than enters.
export const ease = {
  out: [0.23, 1, 0.32, 1],
  "in-out": [0.77, 0, 0.175, 1],
  drawer: [0.32, 0.72, 0, 1],
} satisfies Record<string, [number, number, number, number]>;

export const duration = {
  press: 120,
  exit: 120,
  fast: 160,
  base: 200,
  slow: 300,
};

// For Motion (web) and SwiftUI/Compose springs. Bounce stays at 0 in product UI.
export const spring = {
  snappy: { duration: 0.3, bounce: 0 },
  smooth: { duration: 0.45, bounce: 0 }, // design-ok: springs settle, they have no fixed end
  playful: { duration: 0.5, bounce: 0.2 }, // design-ok: springs settle, they have no fixed end
};

export const pressScale = 0.97;
export const enterScale = 0.96;
