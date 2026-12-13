# @afiefabd/design

Afief's design system for web and native apps: Linear's calm density, Emil Kowalski's motion. Built so coding agents can follow it, and so every design correction becomes a rule.

| Path | What it is |
| --- | --- |
| `tokens/tokens.ts` | Every value: color ramps, type, spacing, radii, shadows, motion |
| `dist/` | Generated CSS (plain and Tailwind v4), JSON, SwiftUI and Compose tokens |
| `registry/afief.json` | shadcn registry item |
| `DESIGN.md` | The rules and specs agents read before building UI |
| `scripts/check.ts` | Design lint for any app |
| `skill/SKILL.md` | The agent skill other projects install |

## Use it in an app

```sh
pnpm add @afiefabd/design
pnpm exec design fonts jakarta --out src/styles/fonts.css   # or bricolage, calm; no name lists them
```

`design fonts` installs the preset's fonts and writes `fonts.css`; put it next to your global CSS. Run it again to switch.

```css
@import "tailwindcss";
@import "@afiefabd/design/tailwind.css";
@import "@afiefabd/design/base.css";
@import "./fonts.css";
```

Accent themes: set `data-accent="kopi"` (or `sambal`, `jett`) on `<html>`; the default is `ink`.

Lint the app with `pnpm exec design check src`.

Upgrading from 0.2: the `slow-ui-motion` check is gone, `primary-as-text` is new (use `text-accent-text`), and dark mode's `--accent-10` is now darker than `--accent-9`, as `primary-hover`.

Upgrading from 0.1: the default font is now Plus Jakarta Sans. Run `design fonts jakarta` and remove the Inter import. Agents read `node_modules/@afiefabd/design/DESIGN.md`.

## Work on it

```sh
pnpm install
pnpm tokens   # regenerate dist/ and registry/
pnpm check    # lint this repo
```
