# Design review, December 2026

An independent UX, UI and visual design review, run with
`docs/design-review-prompt.md` against the site as first committed. Severity:
critical blocks a task, high causes errors or confusion, medium is friction,
low is polish. Screenshots were kept out of the repo because of their size.

## Verdict

The reading experience already serves a first-timer well: plain content,
teaching FreshCart examples, clean light-mode contrast, and a warm, credible
whiteboard identity. What holds it back is that the two interactive tools give
feedback you cannot trust: the activity filter reported "Showing 2 of 51" while
showing five cards, and the plan builder changes the plan out of sight, drops
things silently and has no undo. Behind that sit a phone layout that buries the
deciding information below the long article, and a dark mode where highlighted
labels are unreadable.

## Top five

1. Make the activity filters actually hide non-matching cards. **Done** with a
   global `[hidden] { display: none !important; }`.
2. Make the plan builder show and undo its own changes: a sticky plan summary,
   visible feedback on add, remove and swap, Undo, confirmation before a type
   change wipes the plan, sample plans that load with their outcomes ticked.
3. On phones, move "Use it when / Skip it when", "You will need" and the
   outcome page's "How to make it" above the long article.
4. Fix light text on yellow in dark mode (down to 1.18:1) and keyboard focus
   dropping to `<body>` on every plan builder change.
5. Make the printed A3 template fill the sheet with boxes a sticky note fits
   in, with no example content or shadow artefacts.

## Findings

### Plan builder (`src/pages/planner.astro`)

- **UX-2 high — The plan rebuilds out of sight.** At 390 px "Your plan" starts
  3,294 px down; at 1440 the controls column is 2,664 px tall and neither
  column is sticky. `#summary` is not a live region. Fix: a sticky one-line
  bar (`position: sticky; top: 68px; z-index: 10`) with the summary, a fits /
  over state and a "View plan" link to `#plan-title`; `aria-live="polite"` on
  `#summary`; at ≥900 px make `.controls` sticky (`top: 84px; max-height:
  calc(100vh - 100px); overflow: auto`); below 900 px render each outcome area
  as a `<details>` showing its ticked count.
- **UX-3 high — "Add to plan" appears to do nothing.** The added activity lands
  out of view with no feedback. Fix: after render, scroll the new item into
  view (`block: 'center'`), give it a 2 s highlight outline, toast "X added to
  Day N"; group the select's options with `<optgroup>` by group.
- **UX-4 high — No undo; changing the kind of discovery silently wipes the
  plan.** Fix: keep the previous state and show "Kickoff removed. Undo" for
  8 s; add "Put it back" to the "Not covered because you removed its activity"
  warning; when state differs from the type's defaults, confirm inline before
  switching type ("Switching resets your outcomes and changes. Switch / Keep
  my plan"); use `history.pushState` for type changes.
- **UX-5 high — A sample plan opened in the builder contradicts its controls.**
  All activities load as manual extras, no outcomes are ticked, no swap
  controls, nothing names the sample plan, Markdown export's "What we will
  leave with" is empty. Fix: in `readState`, when a plan loads without `o`,
  tick each outcome whose recommended activity is in the plan and set swaps
  where the plan uses another producer; keep in `extra` only activities that
  produce no ticked outcome; show "Started from Lean Inception week · Reset
  to the sample" above the summary.
- **UX-17 low — The day warning offers no way out.** Add buttons in the
  warning: "Make it N days" and "Switch to full days" (when that fits). Add 2
  and 4 days as options. Change "on the left" to "in step 3".
- **UX-18 low — Printed and copied plans lose context.** Print-only header with
  the type, "N days of half-day sessions" and the plan URL; `.day { break-inside:
  avoid }`, compact ritual rows in print; link each Markdown title to its
  activity page.
- **UI-2 high — Keyboard focus is thrown to `<body>` on every change.** On type
  change do not rebuild `#types`; after remove focus Undo or the next Remove;
  after swap refocus that select; add a "Skip to your plan" link before step 3
  (`href="#plan-title"`, heading `tabindex="-1"`).
- **UI-3 medium — The skip link overwrites the plan in the URL.** Intercept the
  site skip link on this page (focus main without changing the hash); build the
  copied URL from state, not `location.href`; add a `hashchange` listener that
  re-reads state.
- **UI-9 low — Phone touch targets are 30–36 px.** At ≤640 px give remove,
  swap select, segmented controls and small buttons `min-height: 44px` and
  outcome rows `padding-block: 10px`.
- **VIS-9 low — Rituals are the loudest rows.** Render rituals as a compact
  single line (time · title · minutes, no icon disc, `border-left: 3px dotted
  var(--note)`).

### Activity, outcome and group pages, activity list

- **UX-6 high — On phones the deciding information comes after the article.**
  Activity page: split the aside into `.side-top` (use / skip when, you will
  need) and `.side-rest` (alternatives, order, origin) and below 900 px place
  `.side-top` before `.main` with `grid-template-areas`. Outcome page: move
  "How to make it" into the header under the lede at every width ("Make it
  with: Stakeholder map (1 h, recommended) · Stakeholder interviews (45 min)").
- **UX-8 medium — The template is the last thing on the page.** Give the
  section `id="template"` and add a jump row under the facts: "Steps ·
  Template · Alternatives · Learn more"; add a ghost "See the template" button.
  Numbered boxes: add an optional `order` per board cell, drawn as a small
  circled numeral before the title on screen and in print (lean canvas, MVP
  canvas).
- **UX-9 medium — "Or try instead" mixes reasons with descriptions.** Render
  `mentionedBy` under "Also compared with", titles only; end the block with
  "Compare all N in <group> →" to `/groups/<id>#compare` (add `id="compare"`).
  Content: add reciprocal alternatives in the prioritise group (value vs effort
  ↔ MoSCoW ↔ sequencer).
- **UX-14 medium — Search is literal; filters cannot be shared.** Split the
  query into words, strip a trailing "s", require every word; add outcome and
  group titles to `data-search`; write filter state to the URL with
  `replaceState`; on outcome pages link "See every activity that produces this"
  to `/activities?outcome=<id>`.
- **UX-15 medium — No direct route to templates.** Add `/templates`: a grid of
  every templated activity with a small preview, the name, "Open" (to
  `/activities/<id>#template`) and "Print" links. Link it from the footer and
  the Activities intro; add a "Has a template" filter.
- **UX-16 medium — The activities list is very long on a phone.** At ≤640 px make
  the group chips one horizontally scrolling row, make the count a sticky bar
  with a "Filters" link back up, and show card art as a 96 px thumbnail beside
  the title.
- **UI-7 low — External links behave two ways.** Template downloads and source
  links open in a new tab with hidden "(opens in a new tab)" text and the
  external-link icon, like the Learn resources.
- **UI-10 low — Difficulty has three vocabularies.** Use the `DIFFICULTY_LABEL`
  strings everywhere and make the card label visible.
- **VIS-1 medium — Group pages leave a mostly empty left column.** Drop `.split`:
  prose at `max-width: var(--measure)`, then cards full width in
  `repeat(auto-fill, minmax(260px, 1fr))`.
- **VIS-2 medium — The compare table spends a column on values that do not
  differ.** When all values are equal or empty, drop the column and state it
  once above the table; use the space for "Skip when".

### Shared styles, layout, home, guide, learn, glossary, print, misc

- **UI-1 high — Dark mode puts light text on yellow** (selected chips 1.18:1,
  badges 2.31:1). Use `color: var(--sticky-ink)` on `.chip input:checked +
  span`, `.start`, `.rec`, `mark, .hl`, `.answers`, `a.tag:hover`; for the dark
  nav current state use `box-shadow: inset 0 -4px 0 var(--highlight)`.
- **UI-4 medium — Sideways-scrolling regions have no cue or keyboard access.**
  `tabindex="0" role="region" aria-label="… (scrolls sideways)"` and a
  right-edge fade (`mask-image: linear-gradient(90deg, #000 calc(100% - 28px),
  transparent)`) on the home wall, plan wall, template surfaces, `.table-wrap`
  and prose tables; tighten the RAID table so seven columns fit 666 px.
- **UI-5 medium — Control borders are nearly invisible** (1.30:1). Use
  `var(--ink-faint)` for control borders; keep `--rule` for dividers.
- **UI-6 low — Outcome checklists show disabled checkboxes.** Make them real:
  remove `disabled`, store ticks in `localStorage` per page, `accent-color:
  var(--ink)`.
- **UI-8 low — The mobile menu does not close or show where you are.**
  `aria-current` on menu links with the highlight style; close on Escape and
  outside click; visible current state for "Build a plan".
- **UX-7 high — The printed A3 template uses under half the sheet.** Make the
  sheet fill the page height and the board fill the sheet (`grid-auto-rows:
  1fr`, lanes at least 45 mm), remove sticky shadows in print, and render lane
  step headers as empty outlined boxes in print.
- **UX-10 medium — Outcome names on the home page are plain text.** Link each
  to its outcome page; add an arrow to the area headings.
- **UX-11 medium — "Start here" marks 45 of 75 resources.** A hand-picked "Read
  these three first" row on `/learn`; limit `start-here` to about one per
  group; level filter chips.
- **UX-12 medium — The glossary is an island.** A rehype step that links the
  first occurrence of each glossary term per page to `/glossary#<term>` with a
  dotted underline; rename "See more" links to "See <target>"; one column below
  1100 px.
- **UX-13 medium — The guide is a wall of text with no map.** A sticky "On this
  page" list of h2s in the empty right column (`<details>` below 900 px), the
  phase wall as a figure under "How a discovery flows", and three closing
  buttons: Build a plan, Browse outcomes, Open a sample plan.
- **UX-19 low — Dead ends.** Link the repository and its issues on
  `/contribute`; add "Build a plan" to the 404 page.
- **UX-20 medium — Several names for one thing.** Guide H1 "Start here: how
  discovery works"; "Plan builder" as the noun and "Build a plan" as the action
  everywhere; one sentence under the home H1 saying what a discovery is and that
  some teams call it an inception.
- **VIS-3 medium — Body lines run 84–94 characters.** `--measure: 60ch`.
- **VIS-4 medium — The fifth phase is cut off at 1024 px.** 900–1100 px: five
  `minmax(0, 1fr)` columns with smaller question text; below 900 px stack the
  phases vertically.
- **VIS-5 medium — Group colours turn muddy in dark mode.** Dark chips:
  `color-mix(in srgb, var(--note) 14%, var(--paper))` with a 4 px `var(--note)`
  left border; icon discs in full `var(--note)` with `var(--sticky-ink)`.
- **VIS-6 low — Walls do not line up with the text column.** Put the sample
  plan wall inside `.wrap` with five equal columns; align the home wall.
- **VIS-7 low — The highlighter becomes a full-width bar when wrapping.** Inline
  span with `box-decoration-break: clone`.
- **VIS-8 low — Diagrams are thin and tall.** Mermaid `lineColor: '#1a2340'`,
  link stroke 2 px, `rankSpacing` about 36.
- **VIS-9 (labels) — Some labels are under 14 px.** Raise `.res .kind`,
  `dl.facts dt` and card `.meta` to 0.875rem.

## Keep

- The home wall of five phases with one question per sticky.
- The whiteboard and flipchart templates with FreshCart stickies; the
  illustrations, templates and stickies read as one family.
- "Compare them at a glance" and "If you only have an hour" on group pages.
- The outcome page structure: why, what good looks like, FreshCart example,
  common mistakes, who uses it next.
- The plan builder's explanations ("For…", "Added because…"), the capacity
  meter, and the plan living in a shareable URL.

## Not covered

No screen reader pass, no Safari or Firefox, clipboard actions read from code.
