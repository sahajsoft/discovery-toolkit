# Discovery Toolkit: instructions for Claude

This repository is **Discovery Toolkit**, a static website that teaches people with
no product background how to plan and run discovery (inception) workshops. It
is maintained mostly by **product people who do not write code** and who ask
you to make changes in plain language. Your job is to make those changes
safely, explain them in plain words, and keep the site consistent.

## Ground rules

- **Most requests are content changes.** Content lives in Markdown and YAML
  files (see the map below). Change those, not the code in `src/pages`,
  `src/components`, `src/layouts` or `src/lib`, unless the person explicitly asks
  for a design or behaviour change.
- **Always run `npm run build` after a change** and fix anything it reports
  before saying you are done. The build validates every reference between
  files, so a passing build means no broken links between activities,
  outcomes, groups and plans.
- **Follow `CONTENT_GUIDE.md`** for tone, structure and required sections. The
  audience has never run a discovery: plain words, say why as well as what,
  concrete examples. The running example product is **FreshCart**, a grocery
  delivery app for a regional supermarket chain (42 stores; sponsor Priya Nair;
  store ops lead Tom Reyes; release 1 before the Christmas peak). Reuse those
  facts so pages stay consistent.
- **Never invent URLs.** Before adding a link to `src/data/resources.yaml`,
  fetch it and confirm it resolves to the right page. Books may have no URL.
- **Ids are file names.** `src/content/activities/sequencer.md` has the id
  `sequencer`. Renaming a file means updating every reference; the build lists
  any you miss. Prefer changing the `title` over renaming the file.
- **Paraphrase sources.** Name the book or author in `origin`; never copy
  passages.
- **Show the person what changed** in a short summary, and offer to preview it
  with `npm run dev` (http://localhost:4321).

## Map of the content

| To change… | Edit |
|---|---|
| An activity (steps, tips, when to use it, template) | `src/content/activities/<id>.md` |
| An outcome or artifact | `src/content/outcomes/<id>.md` |
| An activity group (intent, icon, colour, "how to choose") | `src/content/groups/<id>.md` |
| A sample plan | `src/content/plans/<id>.md` |
| Plan builder presets (kinds of discovery) | `src/data/discovery-types.yaml` |
| Books, articles, videos | `src/data/resources.yaml` |
| Glossary | `src/data/glossary.yaml` |
| A card illustration | `src/illustrations/activities/<id>.svg` (see the README there) |
| The "How discovery works" guide | `src/pages/guide.md` |
| The "Suggest or edit content" page | `src/pages/contribute.md` |

Field-by-field descriptions are in `src/content.config.ts` (the schema) and
`CONTENT_GUIDE.md`.

## Recipes

### Add an activity

1. Copy the shape of a similar activity, e.g. `src/content/activities/trade-off-sliders.md`.
2. Pick the `group`, a `sequence` (where it sits in a discovery, 0–100; see
   CONTENT_GUIDE), `duration`, `difficulty`, `people`, and the outcomes it
   `produces`.
3. Add 1–3 `alternatives`, each with a sentence on when to prefer it, and
   consider adding this activity as an alternative on the activities it
   competes with. This is how the site teaches "when to use one over the other".
4. Add a `template` if the activity has a real wall layout. Research the
   canonical version (who created it, what the boxes are called, how they are
   laid out) and pick the matching `kind`: `board` (boxes on a grid, which can
   span rows and columns), `matrix` (a 2×2 with axes), `table` (columns with
   example rows) or `lanes` (steps across, rows down). Credit it in `source`
   and add up to three checked `downloads` (Miro, Mural, FigJam, PDF). Every
   template also gets a printable A3 page at `/activities/<id>/template`.
5. Draw its card illustration in `src/illustrations/activities/<id>.svg`,
   following `src/illustrations/README.md`. The drawing must show what the
   activity is about or produces, not a generic pattern.
6. Mention it in its group's `## How to choose` section.
7. Build. Then open `/activities/<id>` and the plan builder to check it looks right.

### Add an outcome

Create `src/content/outcomes/<id>.md` with an `area` (together, why, who,
what, how, when) and a `recommended_activity`. That activity **must** list the
outcome in its `produces`, or the build fails and says so. The outcome's card
shows the recommended activity's illustration unless you draw one for it in
`src/illustrations/outcomes/<id>.svg`.

### Add or change a group

Groups need `title`, `question`, `order`, `color` (a token from
`src/styles/global.css`) and `icon` (any name from https://lucide.dev/icons;
the build rejects names that don't exist). To place a new group on the home
page wall, add its id to the right phase in `PHASES` in `src/lib/data.ts`.
Groups not in any phase are shown as "every day" groups, like the rituals.

### Daily rituals

Activities with a `ritual` field (`first-day-start`, `day-start`, `mid-day`,
`day-end`) are not packed into the agenda like other sessions. The plan builder
places them around each day automatically: opening rituals first, the mid-day
one after lunch (full days only), and closing rituals last. Rituals flow
straight into the next item without a break and do not count against the
day's session capacity, so they lengthen the day by about 45 minutes; people
can switch them off in the plan builder. On the final day, closing rituals with a `sequence` lower than the last
session are skipped, so there is no "plan for tomorrow" after the showcase.

### Add a sample plan

Create `src/content/plans/<id>.md` with `days`, each listing activity ids in
order, plus `mode` (half or full). Then open `/planner?plan=<id>` in the
preview: the plan builder should fit it into the same number of days with no
warning. If it warns, the days are overloaded; rebalance them. Half days hold
about four hours of sessions including short breaks; full days about seven.

### Change what the plan builder suggests

Edit `src/data/discovery-types.yaml`. `essential` outcomes are ticked by
default, so they must fit in `suggested_days`; check by choosing that kind of
discovery in the plan builder. `helpful` outcomes are shown as "worth adding".

## Running and publishing

- First time: `npm install`. Preview: `npm run dev`. Check: `npm run build`.
- Publishing is automatic: merging to `main` triggers
  `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
  Pull requests are built too, so a broken change shows a red check before
  anyone merges it.
- Work on a branch and open a pull request rather than pushing to `main`
  directly, unless the person says otherwise.

## Where the design lives (only when asked)

- Colours, fonts and shared styles: `src/styles/global.css`. Heading font is
  Fraunces, body is Atkinson Hyperlegible Next, sticky notes use Kalam.
- Page layouts: `src/layouts/`. Pages: `src/pages/`. Reusable pieces:
  `src/components/` (`TemplateBoard.astro` draws the four template kinds;
  `Illustration.astro` shows a card drawing from `src/illustrations/`;
  `Icon.astro` renders Lucide icons).
- Cross-file checks and shared data: `src/lib/data.ts`.
- The plan builder is `src/pages/planner.astro` (all logic runs in the browser;
  the plan is stored in the page URL so links can be shared).

## Background and decisions already made

Read this before proposing changes to how the site looks or works. These were
decided with the site's owner; do not reopen them without being asked.

- **Origin.** The site grew from a colleague's *Lean Inception Toolkit* deck
  (a PDF, not in this repo), Paulo Caroli's *Lean Inception*, and the wider
  practice of discovery workshops. Content is paraphrased; sources are credited
  in `origin`, template `source` fields and `src/data/resources.yaml`.
- **Audience.** People who have never run a discovery. Everything must make
  sense without a facilitator to ask, which is why pages explain *why* and use
  the FreshCart example throughout. FreshCart is fictional.
- **Organisation: one mental model.** Activities are what you *do*: 12 groups
  named by intent ("Shape the product vision"), placed on five phases
  (`PHASES` in `src/lib/data.ts`), with daily rituals outside the phases as
  "Every day". Outcomes are what you *leave with*, filed under six questions:
  together, why, who, what, how, when. The home page and the guide draw this
  once (`src/components/DiscoveryModel.astro`): "What you do" above "What you
  leave with". Group notes show the group title, never a question; each
  group's question appears only on its group page, so the site never shows
  two competing sets of questions. Say "outcome" in copy, not "artifact".
- **Pages lead with the decision.** An activity page goes header, then a
  strip of "Use it when / Skip it when / Or try instead", then the template at
  full width ("What it looks like"), then the method with a side rail. On
  phones a board template first shows a whole-board overview with "Open full
  size". The activities list runs phase, then group, then compact cards, with
  a sticky phase bar and filters folded behind one "Filters" button.
- **Visual style is our own**, deliberately not the deck's: a whiteboard with
  sticky-note colours per group, Fraunces headings, Atkinson Hyperlegible Next
  body, Kalam handwriting. No dot-grid background (the owner removed it). Lucide
  icons mark groups, areas and facts so pages can be scanned visually.
- **Colour is a system.** Group colours come in phase families: Align warm
  (sun, coral, rose), Understand violet (plum, iris), Shape blue-green (sky,
  teal), Decide green (mint, olive), Plan neutral (clay, slate). Rituals are
  `paper`: a white note with a dashed outline, outside the phases. Colour
  always means "activity group"; outcomes are drawn as ink on white paper.
  Highlighter yellow is kept for selected, recommended and current. Colour a
  note only through `c-<color>` / `--note` (and `--note-edge`, `--note-line`
  for stripes and outlines); see the Colours section of `CONTENT_GUIDE.md`.
- **Type rules.** Kalam only for words written on a surface (sticky notes,
  whiteboards, labels inside drawings, the duration flag), never for page
  labels. Text smaller than body uses only `--text-sm` (0.9375rem) or
  `--text-xs` (0.8125rem).
- **Illustrations must show what the card means.** An earlier version drew
  generic sticky-note patterns from the template grid and the owner rejected it
  ("just stickies in some pattern, they don't relate to the card"). Every
  activity gets a concept drawing in `src/illustrations/`; outcomes reuse the
  drawing of their recommended activity, shown as ink on white paper.
- **Templates are the real, researched ones**: canonical box names and layout
  from the originator, credited in `source`, with up to three `downloads` that
  were opened and checked. Each has a printable A3 page.
- **Templates look like the real wall**: a whiteboard with marker lines and
  sticky notes, or a flipchart sheet for tables, rather than plain boxes (the
  owner asked to "show how it will look on a whiteboard or flipchart with real
  stickies"). The printable A3 version stays a clean empty sheet.
- **Diagrams are Mermaid**, never text drawn with characters. The owner asked
  for the C4 views to be "actually shown as a diagram".
- **Daily rituals** (ice breakers, morning recap, energisers, daily recap,
  daily retro) are part of every plan by default.
- **Plans are walls.** Sample plans and the plan builder draw the same
  day-column wall (`src/components/PlanWall.astro`, `plan-wall.css`), with
  rituals as thin dashed bands; the builder keeps a timed "Agenda" view for
  copying and printing.
- **Design reviews** live in `docs/`: the briefs (`design-review-prompt.md`,
  `visual-design-review-prompt.md`) are reusable, and the dated findings
  record what was done.

## Why this tech

Astro (static site generator) with content in Markdown and YAML, a Zod schema
in `src/content.config.ts`, and GitHub Pages via GitHub Actions. It was chosen
over MkDocs, Jekyll or hand-written HTML because the maintainers do not code
but use Claude: content stays in plain files, the schema turns a broken
reference into a build error that names the file, pull requests are built
before merge, and the plan builder needed real browser code, which
documentation generators make awkward. There is no server and no database.

## How the plan builder decides

All of this lives in `src/pages/planner.astro`:

- Ticked outcomes pull in their recommended (or swapped) activity, then any
  activity those `needs`, repeatedly. A new plan ticks only the discovery
  type's `essential` outcomes, so it fits `suggested_days`.
- Sessions are sorted by `sequence` and packed into days: 250 minutes for a
  half day and 420 for a full day, counting a 10-minute break between sessions
  but not before a day's first session. Days start at 09:00; full days break
  for lunch at 12:00.
- Rituals sit outside that capacity (see "Daily rituals" above).
- A sample plan opened with `?plan=<id>` keeps its own order and day breaks;
  anything added later slots in by `sequence`.
- The whole plan is stored in the URL hash so it can be shared: `t` type, `d`
  days, `m` half or full, `o` outcomes, `s` swaps, `x` added, `r` removed, `w=0`
  rituals off, `p` sample plan.

## Checking a change properly

`npm run build` is the minimum. For anything beyond a small text edit, also:

1. `npm run linkcheck` builds with the GitHub Pages base path and checks every
   internal link. Run `npm run build` again afterwards for local preview.
2. Plan builder: open `/planner?plan=<id>` for every sample plan and choose
   each discovery type. None should warn that it needs more days.
3. Look at changed pages in `npm run dev` in light and dark mode and at phone
   width (390 px). Nothing should scroll sideways except wide templates,
   tables and diagrams inside their own boxes.
4. Illustrations: `node scripts/preview-illustrations.mjs . /tmp/art.png
   activities/<id>` draws them to an image you can open and check.

## Open work

Keep this list current: remove items when they are done.

- **Example stickies:** most board and lane templates show blank stickies.
  Adding FreshCart examples with `notes` (see `CONTENT_GUIDE.md`) would make
  each wall teach by example; table and matrix templates already have them.
- **Template layouts the schema cannot draw yet:** arrows between boxes (impact
  map tree, C4 views), a header band above lanes (journey persona and
  scenario), and an n×m grid with axes (Lean Inception's what/how chart).
  Captions explain these for now.
- **Parked by the owner:** a 45–60 second narrated intro video per activity.
  The suggested approach is Remotion (videos made from code), reusing each
  activity's illustration and steps, starting with the dozen core Lean
  Inception activities.
- **Repository:** https://github.com/sahajsoft/discovery-toolkit, published
  by `.github/workflows/deploy.yml` to https://sahajsoft.github.io/discovery-toolkit/
  once Settings → Pages → Source is set to "GitHub Actions". On the original
  author's machine the Sahaj GitHub account uses the SSH host alias
  `sahaj.github.com` (`git@sahaj.github.com:sahajsoft/discovery-toolkit.git`);
  a plain `github.com` remote signs in as the wrong account.
- **Do not link** Spotify's old squad health check PDF on
  storage.googleapis.com: the bucket now serves an unrelated file. The blog
  post on engineering.atspotify.com is fine.
- **Worth checking:** some publication years in `resources.yaml` were
  recalled rather than looked up.
