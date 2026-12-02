# Visual and information design review, December 2026

An art-director and information-designer critique, run with
`docs/visual-design-review-prompt.md`. It looked at the site **before** the
fixes from `docs/design-review-2026-12.md` were merged, so the status column
below says what those fixes already changed. Screenshots were kept out of the
repo.

## Verdict

**Visually appealing?** Yes, more than most practitioner sites. The home wall,
the sample-plan wall, the whiteboard templates and the card illustrations give
it a real identity: warm, credible, clearly made by people who run workshops.
The appeal is uneven: the whiteboard is carried with conviction on about a
third of the pages and fades into ordinary white-card documentation on the
guide, the planner, learn and the lower half of most pages.

**Easy to use?** Individual pages are well written and sectioned, but the
overall shape is harder to grasp than it should be. There are two sets of
questions (twelve on activity groups, six on outcomes) with near-identical
wording, the same names and drawings appear as both an activity and an outcome,
and the densest pages give everything equal weight.

## Scorecard

| Area | Score | Reasoning |
|---|---|---|
| First impression | 4 | The home fold says "workshop wall" within a second; the empty right half of the hero is the weak spot. |
| Identity and coherence | 4 | Distinctive and owned, but the metaphor stops at the guide, planner and learn pages. |
| Colour | 3 | The pastels already fall into hue families by phase but nobody is told; three oranges collide; group colours are reused for resource type. |
| Typography | 4 | Fraunces with Atkinson is excellent; Kalam has leaked beyond things written on a surface; six ad hoc small sizes. |
| Iconography | 3 | Consistent Lucide strokes, but icons mostly repeat what colour and heading already say. |
| Illustration | 4 | The strongest asset; shown too small, and reused in ways that blur activities and outcomes. |
| Layout and spacing | 3 | Good column and rhythm, undermined by misaligned walls, a lopsided group page and templates boxed into 716 px. |
| Component consistency | 3 | Two clear families (physical objects, flat cards) with half-and-half hybrids. |
| Information organisation | 3 | Phases, groups, twelve questions, six questions, outcomes, plans and discovery types compete. |
| Information presentation | 3 | Templates, comparison tables and the plan wall teach visually; the guide was unbroken prose and cards carry too much text. |
| Mobile | 3 | Nothing breaks, but pages get very long and a template can no longer be seen whole. |

## Protect

1. The home wall: numbered phases, dashed line, tilted stickies (better still in dark mode).
2. The sample-plan wall: the best piece of information design on the site.
3. Whiteboard and flipchart templates with FreshCart stickies.
4. The card illustrations: one hand, one line weight, each explains its activity.
5. Fraunces headlines on the cool grey board with navy ink.
6. "Compare them at a glance" and "Or try instead" as decision aids.

## Recommendations and status

| # | Recommendation | Boldness | Status when reviewed |
|---|---|---|---|
| R1 | One mental model: groups say what you *do* (drop their questions), the six questions belong to outcomes only; draw "what you do → what you leave with" once on home and guide. Settle on one word, Outcomes or Artifacts. | rethink | Open, owner's call |
| R2 | Activity page around the board: decision strip (use / skip / alternatives) under the header, template full width above the method, side facts beside the method; on phones a scaled whole-board overview with "Open full size". | refine | Partly done: phone order, jump row, "See the template" button. Template still below the method in the prose column. |
| R3 | Lighter activities index: sticky five-phase jump bar instead of twelve chips, selects in one "Filters" disclosure, two-line descriptions, no outcome line or icon badge on cards, bigger drawings (~160 px); horizontal rows on phones. | refine | Partly done: chip row scrolls on phones, sticky count, thumbnails. Card weight unchanged. |
| R4 | Colour as a system: declare phase hue families (Align warm, Understand violet, Shape blue-green, Decide green, Plan neutral); rituals as white dashed notes; deepen `--sun` to about `#ffc533` and keep highlighter for selected/recommended/current only; outcomes on plain paper with no group colour; no coloured borders for resource type on `/learn`; dark header tint ~18% toward `#1c252f`. | refine | Open, owner's call |
| R5 | Guide with pictures and a spine: contents list, phase wall, a diverge/converge drawing, ordering rules as a strip of paired notes, mistakes as coral notes. | refine | Partly done: contents list, phase wall, closing buttons. Drawing and note strips open. |
| R6 | Group page: prose at measure then a card grid; drop columns that do not differ; stacked rows on phones. | polish | Done except stacked rows on phones. |
| R7 | The built plan as a wall like `/plans/[id]`, with the timed list as an "Agenda" toggle; rituals as thin dashed bands; collapse step 3 on phones. | refine | Partly done by the plan builder fixes (compact rituals, sticky summary). Wall view open. |
| R8 | Type and components: Kalam only for words on a surface; legible `.zone-hint` (`--ink`, 0.95rem); two small-text tokens (`--text-sm: 0.9375rem`, `--text-xs: 0.8125rem`); no hybrid components (outcome cards: tape with shadow and tilt, or neither); ration "start here"; align walls to the column; fill the hero's right half. | polish | Partly done: "start here" 45 → 14, home wall aligned. Rest open. |

## What was done

The owner accepted all eight recommendations and they were implemented on
2 December 2026:

- **R1:** home and guide draw "What you do" (group notes with title and
  activity count) above "What you leave with" (six outcome areas with their
  question and outcome count); group questions now appear only on group pages;
  "Outcomes" is the one word in copy.
- **R2:** activity pages lead with the decision strip, then the template at
  full width, then the method; phones get a whole-board overview with "Open
  full size"; whiteboard hints are shorter and in ink.
- **R3:** the activities list runs phase, group, cards, with a sticky phase
  bar and one Filters button; cards are about 300 px with two-line summaries;
  the page is 8,840 px at 1440 (was 10,530) and 9,872 px at 390 (was 19,405).
- **R4:** phase colour families are declared (`PHASE_COLOR` in `data.ts`,
  `CONTENT_GUIDE.md`); rituals are white dashed `paper` notes; `--sun` is
  `#ffc533`; outcomes are ink on paper; resource types no longer use group
  colours; dark headers tint 18% toward `#1c252f`.
- **R5:** the guide has the two-tier picture, a diverge/converge drawing,
  ordering rules as paired notes and mistakes as coral notes with their fixes.
- **R6:** the comparison table becomes stacked cards on phones.
- **R7:** the plan builder draws the same wall as sample plans, with an
  "Agenda" view, ritual bands and a phase colour legend; step 3 folds to one
  row on phones.
- **R8:** Kalam only on surfaces; small text uses `--text-sm` and `--text-xs`;
  outcome cards are taped, shadowed and tilted; the home hero shows four
  overlapping activity drawings.

## If only three things

1. Resolve the two sets of questions and draw the model once (R1).
2. Rebuild the activity page around the board (R2).
3. Halve the weight of the activities index and declare the phase colour families (R3 with R4).
