# DESIGN.md

The rules for every app Afief builds. Read this in full before you build, change, or review UI. Values live in `tokens/tokens.ts`; this file says how to use them and why.

Two kinds of entries:

- **Rules** come from Afief. Each has a reason and a dated comment with his words. Add one only through `/learn-taste` and his approval.
- **Specs** are the system's current defaults (sizes, steps, anatomy). They hold until he corrects one; then the correction becomes a rule.

A why marked *(inferred)* is our reading of his correction, not his words. If he says otherwise, fix it.

The feel: Linear's calm, dense precision, with Emil Kowalski's motion. Quiet surfaces, one accent, fast feedback, nothing decorative.

## Stack

- **Rule. Web UI starts from `shadcn/ui`.** If no shadcn component covers the need, stop and ask Afief to run `/pick-ui-library`. Headless behavior can come from UI SDK or Effect UI; style it with these tokens.
  Why: one component source keeps behavior and look consistent across apps.
  <!-- 2026-12-13, from his CLAUDE.md: "shadcn/ui is my default UI component registry" -->
- **Spec.** Install the theme with `npx shadcn@latest add https://design.afiefabd.com/r/afief.json` plus the two web fonts, or `pnpm add @afiefabd/design` (see `skill/SKILL.md`).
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

- **Rule. The default accent is our own blue, not Linear's indigo.** `ink` (hue 256) is a clear cobalt; Linear sits near 275, which reads violet. Grays lean to the same hue. Why: the system should feel like Afief's, not a copy.
  <!-- 2026-12-13: "adjust the primary color so it does not feel 1:1 to Linear, I still like blue tho" -->
- **Rule. Apps may offer accent themes: `ink`, `kopi`, `sambal`, `jett`.** Set `data-accent="<name>"` on `<html>` (or on any element, for a preview swatch); no attribute means `ink`. Offer them next to the light / dark / system switch, each as a swatch with its name. Grays never change with the accent. New accents go in `accentPresets` in `tokens.ts`; the generator darkens a fill until white text passes 4.5:1, and fails the build if any text pair fails for any accent.
  Why: visitors pick a color they like, and the page stays one system.
  <!-- 2026-12-13 (portfolio): "Keep the theme selector" · asked "Make accent themes a design-system rule?": "Yes" · reason confirmed: "Yes for everything" -->
- **Spec. Sambal is red, so red never means danger by color alone.** Destructive actions keep their word or icon (see status colors below), which is what tells them apart from a Sambal primary button.
- **Spec. One accent per view.** Fill exactly one primary action per view with `bg-primary`, hover `bg-primary-hover`; every other button stays neutral.
- **Spec. Accent as text is `text-accent-text`,** for links, selected tabs and small accent labels. `text-primary` is a fill color and reads too dim on the dark page; `pnpm check` flags it.
- **Spec. Text has three levels.** `text-foreground` for content, `text-muted-foreground` for secondary, `text-faint` for metadata and hints (3:1 minimum, so never for anything a person must read to act).
- **Spec. Status colors are text, not fills.** `text-destructive`, `text-success`, `text-warning`, always with an icon or word, never color alone. A destructive action is red text on a neutral button. A solid red fill is only for the final confirm in a dialog, and only in light mode (white on dark-mode red is 3.66:1).
- **Rule. Light and dark ship together, and "System" follows the device live.** Listen for `prefers-color-scheme` changes; don't read it only on load. Offer a light / dark / system switch.
  Why *(inferred)*: a "System" setting that ignores the device is broken.
  <!-- 2026-09-28 (news site): "I set the theme to 'System' … then set my device's theme to light mode but the site's theme does not change." -->
- **Spec. No raw colors.** No hex, `rgb()`, or palette classes like `bg-blue-500`. `pnpm check` flags them.
- **Spec. Both themes always.** Every screen works in light and dark. The generator refuses to build if any text pair drops below its contrast minimum.

## Typography

- **Rule. Plus Jakarta Sans is the default voice.** Fonts come as presets: a body font for text and controls, and a heading font for page and section titles. `jakarta` (default) uses Plus Jakarta Sans for both; `bricolage` puts Bricolage Grotesque on headings; `calm` is Manrope headings over DM Sans. Pick one with `pnpm exec design fonts <preset>`; don't set `font-family` by hand.
  Why: one font keeps pages light and nothing clashes, and Jakarta's bold headings already carry character. The presets keep each font's own weights and spacing, which a bare `font-family` swap loses.
  <!-- 2026-12-13: "I hate the font in our design system. Can we adjust our design system such that we can choose fonts?" · "Let the default be Plus Jakarta Sans. The preset should allow a separate heading font." · "Default A, ship D and E as well" -->
- **Spec. Weights and spacing come from the preset.** Jakarta: 400 body, 500 medium (labels, buttons), 650 semibold, 700 bold, +0.012em spacing on text up to 16px so small UI text doesn't crowd. Never under 400 below 18px. Text is scaled to Jakarta's own x-height (0.536) so 13px reads the same in every preset; presets with Jakarta body text set no `font-size-adjust`, since it makes Chrome restyle the whole page on every font load. Code uses JetBrains Mono.
- **Spec. The heading font is for titles 20px and up.** `h1` and `h2` get it automatically; anything else opts in with `heading`. Dialog, card and menu titles stay in the body font at `font-semibold`, so dense screens stay calm.
- **Spec. App UI is 13px (`text-sm`).** This is a dense professional tool, the reason `better-typography` accepts below its 14px default. Long-form reading (docs, articles) uses `text-base` or `text-lg` with a 60–75 character measure.

  | Token | Size / line-height | Use |
  | --- | --- | --- |
  | `text-2xs` | 11 / 16 | Badges in tight spots, rare |
  | `text-xs` | 12 / 16 | Metadata, timestamps, shortcuts |
  | `text-sm` | 13 / 20 | Default: lists, body |
  | `text-control` | 13, 15 on touch | Button and menu labels |
  | `text-base` | 14 / 22 | Reading text in the app |
  | `text-lg` | 16 / 24 | Long-form, mobile inputs |
  | `text-xl` | 20 / 28 | Section titles |
  | `text-2xl` | 24 / 32 | Page titles |
  | `text-3xl`–`5xl` | 32 / 48 / 64 | Marketing only |

- **Rule. Long-form text breathes.** Slides, documents, reports and article bodies use line-height 1.5 or more, with clear margins around text blocks. App UI keeps its tight scale above.
  Why: "it feels too cramped."
  <!-- 2026-10-15 (slides and a document): "Try to have some more whitespace to give our slides breathing room, increase the line height too" · "Increase the line height a little bit, it feels too cramped." -->
- **Rule. No decorative prefixes or eyebrows.** No `$` or `>` before headings, no kicker text above a badge or title, no caption row over a chart. Make the label itself stronger, and give the freed room to the content.
  Why: "so we could make the map and graph bigger."
  <!-- 2026-12-06 (portfolio): "remove the dollar sign before every section, and… make the section label more prominent." · 2026-10-11 (slides): "remove the row … eyebrows so we could make the map and graph bigger" -->
- **Rule. Charts are big, and their labels are readable.** Axis labels and ticks are never smaller than body text at the size the chart is shown. Put series in one chart only when they don't crowd each other; otherwise split them.
  Why: "the texts and labels are too small", "it's too crowded".
  <!-- 2026-11-05 (report): "Dude, the texts and labels are too small." · 2026-10-11 (slides): "the probability density is better split, it's too crowded… if merged" -->
- **Rule. Math is typeset** with KaTeX or LaTeX, never plain text like `x^2`. `pnpm check` warns on plain math in Markdown.
  Why: plain formulas look "so plain".
  <!-- 2026-12-06 (portfolio): "I don't like how the formula is so plain. Maybe use LaTeX to render it?" -->
- **Spec.** Numbers that change or line up use `tabular-nums`. Headings `text-wrap: balance`; paragraphs `text-wrap: pretty`. Sentence case everywhere.

## Spacing & layout

- **Rule. Dense, with no decorative card or pill chrome.** Group with space and alignment, not boxes. Use a hairline (`border-border`) only to separate regions such as sidebar from content or rows in a table.
  Why: information should be dense; chrome adds weight without adding meaning.
  <!-- 2026-12-13, from his CLAUDE.md: "Information should be dense with no decorative card/pill chrome." -->
- **Rule. No dead space.** An empty region gets real content, or its container shrinks. Hero sections stay short and their visual stays large. Thumbnails and media never pad out space. Dense and roomy work together: roomy inside a block of text, tight and full between blocks.
  Why: layouts that "look empty" waste the screen. *(inferred: the dense-vs-roomy balance.)*
  <!-- 2026-12-01 (slides): "The right side of the cover looks empty" · 2026-10-11 (slides): "it could have more contents since there are lots of free spaces" · 2026-12-06 (portfolio): "the hero is quite long, even the pendulum feels small" -->
- **Rule. Columns stay even.** Side-by-side columns keep equal height and alignment at every width. One long item must not stretch one column: move it, truncate it, or let it span both.
  Why: one long item "makes the two column layout uneven."
  <!-- 2026-11-25 (dashboard): "I don't like how the thing thats filling up disks makes the two column layout uneven on phone." -->
- **Rule. Filters sit in one row,** which scrolls sideways on phones. Never stack them.
  Why: a stack is "taking lots of vertical space".
  <!-- 2026-09-28 (news site): "I dont like how its taking lots of vertical space by stacking them like that." -->
- **Rule. Header controls never wrap to a second row.** Use short labels, icon-only toggles for secondary settings (theme), and sideways scroll for many tabs. Check it at 320px wide.
  Why: "not let those buttons wrap making a new row on small screen."
  <!-- 2026-10-28 (school site): "switch to icons only for the dark/light mode switcher. My goal is to not let those buttons wrap making a new row on small screen." -->
- **Rule. On narrow screens the hero image sits above the hero text,** not squeezed beside it or pushed below.
  Why *(inferred)*: the image is what draws people in, so it leads.
  <!-- 2026-09-28 (news site): "The image should wrap above the hero text." -->
- **Spec. 4px grid** (Tailwind's default spacing). Inside a control: 4–8px. Between related items: 8–12px. Between groups: 24px. Between page sections: 40–48px.
- **Spec. App shell.** Sidebar 232px with `bg-sidebar`. Page header 44px tall with a bottom hairline. Reading content max 880px; tables and boards go full width.
- **Spec. Rows.** List rows 32–36px. Table cells `py-2`, numeric columns right-aligned and tabular.

## Surfaces

- **Spec. Flat by default.** Page, sidebar, and content sit on `background` or `sidebar` with no shadow.
- **Spec. Raised surfaces float.** Menus, popovers, selects, toasts: `bg-popover shadow-raised`, no solid border (the shadow carries a hairline ring). Dialogs and sheets: `shadow-overlay`. Dark mode also lifts with a lighter surface.
- **Rule. Edges are even and shadows are faint.** Every raised surface gets one hairline ring of the same weight on all sides, and a soft shadow held close to it. No top highlight or inner glow, on surfaces or on buttons.
  Why: the top highlight made the top edge look thick, and the old shadows felt heavy.
  <!-- 2026-12-13: "I kinda don't like how the thick border at the top of components look like" · "I also hate the shadows, refine it or opt to drop it." · picked mock B (soft shadow) -->
- **Spec. Inputs keep a real border** (`border-input`), since their edge has to be visible.
- **Rule. Toasts match the theme.** In light mode a toast is light (or frosted glass on native), never a dark slab.
  Why *(inferred)*: a dark toast breaks the light surface.
  <!-- 2026-10-19 (mobile app): "The toast shouldnt also be dark mode" · picked the glass toast -->
- **Rule. Sheets are the platform's own, opaque, and fit their content.** Use the native bottom sheet, a solid surface (not glass), sized to what it holds.
  Why *(inferred)*: side and bottom gaps looked unintended and not native.
  <!-- 2026-10-19 (mobile app): "Is this sheet having gaps on the side and at the bottom… Is it using the native component?" · "do white and size the sheet to its content" -->
- **Rule. Product screens carry no decoration.** No illustrations, stock-like photos or ambient animation on sign-in, tools or settings. Fix empty space with layout instead (see "No dead space").
  Why *(inferred)*: they felt out of place, and he went back to the plain option.
  <!-- 2026-10-17 (web app): "Can we add illustrations/animations in the middle to fill up the space?" → "Okay, maybe not animations." → "I dont like any of them … lean to the initial no image/illustration option" -->
- **Rule. Personal and showcase sites may have personality:** color, illustration, playful micro-interactions built with Emil's skills. This includes this design system's own site. Product UI stays restrained.
  Why: he asked for it on his portfolio.
  <!-- 2026-12-06 (portfolio): "let's give it some more personalities: colors, illustrations, fun micro-interactions (with emil's skills)" -->
- **Rule. Don't restyle borders as a side fix.** If a border or field outline seems to need a change (say, for contrast), raise it on its own. If he says no, the current style stays.
  Why *(inferred)*: the darker borders looked heavy.
  <!-- 2026-11-24 (admin app): "Leave the borders alone, I don't like the change." -->
- **Rule. Rounded, but not pill-shaped.** Controls use `md` 8px: softer than Linear's 6px, still a rectangle. Why: Afief wants the buttons rounder; full pills read as decoration.
  <!-- 2026-12-13: "Make our buttons rounder" -->
- **Spec. Radii nest exactly:** outer = inner + padding. `sm` 6, `md` 8 (controls, menu items), `lg` 10 (cards, panels), `xl` 12 (menus and popovers with 4px padding), `2xl` 16 (dialogs). The rule matters for tight containers (padding of 8px or less); with roomier padding, like a dialog's 20px, the gap is wide enough that the curves don't need to match.

## Components

Anatomy for the pieces every app uses.

- **Rule. Controls meet the iOS and Android touch targets on touch screens.** Size every control with the `control` heights, never a fixed `h-7`. With a mouse they are 24 / 28 / 32px (`h-control-sm`, `h-control`, `h-control-lg`). On a touch screen they draw at 32 / 40 / 44px and also get `hit`, which grows the tap area to Android's 48dp without changing the look. Fields (`h-control-field`), menu items (`h-control-item`) and list rows (`min-h-control-row`) draw at the full 44px on touch instead and skip `hit`. Keep at least `gap-2` between controls in a row, so stretched tap areas meet without overlapping, and avoid `h-control-sm` for rows of tappable buttons on touch. `hit` uses `::after`, so it doesn't work on inputs, native checkboxes, under `overflow-hidden`, or on elements that already use `::after`; wrap those in a `hit` element instead. `pnpm check` flags a `press` control without `hit`.
  Why: desktop-sized controls are too small for fingers and miss the platform touch-target guidance.
  <!-- 2026-12-13: "I feel like those buttons are too small and does not meet the recommended iOS and Android touch targets." -->
- **Rule. Touch controls keep their proportions.** On touch, control text grows to 15px and side padding to 14px along with the height (`text-control`, `px-control-pad`; `pl-control-pad-icon` on the icon side), so a button keeps its desktop shape instead of turning tall and narrow.
  Why: 44px buttons with desktop-size text looked tall and out of proportion.
  <!-- 2026-12-13: "I don't like how the mobile button looks. It looks, tall? and unproportional" · picked mock B (shorter buttons, hidden 48px hit area) -->
- **Rule. Selected tabs show the accent on icon and label, with no pill behind them.** A floating tab bar may be frosted glass. Android matches the iOS feel.
  Why *(inferred)*: the pill is extra chrome; the accent color is enough.
  <!-- 2026-10-19 (mobile app): "Lets change the tab bar to feel liquid glass like… Android needs to feel similar." · "blue only no pill and glass toast" -->
- **Rule. Sheet actions sit at the very bottom of the sheet,** under the content.
  Why *(inferred)*: actions stay in the same place in every sheet, within thumb reach.
  <!-- 2026-10-17 (web app): "For sheets, I think we need the convention that action buttons goes to the very bottom of the sheets." -->
- **Rule. No navigation when there is one destination.** No header nav, no hamburger menu for a single page.
  Why *(inferred)*: a menu with one item is chrome.
  <!-- 2026-10-28 (school site): "remove the navigation header … since the umbrella page has no other page than 'Beranda'. We should remove the mobile menu too." -->
- **Rule. A new variant copies the existing anatomy.** A new badge, chip or row matches the existing one's size, padding, radius and type, with no extra parts.
  Why: a new badge "looks very off from the pre-existing badge design".
  <!-- 2026-09-28 (news site): "The current ownerKey badge looks very off from the pre-existing badge design, can we make them the same?" -->
- **Rule. A data visual matches what the number means.** Places go on a map; a physical setting is shown as that thing. Never a bar or dot plot that encodes nothing.
  Why: "I don't think that makes sense."
  <!-- 2026-12-06 (portfolio): "What is that progress bar representing my sens? I don't think that makes sense" · "Dots with distances for cities? … Wouldn't it be better to overlay maps" -->

| Component | Anatomy |
| --- | --- |
| Button | `h-control px-control-pad gap-1.5 rounded-md text-control font-medium press hit`. Icon side: `pl-control-pad-icon`. Primary: `bg-primary text-primary-foreground hover:bg-primary-hover`. Default: `bg-secondary` with an inset hairline. Ghost: no fill until hover. Icon-only: `size-control hit`. |
| Input | `h-control-field px-2.5 rounded-md border border-input bg-transparent`. Base styles raise field text to 16px on touch screens, so iOS doesn't zoom. Placeholder `text-faint` and shows an example, not the label. |
| Focus | `outline-2 outline-offset-1 outline-ring` on `:focus-visible` only. |
| Menu, select, popover | Container `p-1 rounded-xl bg-popover shadow-raised pop min-w-48`. Item `h-control-item px-2 gap-2 rounded-md text-control`, highlighted `bg-accent`. Shortcut `ml-auto text-xs text-faint`. Separator `-mx-1 my-1 h-px bg-border`. |
| Tooltip | `px-2 py-1 rounded-md text-xs bg-popover shadow-raised pop`. 600ms delay on the first one; later ones open instantly with `data-instant`. |
| Dialog | `rounded-2xl bg-popover shadow-overlay dialog p-5`, 440px (confirm) or 560px (form). Backdrop `bg-black/40` (dark `/60`) with `fade`. Title `text-base font-semibold`, actions bottom-right, primary last. |
| Toast | Sonner. Bottom-right on desktop, bottom-center on phones. Same surface as a menu. One line, plus an "Undo" action when it can be undone. |
| Status | A 6px dot or Lucide icon plus a word. Not a filled pill. |
| Keyboard shortcut | `font-mono text-xs text-faint`, no box unless it sits alone. |
| List row | `min-h-control-row`: 36px with a mouse, 44px on touch. |
| Empty state | One sentence that points forward, and the one action that fixes it. |

## Motion

- **Rule. Motion follows Emil Kowalski's approach.** Use his skills: `emil-design-eng` for taste, `animate` to build, `choreograph` for groups, `gestures` for drag, `animation-performance` for jank. After motion work, ask Afief to run `/review-animations`.
  Don't mix in other motion skills that cover the same ground.
  Why: it's the motion style Afief likes and trusts.
  <!-- 2026-12-13: "I really like Emil Kowalski's styles" · 2026-11-18: "we'll just use Emil's skills for animations-related skills" -->
- **Rule. Loading never shifts the layout.** Every async screen has a skeleton shaped like the final layout. A background refresh shows a small "updating" cue, and a failure shows "failed" with a retry over the cached data. Pulse, shimmer and spinners are allowed.
  Why: "minimizing layout shifts."
  <!-- 2026-11-25 (dashboard): "Let's add a proper loading screen with skeletons, minimizing layout shifts." · 2026-10-22: "add some sort of indicators or text when its fetching the latest data (and some indicator when it failed)" -->
- **Rule. A sheet that can grow expands to full screen as you scroll up,** in one continuous motion, with no jump or extra tap.
  Why *(inferred)*: the expansion should feel physical.
  <!-- 2026-10-20 (mobile app): "when they scroll up on the sheet, it should switch smoothly to full screen" -->
- **Spec. Decide in order.** (1) Should it animate at all? Things used 100+ times a day and anything started from the keyboard do not animate. (2) What is it for: spatial sense, state, feedback, or avoiding a jarring jump? "It looks cool" is not a reason on a frequent surface. (3) Easing. (4) Duration.
- **Spec. Easing:** `--ease-out` for anything entering, exiting, or pressed; `--ease-in-out` for things moving on screen; `--ease-drawer` for sheets. Never `ease-in`, never `linear` outside progress and marquees.
- **Spec. Duration:** press 120ms, menus and tooltips 160ms, dialogs 200ms, sheets 300ms. Exits are faster than enters (`--duration-exit` 120ms).
- **Rule. Duration is a judgment call, not a lint.** Controls use the durations above. Motion that explains or shows something (a showcase picture, an onboarding moment, a first-load entrance) may run longer when the motion is the point and it plays rarely.
  Why: a fixed 300ms cap flags animations that are actually needed.
  <!-- 2026-12-13: "Let's remove this rule I think. It's gonna flag actually needed animations." -->
- **Spec. Use the classes.** `press` (scale 0.97 on press), `pop` (menus, popovers, tooltips: scale from 0.96 at the trigger's origin), `dialog` (same, centered), `sheet` (slides from the bottom), `fade`. They read Base UI / UI SDK (`data-starting-style`, `data-ending-style`, `--transform-origin`) and Radix (`data-state`) attributes.
- **Spec.** Animate only `transform` and `opacity`. Name the properties; never `transition: all`. Never enter from `scale(0)`. Use transitions, not keyframes, for anything that can be triggered quickly, so it can be interrupted.
- **Spec.** Reduced motion keeps fades and drops movement; the classes already do this, including Radix exits.
- **Spec. Native:** `DS.Motion.snappy` / `.smooth` springs with zero bounce for UI; `.playful` (bounce 0.2) only for drag-to-dismiss and moments of delight.

## Interaction

- **Spec.** Everything pressable has press feedback (`press`). Hover styles only on devices that hover (Tailwind 4's `hover:` already does this). Set `-webkit-tap-highlight-color: transparent` on controls that draw their own pressed state.
- **Rule. Pressed means darker.** A pressed surface darkens (plus `press` scale on web). On Android, use the same darken instead of the Material ripple.
  Why *(inferred)*: it matches iOS and is calmer.
  <!-- 2026-11-18 (mobile app): "Press effects: The darken" -->
- **Rule. One control, one job.** A filter chip only filters. Going somewhere else gets its own button, not an icon added to the chip.
  Why *(inferred)*: a chip that does two things surprises people when they tap it.
  <!-- 2026-09-28 (news site): "The affordance to go to the school's listing page should be its own button." -->
- **Rule. Draggable things own the pointer.** While dragging, block text selection (`select-none`) and claim touch with `touch-action: none` plus pointer capture, so the page doesn't scroll under the finger. `pnpm check` flags pointer-move code with no `touch-action`.
  Why: selecting text while dragging "is distracting", and on phones the page scrolled instead.
  <!-- 2026-12-06 (portfolio): "Interacting with the pendulum on the desktop selects texts, and it's distracting. It's also very hard to interact with the pendulum from mobile since it also scrolls the page." -->
- **Spec.** Scrollable overlays set `overscroll-behavior: contain`.
- **Spec. Touch basics are in the base styles:** no tap flash, `touch-action: manipulation` (no double-tap delay), and no text selection on a long-pressed control. Content text stays selectable.
- **Spec. Mobile pages** use `viewport-fit=cover` with `env(safe-area-inset-*)` padding on fixed bars and sheets, `100dvh` for app shells, `100svh` for heroes, one `theme-color` per color scheme, and never `user-scalable=no`.
- **Spec.** Prefer undo over "Are you sure?". Confirm only what can't be undone.
- **Spec.** Every command has a keyboard path. The command menu (⌘K) opens instantly, with no animation.

## Copy

- **Rule. Short.** Every sentence earns its place; cut what the reader doesn't need. Buttons are one or two words ("Save", "Create issue"). A slide holds one idea; detail such as UI screens goes to an appendix.
  Why: Afief hates long and unnecessary copy; people scan.
  <!-- 2026-12-13, from his CLAUDE.md: "I hate long and unnecessary copy, keep it short when designing UIs." · 2026-10-15 (document): "Don't overstate things, there are lots of sentences you wrote that the reader does not need." -->
- **Rule. Short titles.** Headings and section titles are about 2–5 words, with simple sentences under them.
  Why *(inferred)*: long titles are hard to scan.
  <!-- 2026-10-15 (slides and a document): "Avoid long heading/section titles, simplify your words" -->
- **Rule. The reader's words, never internal codes.** Don't show IDs, codes or shorthand ("a1, a2"); write "Task 1, Task 2". Link to a thing instead of describing it.
  Why: "They don't know about a1, a2, a3."
  <!-- 2026-10-15 (document): "They don't know about a1, a2, a3. Use plain words such as Tugas 1, Tugas 2…" -->
- **Rule. State facts plainly.** No swagger or self-praise in personal or marketing copy, and no client names.
  Why: boastful lines sound "cringe".
  <!-- 2026-12-06 (portfolio): "I don't like the part '…, and I'm the one who signs off.' as it sounds cringe." -->
- **Rule. Match depth to the reader.** For non-technical readers, name features at the headline level only, with no implementation detail.
  Why: "it'll be my lecturer that's reading it."
  <!-- 2026-11-09 (report): "I want it to be non-technical since it'll be my lecturer that's reading it… only want the big-feature name mentioned" -->
- **Spec.** Sentence case. Plain words, no jargon. Errors say what happened and how to fix it, next to where it broke. Settings describe what turning them on does.

## Accessibility

- **Spec.** Contrast is checked at build time (`contrastPairs` in `tokens.ts`). Color is never the only signal. Focus is always visible on keyboard focus. Touch targets reach 44pt on iOS and 48dp on Android (see Components). Respect `prefers-reduced-motion`.

## Native (iOS, Android)

- **Spec.** Copy `dist/native/Tokens.swift` or `Tokens.kt`; never hand-type a value. SwiftUI colors adapt to light and dark on their own; in Compose read them through `dsColors()`.
- **Spec.** Use the platform's own components (sheets, navigation, pickers) styled with the tokens. Text uses the system font at `DS.Text` sizes.
- **Spec. Native tap areas.** Controls drawn under `minTarget` get it back: `.dsHitTarget()` in SwiftUI, `Modifier.minimumInteractiveComponentSize()` in Compose (Material buttons already do this). Label text uses `DS.Control.text` / `DsControl.text`.

## Process

- **Rule. Mock before building.** For any non-trivial UI, layout, or copy change, build 2–3 mocks with the `mock` skill and stop until Afief picks one. Mocks are HTML pages made from the app's real components and tokens, not design-tool drawings.
  Why: he picks the direction; real components get edited once. Design-tool output looked wrong to him.
  <!-- 2026-12-13, from his CLAUDE.md: "use the mock skill and stop until I pick a mock" · 2026-11-05: "I hate how `openpencil` looks, could we change it back to using HTML with real used components?" -->
- **Rule. Options are different directions,** in structure or style, not tints of one idea. If he rejects them all, offer clearly different named directions, or go back to the simplest plain version.
  Why *(inferred)*: near-identical options don't help him choose.
  <!-- 2026-11-24 (admin app): "I want to compare between the styles you proposed (Classic admin, Linear style, Notion style, and this CRM style)" · 2026-10-17: "I dont like any of them" -->
- **Rule. Show flows as screens, covering every state.** Explain a flow with mocks in order, not prose, including loading, empty, error and success.
  Why: "so I could understand better."
  <!-- 2026-10-20 (mobile app): "make sure to mock every state" · 2026-11-28: "Give me the full flow, with screen captures/mocks, so I could understand better." -->
- **Rule. Mocks use real data** in the app's real shape. No lorem ipsum, no grey boxes.
  Why *(inferred)*: real data shows real fit and overflow.
  <!-- 2026-11-28: "It'd be better if we use real data" -->
- **Rule. Never ship the default AI look.** Start from a named reference: these tokens, his skills, a brand guide, or a template he gave.
  Why: it "looks very 'Claude'ish".
  <!-- 2026-10-15 (slides): "Your slide template looks very 'Claude'ish" -->
- **Rule. Stress-test big UI changes with `/break-ui` (and `nudge`) before reporting back,** and fix every finding first.
  Why: worst-case data finds the layouts that break.
  <!-- 2026-12-13, from his CLAUDE.md: "After any big UI change, run /break-ui on it before reporting back." · 2026-12-06: "check your work with break-ui and nudge skill, fix all the findings" -->
- **Rule. Follow the `better-*` skills** for layout, type, color, copy, accessibility and surfaces; Emil's skills for motion. Apply them yourself while building; they are not an extra review step for Afief.
  Why: they hold the exact values he trusts, so agents don't fall back on their own defaults.
  <!-- 2026-12-13, from his CLAUDE.md: "Follow the guides in the better-* skills" · 2026-11-20: "I think I just want to use the principles stated in `better-*` skills" -->
- **Spec.** Run `pnpm exec design check src` before you finish. Fix every hit, or mark the line `/* design-ok: <reason> */`.
- **Spec.** When Afief corrects a design, run `/learn-taste` at the end of the session and add the approved rules here.
