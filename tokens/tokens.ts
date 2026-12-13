// The single source of truth. Every file in dist/ is generated from this one.
// Change a value here, then run `pnpm tokens`.

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

// Color names match shadcn/ui's variables so shadcn components work untouched.
// `faint`, `success` and `warning` are ours.
const light = {
  background: "oklch(0.992 0.001 270)",
  foreground: "oklch(0.215 0.008 270)",
  card: "oklch(1 0 0)",
  "card-foreground": "oklch(0.215 0.008 270)",
  popover: "oklch(1 0 0)",
  "popover-foreground": "oklch(0.215 0.008 270)",
  primary: "oklch(0.52 0.19 274)",
  "primary-foreground": "oklch(0.99 0 0)",
  secondary: "oklch(0.962 0.003 270)",
  "secondary-foreground": "oklch(0.215 0.008 270)",
  muted: "oklch(0.962 0.003 270)",
  "muted-foreground": "oklch(0.49 0.012 270)",
  faint: "oklch(0.62 0.01 270)",
  accent: "oklch(0.955 0.004 270)",
  "accent-foreground": "oklch(0.215 0.008 270)",
  destructive: "oklch(0.56 0.21 25)",
  success: "oklch(0.56 0.14 155)",
  warning: "oklch(0.64 0.15 70)",
  border: "oklch(0.915 0.004 270)",
  input: "oklch(0.885 0.005 270)",
  ring: "oklch(0.62 0.16 274)",
  "chart-1": "oklch(0.58 0.17 274)",
  "chart-2": "oklch(0.64 0.13 185)",
  "chart-3": "oklch(0.7 0.15 75)",
  "chart-4": "oklch(0.6 0.19 330)",
  "chart-5": "oklch(0.62 0.15 145)",
  sidebar: "oklch(0.978 0.002 270)",
  "sidebar-foreground": "oklch(0.215 0.008 270)",
  "sidebar-primary": "oklch(0.52 0.19 274)",
  "sidebar-primary-foreground": "oklch(0.99 0 0)",
  "sidebar-accent": "oklch(0.945 0.004 270)",
  "sidebar-accent-foreground": "oklch(0.215 0.008 270)",
  "sidebar-border": "oklch(0.915 0.004 270)",
  "sidebar-ring": "oklch(0.62 0.16 274)",
};

export type ColorToken = keyof typeof light;

const dark: Record<ColorToken, string> = {
  background: "oklch(0.145 0.004 270)",
  foreground: "oklch(0.965 0.002 270)",
  card: "oklch(0.18 0.005 270)",
  "card-foreground": "oklch(0.965 0.002 270)",
  popover: "oklch(0.2 0.006 270)",
  "popover-foreground": "oklch(0.965 0.002 270)",
  primary: "oklch(0.555 0.18 274)",
  "primary-foreground": "oklch(0.99 0 0)",
  secondary: "oklch(0.235 0.006 270)",
  "secondary-foreground": "oklch(0.965 0.002 270)",
  muted: "oklch(0.235 0.006 270)",
  "muted-foreground": "oklch(0.71 0.01 270)",
  faint: "oklch(0.56 0.01 270)",
  accent: "oklch(0.25 0.007 270)",
  "accent-foreground": "oklch(0.965 0.002 270)",
  destructive: "oklch(0.66 0.19 25)",
  success: "oklch(0.72 0.14 155)",
  warning: "oklch(0.8 0.14 75)",
  border: "oklch(1 0 0 / 8%)",
  input: "oklch(1 0 0 / 12%)",
  ring: "oklch(0.68 0.15 274)",
  "chart-1": "oklch(0.66 0.16 274)",
  "chart-2": "oklch(0.72 0.12 185)",
  "chart-3": "oklch(0.8 0.14 75)",
  "chart-4": "oklch(0.7 0.17 330)",
  "chart-5": "oklch(0.72 0.14 145)",
  sidebar: "oklch(0.165 0.005 270)",
  "sidebar-foreground": "oklch(0.965 0.002 270)",
  "sidebar-primary": "oklch(0.555 0.18 274)",
  "sidebar-primary-foreground": "oklch(0.99 0 0)",
  "sidebar-accent": "oklch(0.235 0.006 270)",
  "sidebar-accent-foreground": "oklch(0.965 0.002 270)",
  "sidebar-border": "oklch(1 0 0 / 6%)",
  "sidebar-ring": "oklch(0.68 0.15 274)",
};

export const color: Record<Theme, Record<ColorToken, string>> = { light, dark };

// Text that must stay readable on its background. The generator fails if any
// pair drops below its minimum WCAG contrast in either theme.
export const contrastPairs: [fg: ColorToken, bg: ColorToken, min: number][] = [
  ["foreground", "background", 7],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["faint", "background", 3],
  ["primary-foreground", "primary", 4.5],
  ["popover-foreground", "popover", 7],
  ["accent-foreground", "accent", 7],
  ["sidebar-foreground", "sidebar", 7],
];

export const font = {
  sans: '"Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace',
};

// Variable-font weights between the usual steps read crisper at small sizes.
export const weight = { regular: 400, medium: 510, semibold: 590, bold: 680 };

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

// Base radius. shadcn derives sm…4xl from it on the web.
export const radius = 8;
export const radii = { xs: 4, sm: 6, md: 8, lg: 10, xl: 14, full: 9999 };

type ShadowLayer = { x: number; y: number; blur: number; spread: number; color: string; inset?: boolean };

// Raised = menus, popovers, cards that float. Overlay = dialogs and sheets.
// Dark mode leans on a hairline ring and a top highlight, because soft shadows vanish on dark grounds.
export const shadow: Record<Theme, Record<"raised" | "overlay", ShadowLayer[]>> = {
  light: {
    raised: [
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(0.215 0.008 270 / 7%)" },
      { x: 0, y: 4, blur: 12, spread: -2, color: "oklch(0.215 0.008 270 / 10%)" },
    ],
    overlay: [
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(0.215 0.008 270 / 7%)" },
      { x: 0, y: 16, blur: 40, spread: -8, color: "oklch(0.215 0.008 270 / 22%)" },
    ],
  },
  dark: {
    raised: [
      { x: 0, y: 1, blur: 0, spread: 0, color: "oklch(1 0 0 / 5%)", inset: true },
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(1 0 0 / 9%)" },
      { x: 0, y: 8, blur: 24, spread: -4, color: "oklch(0 0 0 / 50%)" },
    ],
    overlay: [
      { x: 0, y: 1, blur: 0, spread: 0, color: "oklch(1 0 0 / 6%)", inset: true },
      { x: 0, y: 0, blur: 0, spread: 1, color: "oklch(1 0 0 / 10%)" },
      { x: 0, y: 24, blur: 64, spread: -12, color: "oklch(0 0 0 / 70%)" },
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
