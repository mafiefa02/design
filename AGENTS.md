# Working on this repo

This repo is Afief's design system. Apps read it; agents change it when Afief's taste changes.

- `tokens/tokens.ts` is the only place values live. Everything in `dist/` and `registry/` is generated: change the source, run `pnpm tokens`, commit both.
- `DESIGN.md` holds the rules. Each rule has a reason and a dated HTML comment with Afief's words. Add rules only through `/learn-taste` and his approval.
- `scripts/check.ts` is the lint. When a rule can be matched in code, add a check here as well as the sentence in `DESIGN.md`.
- `skill/SKILL.md` is what other projects install. Keep it short; it points here.
- Before any UI change, read `DESIGN.md`.

Commands: `pnpm tokens`, `pnpm check`, `pnpm type-check`.

Releasing: bump `version` in `package.json`, merge to `main`, then push a matching tag (`git tag v0.3.2 && git push origin v0.3.2`). The `Publish` workflow publishes to npm through trusted publishing, so no npm login or token is needed. Don't run `npm publish` locally.
