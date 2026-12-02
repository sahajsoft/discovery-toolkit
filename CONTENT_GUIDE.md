# Content guide

How to write and edit the content of Discovery Toolkit. Everything a visitor
reads comes from the Markdown and YAML files described here; the code in
`src/components`, `src/layouts` and `src/pages` only arranges it on the page.

## Who we write for

Someone smart who has **never run a discovery** and may never have thought about
product before: a developer asked to "help with the inception", a new analyst, a
delivery lead on their first engagement. Write so they can run the activity
tomorrow with nobody to ask.

- Plain words. If a term is unavoidable (MVP, persona, CFR), explain it in the
  same sentence the first time, or add it to `src/data/glossary.yaml`.
- Say *why* along with *what*. A step without a reason gets skipped.
- Concrete over abstract. Give a real example sentence, a real question to ask,
  a real number.
- Warm and direct, second person ("you"). No hype, no "unlock", no "leverage".
- Flowing prose for explanations. Numbered lists only for steps, bullets only
  for genuine lists.
- British or American spelling are both fine; be consistent within a file.

## Where things live

| What | Folder | One file per |
|---|---|---|
| Activities | `src/content/activities/` | activity |
| Outcomes and artifacts | `src/content/outcomes/` | outcome |
| Activity groups (intents) | `src/content/groups/` | group |
| Sample plans (`days`, and `mode`: half or full) | `src/content/plans/` | plan |
| Kinds of discovery (plan builder presets) | `src/data/discovery-types.yaml` | — |
| Books, articles, videos | `src/data/resources.yaml` | — |
| Glossary | `src/data/glossary.yaml` | — |

The **file name is the id** (`trade-off-sliders.md` → `trade-off-sliders`).
Other files refer to it by that id, so renaming a file means updating every
reference to it. The build will list any you missed.

## Activity files

See `src/content/activities/trade-off-sliders.md` for a complete example.
Frontmatter fields (the part between `---` lines) are described in
`src/content.config.ts`. The most important ones:

- `group` — the id of a group in `src/content/groups/`.
- `sequence` — 0 to 100, where the activity usually sits in a discovery. The
  plan builder orders activities by this number. Rough guide: 0–4 pre-work,
  5–9 kickoff, 10–29 vision and goals, 30–39 users and today's world,
  40–49 shaping the solution, 50–59 technical direction, 60–71 prioritising
  and MVP, 72–85 delivery planning and risks, 90–100 playback.
- `produces` — ids of outcomes this activity creates.
- `needs` — only activities this one **genuinely cannot run without** (the
  sequencer needs features to sequence). The plan builder adds these
  automatically, so be strict.
- `alternatives` — similar activities, each with a sentence on when to pick it
  instead. This is how the portal teaches "when to use one over the other".
- `template` — the activity's real template, drawn on the page and as a
  printable A3 sheet. Use the canonical box names from whoever created it and
  credit them in `source`. Choose a `kind`:
  - `board` (default): `columns`, then `cells` in reading order, each with a
    `title`, a short `hint` question, and optional `span` (columns) and `rows`
    (row span). Tall boxes reserve the space below them and later cells flow
    around them, which is how Lean Canvas gets its shape.
  - `matrix`: `x_axis` and `y_axis` (`label`, `low`, `high`), four
    `quadrants` (top-left, top-right, bottom-left, bottom-right), optional
    example `notes` placed at `x` and `y` between 0 and 1.
  - `table`: `headers` and a few FreshCart example `rows`.
  - `lanes`: `steps` across the top and `lanes` down the side.

  The page draws the template as a whiteboard (or a flipchart for tables)
  with sticky notes. Give a board cell or a lane example stickies with
  `notes` (for a lane, one per step, `""` for none), written for FreshCart;
  boxes without examples show blank stickies. Table rows and matrix `notes`
  appear as stickies too. The printable A3 page leaves everything blank.

  `downloads` lists up to three ready-made copies (`tool`: miro, mural, figjam,
  pdf or web). Only add a link you have opened and checked.
- Illustration — every activity has a small drawing in
  `src/illustrations/activities/<id>.svg` that shows what the activity is about.
  `src/illustrations/README.md` explains the style and the colour classes.
- `ritual` — only for daily rituals (ice breakers, morning recap, energisers,
  recap, retro): `first-day-start`, `day-start`, `mid-day` or `day-end`. The
  plan builder places these around each day instead of packing them.

The body uses these sections, in this order, with `##` headings:

1. An opening paragraph (no heading): what it is and why it works.
2. `## How to run it` — numbered steps, each starting with a bold verb phrase.
3. `## What good looks like`
4. `## Facilitation tips`
5. `## Running it remotely`
6. `## Watch out for`

Aim for 350–600 words of body. Link to other pages with root-relative links,
for example `[personas](/activities/personas)` or
`[MVP definition](/outcomes/mvp-definition)`; the site adds its base path
automatically.

## Diagrams

Draw architecture, flows, maps and trees as a ` ```mermaid ` code block
(https://mermaid.js.org); the site draws it as a diagram and GitHub previews it
too. Do not draw diagrams with text characters. Use `flowchart TB` for
architecture and `flowchart LR` for short left-to-right flows, add `accTitle`
and `accDescr` lines describing the diagram for screen readers, and colour
boxes with these shared classes by adding `:::name` after a box:

| Class | Use it for |
|---|---|
| `person` | A user, role or actor |
| `system` | Something we will build or change |
| `existing` | Something that exists today and stays |
| `external` | A system owned by someone else (dashed) |
| `db` | A database or data store (use the `[( )]` cylinder shape) |
| `pain` | A red flag, pain point or failure path |
| `event` | A domain event, for EventStorming |
| `hotspot` | An open question or conflict |
| `goal` | A goal or decision point |
| `impact` | A change in behaviour, for impact maps |
| `feature` | A feature or deliverable |
| `step` | A step in a process or pipeline |

Tables that are really tables (a story map's release rows, a RAID log) are
better as Markdown tables.

## Outcome files

Frontmatter: `title`, `area` (one of together, why, who, what, how, when),
`summary`, `recommended_activity` (that activity must list this outcome in its
`produces`), `used_by`, optional `also_known_as`.

Body sections:

1. Opening paragraph (no heading): what it is in plain words.
2. `## Why it matters` — what goes wrong without it.
3. `## What good looks like` — a short checklist.
4. `## Example` — a small, realistic example (a table, a few sentences, or a
   fenced block). Use one running example product where possible: **"FreshCart",
   a grocery delivery app for a regional supermarket chain**.
5. `## Common mistakes`

## Group files

Frontmatter: `title`, `question`, `order`, `color` (see "Colours" below), and
`icon` (any name from https://lucide.dev/icons, such as `target` or
`lightbulb`). Body: one paragraph on the intent, then `## How to choose`
comparing the activities in the group in plain language ("Start with X. Reach
for Y when…"), then optionally `## If you only have an hour`.

## Colours

Each group is a colour of sticky note, and the colours are a system: every
phase of a discovery is one family of hues, so a reader can tell which phase an
activity belongs to before reading a word. When you add a group, give it a
colour from its phase's family (phases are listed in `PHASES` in
`src/lib/data.ts`):

| Phase | Family | Colours |
|---|---|---|
| Align | warm | `sun`, `coral`, `rose` |
| Understand | violet | `plum`, `iris` |
| Shape | blue-green | `sky`, `teal` |
| Decide | green | `mint`, `olive` |
| Plan and hand over | neutral | `clay`, `slate` |
| Outside the phases (daily rituals) | plain | `paper`: a white note with a dashed outline |

The bright highlighter yellow is never a group colour: it marks what is
selected, recommended or current, which is why `sun` is a deeper, warmer
yellow. Resource types on the Learn page are shown by icon
and label only, so group colours always mean a group.

## Checking your work

Run `npm run build`. If it succeeds, the content is valid. If it fails, the
message names the file and field to fix. Run `npm run dev` to preview at
http://localhost:4321.
