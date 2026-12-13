# DESIGN.md

The rules for every app Afief builds. Read this in full before you build, change, or review UI. Values live in `tokens/tokens.ts`; this file says how to use them and why.

Two kinds of entries:

- **Rules** come from Afief. Each has a reason and a dated comment with his words. Add one only through `/learn-taste` and his approval.
- **Specs** are the system's current defaults (sizes, steps, anatomy). They hold until he corrects one; then the correction becomes a rule.

The feel: Linear's calm, dense precision, with Emil Kowalski's motion. Quiet surfaces, one accent, fast feedback, nothing decorative.

## Stack

- **Rule. Web UI starts from `shadcn/ui`.** If no shadcn component covers the need, stop and ask Afief to run `/pick-ui-library`. Headless behavior can come from UI SDK or Effect UI; style it with these tokens.
  Why: one component source keeps behavior and look consistent across apps.
  <!-- 2026-12-13, from his CLAUDE.md: "shadcn/ui is my default UI component registry" -->
- **Spec.** Install the theme with `npx shadcn@latest add https://design.afiefabd.com/r/afief.json` plus the two web fonts, or copy `dist/` (see `skill/SKILL.md`).
- **Spec.** Icons are Lucide at 16px with `strokeWidth={1.5}` beside 13px text, colored with `currentColor`.

## Color

- **Spec. Two tiers.** Ramps are primitives: `--neutral-*`, `--accent-*`, `--danger-*`, `--warning-*`, `--success-*`, 12 steps each. Components never use ramps directly; they use semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`, `bg-primary`). If a role has no token, add one in `tokens.ts`.

  | Step | Job | Step | Job |
  | --- | --- | --- | --- |
  | 1 | Page background | 7 | Input border |
  | 2 | Subtle surface (sidebar, dark cards) | 8 | Strong border |
  | 3 | Control background | 9 | Solid fill, focus ring |
  | 4 | Hover | 10 | Fill hover |
  | 5 | Selected | 11 | Secondary text |
  | 6 | Separator | 12 | Primary text |

- **Spec. One accent.** `hue.accent` in `tokens.ts` re-brands everything. Fill exactly one primary action per view with `bg-primary`; every other button stays neutral.
- **Spec. Text has three levels.** `text-foreground` for content, `text-muted-foreground` for secondary, `text-faint` for metadata and hints (3:1 minimum, so never for anything a person must read to act).
- **Spec. Status colors are text, not fills.** `text-destructive`, `text-success`, `text-warning`, always with an icon or word, never color alone. A destructive action is red text on a neutral button. A solid red fill is only for the final confirm in a dialog, and only in light mode (white on dark-mode red is 3.66:1).
- **Spec. No raw colors.** No hex, `rgb()`, or palette classes like `bg-blue-500`. `pnpm check` flags them.
- **Spec. Both themes always.** Every screen works in light and dark. The generator refuses to build if any text pair drops below its contrast minimum.

## Typography

- **Spec. Inter Variable for UI, JetBrains Mono for code,** with `cv11` and `ss01` on. Weights: 400 body, 510 medium (labels, buttons, emphasis), 590 semibold (headings), 680 bold (rare). Never under 400 below 18px.
- **Spec. App UI is 13px (`text-sm`).** This is a dense professional tool, the reason `better-typography` accepts below its 14px default. Long-form reading (docs, articles) uses `text-base` or `text-lg` with a 60–75 character measure.

  | Token | Size / line-height | Use |
  | --- | --- | --- |
  | `text-2xs` | 11 / 16 | Badges in tight spots, rare |
  | `text-xs` | 12 / 16 | Metadata, timestamps, shortcuts |
  | `text-sm` | 13 / 20 | Default: controls, lists, body |
  | `text-base` | 14 / 22 | Reading text in the app |
  | `text-lg` | 16 / 24 | Long-form, mobile inputs |
  | `text-xl` | 20 / 28 | Section titles |
  | `text-2xl` | 24 / 32 | Page titles |
  | `text-3xl`–`5xl` | 32 / 48 / 64 | Marketing only |

- **Spec.** Numbers that change or line up use `tabular-nums`. Headings `text-wrap: balance`; paragraphs `text-wrap: pretty`. Sentence case everywhere.

## Spacing & layout

- **Rule. Dense, with no decorative card or pill chrome.** Group with space and alignment, not boxes. Use a hairline (`border-border`) only to separate regions such as sidebar from content or rows in a table.
  Why: information should be dense; chrome adds weight without adding meaning.
  <!-- 2026-12-13, from his CLAUDE.md: "Information should be dense with no decorative card/pill chrome." -->
- **Spec. 4px grid** (Tailwind's default spacing). Inside a control: 4–8px. Between related items: 8–12px. Between groups: 24px. Between page sections: 40–48px.
- **Spec. App shell.** Sidebar 232px with `bg-sidebar`. Page header 44px tall with a bottom hairline. Reading content max 880px; tables and boards go full width.
- **Spec. Rows.** List rows 32–36px. Table cells `py-2`, numeric columns right-aligned and tabular.

## Surfaces

- **Spec. Flat by default.** Page, sidebar, and content sit on `background` or `sidebar` with no shadow.
- **Spec. Raised surfaces float.** Menus, popovers, selects, toasts: `bg-popover shadow-raised`, no solid border (the shadow carries a hairline ring). Dialogs and sheets: `shadow-overlay`. Light mode lifts with soft shadow; dark mode lifts with a lighter surface, a hairline, and a 1px top highlight, because soft shadows vanish on dark grounds.
- **Spec. Inputs keep a real border** (`border-input`), since their edge has to be visible.
- **Spec. Radii nest exactly:** outer = inner + padding. `sm` 4, `md` 6 (controls, menu items), `lg` 8 (cards, panels), `xl` 10 (menus and popovers with 4px padding), `2xl` 14 (dialogs).

## Components

Anatomy for the pieces every app uses.

- **Rule. Controls meet the iOS and Android touch targets on touch screens.** Size every control with `h-control-sm`, `h-control` or `h-control-lg`, never a fixed `h-7`. With a mouse they are 24 / 28 / 32px; on a touch screen they become 36 / 44 / 48px, which is iOS's 44pt control. Anything that still draws under 48px on touch (icon buttons, compact controls, checkboxes) also gets `hit`, which grows its hit area to Android's 48dp without changing its look. `hit` uses `::after`, so it doesn't work on native checkboxes, under `overflow-hidden`, or on elements that already use `::after`; wrap those in a `hit` element instead. Native apps use `DS.Control` / `DsControl` and `minTarget` (44pt iOS, 48dp Android).
  Why: desktop-sized controls are too small for fingers and miss the platform touch-target guidance.
  <!-- 2026-12-13: "I feel like those buttons are too small and does not meet the recommended iOS and Android touch targets." -->

| Component | Anatomy |
| --- | --- |
| Button | `h-control px-2.5 gap-1.5 rounded-md text-sm font-medium press`. Icon side gets 2px less padding. Primary: `bg-primary text-primary-foreground`. Default: `bg-secondary` with an inset hairline. Ghost: no fill until hover. Icon-only: `size-control hit`. |
| Input | `h-control px-2.5 rounded-md border border-input bg-transparent`. Base styles raise field text to 16px on touch screens, so iOS doesn't zoom. Placeholder `text-faint` and shows an example, not the label. |
| Focus | `outline-2 outline-offset-1 outline-ring` on `:focus-visible` only. |
| Menu, select, popover | Container `p-1 rounded-xl bg-popover shadow-raised pop min-w-48`. Item `h-control px-2 gap-2 rounded-md`, highlighted `bg-accent`. Shortcut `ml-auto text-xs text-faint`. Separator `-mx-1 my-1 h-px bg-border`. |
| Tooltip | `px-2 py-1 rounded-md text-xs bg-popover shadow-raised pop`. 600ms delay on the first one; later ones open instantly with `data-instant`. |
| Dialog | `rounded-2xl bg-popover shadow-overlay dialog p-5`, 440px (confirm) or 560px (form). Backdrop `bg-black/40` (dark `/60`) with `fade`. Title `text-base font-semibold`, actions bottom-right, primary last. |
| Toast | Sonner. Bottom-right on desktop, bottom-center on phones. Same surface as a menu. One line, plus an "Undo" action when it can be undone. |
| Status | A 6px dot or Lucide icon plus a word. Not a filled pill. |
| Keyboard shortcut | `font-mono text-xs text-faint`, no box unless it sits alone. |
| List row | `min-h-control-row`: 36px with a mouse, 44px on touch. |
| Empty state | One sentence that points forward, and the one action that fixes it. |

## Motion

- **Rule. Motion follows Emil Kowalski's approach.** Use his skills: `emil-design-eng` for taste, `animate` to build, `choreograph` for groups, `gestures` for drag, `animation-performance` for jank. After motion work, ask Afief to run `/review-animations`.
  Why: it's the motion style Afief likes and trusts.
  <!-- 2026-12-13: "I really like Emil Kowalski's styles" -->
- **Spec. Decide in order.** (1) Should it animate at all? Things used 100+ times a day and anything started from the keyboard do not animate. (2) What is it for: spatial sense, state, feedback, or avoiding a jarring jump? "It looks cool" is not a reason on a frequent surface. (3) Easing. (4) Duration.
- **Spec. Easing:** `--ease-out` for anything entering, exiting, or pressed; `--ease-in-out` for things moving on screen; `--ease-drawer` for sheets. Never `ease-in`, never `linear` outside progress and marquees.
- **Spec. Duration:** press 120ms, menus and tooltips 160ms, dialogs 200ms, sheets 300ms. Nothing in product UI goes slower. Exits are faster than enters (`--duration-exit` 120ms).
- **Spec. Use the classes.** `press` (scale 0.97 on press), `pop` (menus, popovers, tooltips: scale from 0.96 at the trigger's origin), `dialog` (same, centered), `sheet` (slides from the bottom), `fade`. They read Base UI / UI SDK (`data-starting-style`, `data-ending-style`, `--transform-origin`) and Radix (`data-state`) attributes.
- **Spec.** Animate only `transform` and `opacity`. Name the properties; never `transition: all`. Never enter from `scale(0)`. Use transitions, not keyframes, for anything that can be triggered quickly, so it can be interrupted.
- **Spec.** Reduced motion keeps fades and drops movement; the classes already do this, including Radix exits.
- **Spec. Native:** `DS.Motion.snappy` / `.smooth` springs with zero bounce for UI; `.playful` (bounce 0.2) only for drag-to-dismiss and moments of delight.

## Interaction

- **Spec.** Everything pressable has press feedback (`press`). Hover styles only on devices that hover (Tailwind 4's `hover:` already does this). Set `-webkit-tap-highlight-color: transparent` on controls that draw their own pressed state.
- **Spec.** Scrollable overlays set `overscroll-behavior: contain`.
- **Spec. Touch basics are in the base styles:** no tap flash, `touch-action: manipulation` (no double-tap delay), and no text selection on a long-pressed control. Content text stays selectable.
- **Spec. Mobile pages** use `viewport-fit=cover` with `env(safe-area-inset-*)` padding on fixed bars and sheets, `100dvh` for app shells, `100svh` for heroes, one `theme-color` per color scheme, and never `user-scalable=no`.
- **Spec.** Prefer undo over "Are you sure?". Confirm only what can't be undone.
- **Spec.** Every command has a keyboard path. The command menu (⌘K) opens instantly, with no animation.

## Copy

- **Rule. Short.** Cut every word the reader doesn't need. Buttons are a verb plus an object at most ("Create issue", "Save").
  Why: Afief hates long and unnecessary copy; people scan.
  <!-- 2026-12-13, from his CLAUDE.md: "I hate long and unnecessary copy, keep it short when designing UIs." -->
- **Spec.** Sentence case. Plain words, no jargon. Errors say what happened and how to fix it, next to where it broke. Settings describe what turning them on does.

## Accessibility

- **Spec.** Contrast is checked at build time (`contrastPairs` in `tokens.ts`). Color is never the only signal. Focus is always visible on keyboard focus. Touch targets reach 44pt on iOS and 48dp on Android (see Components). Respect `prefers-reduced-motion`.

## Native (iOS, Android)

- **Spec.** Copy `dist/native/Tokens.swift` or `Tokens.kt`; never hand-type a value. SwiftUI colors adapt to light and dark on their own; in Compose read them through `dsColors()`.
- **Spec.** Use the platform's own components (sheets, navigation, pickers) styled with the tokens. Text uses the system font at `DS.Text` sizes.

## Process

- **Rule. Mock before building.** For any non-trivial UI, layout, or copy change, build 2–3 distinct mocks with the `mock` skill and stop until Afief picks one.
  Why: he picks the direction; real components get edited once.
  <!-- 2026-12-13, from his CLAUDE.md: "use the mock skill and stop until I pick a mock" -->
- **Rule. Stress-test big UI changes with `/break-ui` before reporting back.**
  Why: worst-case data finds the layouts that break.
  <!-- 2026-12-13, from his CLAUDE.md: "After any big UI change, run /break-ui on it before reporting back." -->
- **Rule. Follow the `better-*` skills** for layout, type, color, copy, accessibility and surfaces; Emil's skills for motion.
  Why: they hold the exact values he trusts, so agents don't fall back on their own defaults.
  <!-- 2026-12-13, from his CLAUDE.md: "Follow the guides in the better-* skills" -->
- **Spec.** Run `node <design-repo>/scripts/check.ts <src>` before you finish. Fix every hit, or mark the line `/* design-ok: <reason> */`.
- **Spec.** When Afief corrects a design, run `/learn-taste` at the end of the session and add the approved rules here.
