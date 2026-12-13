# afief/design

Afief's design system for web and native apps: Linear's calm density, Emil Kowalski's motion. Built so coding agents can follow it, and so every design correction becomes a rule.

| Path | What it is |
| --- | --- |
| `tokens/tokens.ts` | Every value: color ramps, type, spacing, radii, shadows, motion |
| `dist/` | Generated CSS (plain and Tailwind v4), JSON, SwiftUI and Compose tokens |
| `registry/afief.json` | shadcn registry item |
| `DESIGN.md` | The rules and specs agents read before building UI |
| `scripts/check.ts` | Design lint for any app |
| `skill/SKILL.md` | The agent skill other projects install |

```sh
pnpm install
pnpm tokens   # regenerate dist/ and registry/
pnpm check    # lint this repo
```
