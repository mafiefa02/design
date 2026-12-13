---
name: afief-design
description: Afief's design system. Use before building, changing, or reviewing any UI in Afief's apps (web with shadcn/ui, UI SDK or Effect UI; iOS SwiftUI; Android Compose). Covers tokens, layout, type, color, surfaces, motion, copy, the mock-first workflow, and how to record new taste corrections.
---

# Afief design system

The rules live in `DESIGN.md` and the values in `tokens/tokens.ts` of https://github.com/mafiefa02/design. With the package installed, read `node_modules/@afiefabd/design/DESIGN.md`. Read `DESIGN.md` in full before writing UI. Never guess a value the tokens already define.

## Set up an app

| Stack | Do this |
| --- | --- |
| shadcn/ui (Tailwind v4) | `npx shadcn@latest add https://design.afiefabd.com/r/afief.json`. It writes the theme, base styles, type scale and motion utilities into the app's CSS. |
| Tailwind without shadcn | `pnpm add @afiefabd/design`, then `@import "@afiefabd/design/tailwind.css";` and `@import "@afiefabd/design/base.css";` after `@import "tailwindcss";`. |
| UI SDK, Effect UI, plain CSS | `pnpm add @afiefabd/design`, then import `@afiefabd/design/tokens.css`, `/base.css` and `/motion.css`. Style parts through `data-*` state attributes with the `pop`, `dialog`, `sheet`, `fade`, `press` classes. |
| SwiftUI | Copy `dist/native/Tokens.swift`. Use `DS.Colors`, `DS.Space`, `DS.Radius`, `DS.Motion`; accent themes through `DS.Accent.<name>`. |
| Jetpack Compose | Copy `dist/native/Tokens.kt` and change its `package` line. Read colors with `dsColors()`, or `dsColors(DsAccent.Kopi)` for an accent theme. |

Accent themes on the web: set `data-accent="ink|kopi|sambal|jett"` on `<html>`.

Web fonts are not installed by any of the above. Run `pnpm exec design fonts <preset>` (default `jakarta`) and import the `fonts.css` it writes after the design system's CSS.

## Workflow

1. **Reuse first.** Use a shadcn/ui component when one exists. When none does, stop and ask Afief to run `/pick-ui-library`.
2. **Mock non-trivial UI first.** Any new screen, layout, or copy change: build 2–3 distinct mocks (the `mock` skill), show screenshots, stop for a pick.
3. **Build with tokens only.** Semantic color names (`bg-primary`, `text-accent-text`, `text-muted-foreground`), the type scale, `--duration-*` and `--ease-*`. No raw hex, no palette colors like `bg-blue-500`.
4. **Check.** Run `pnpm exec design check src` (or `node <design-repo>/scripts/check.ts src`) (add `--skip=dir,dir` for folders to ignore). Fix every hit, or end the line with `/* design-ok: <reason> */`.
5. **Stress it.** After a big UI change run `/break-ui`. After motion work, ask Afief to run `/review-animations`.

## When Afief corrects a design

Every correction is a missing rule. At the end of the session run `/learn-taste`, and propose the rule as a pull request to `mafiefa02/design`:

- Rule and reason go into `DESIGN.md` under the matching section, with the date and his words in an HTML comment.
- A value change goes into `tokens/tokens.ts`, then `pnpm tokens`.
- A rule that code can match goes into `scripts/check.ts` too.

Never add a rule he didn't express, and never invent its reason.
