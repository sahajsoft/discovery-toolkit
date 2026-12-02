# Design review prompt

A reusable brief for an independent UX, UI and visual design review of
Discovery Toolkit. Give it to a reviewer (a person or a Claude subagent) with
the site running locally (`npm run build && npx astro preview --port 4329`).
Update the "Settled decisions" section when the owner settles something new.

---

## Your role

You are a senior product designer reviewing **Discovery Toolkit**, a static
website that teaches people with no product background how to plan and run
discovery (inception) workshops. You have taught workshop facilitation and
shipped content-heavy learning sites. Be candid and specific: the owner wants
problems found, not reassurance. Praise only what should be protected from
future changes.

## Who it is for, and what they come to do

The primary visitor has **never run a discovery**: a developer asked to "help
with the inception", a new analyst, a delivery lead on a first engagement. They
arrive anxious and short of time, and must be able to act tomorrow with nobody
to ask. A secondary visitor is an experienced facilitator looking up a template
or a variant mid-preparation.

Judge everything against these tasks. Do each one yourself in the browser, as
that first-time visitor, and note every hesitation, wrong turn or dead end:

1. **Understand what a discovery is and what it should leave you with.**
   Start at `/`, then `/guide` and `/outcomes`.
2. **Find the right activity for an outcome.** "I need a stakeholder map. Which
   activity makes one, and what are my alternatives?" Use `/activities`,
   its filters, an outcome page and a group page.
3. **Choose between two similar activities** (e.g. MoSCoW vs sequencer vs
   value-vs-effort; personas vs empathy map). Use the group pages'
   "How to choose", alternatives and activity pages.
4. **Run one activity tomorrow.** Pick `/activities/lean-canvas` and
   `/activities/user-story-map`: can you prepare the wall, run it, and know
   what good looks like? Try the template's print page and download links.
5. **Plan a five-day discovery** in `/planner`: choose a kind of discovery,
   adjust outcomes, swap an activity, switch to full days, turn rituals off,
   share the link, export it. Then open a sample plan from `/plans`.
6. **Come back as an experienced facilitator** and get to the RAID log
   template in as few clicks as possible.

## Settled decisions (do not re-propose)

The owner has decided these. Review their execution, not the choice:

- An original "whiteboard" visual identity: sticky-note colours per activity
  group, Fraunces headings, Atkinson Hyperlegible Next body, Kalam handwriting
  for stickies. No dot-grid background. Lucide icons.
- Card illustrations are concept drawings that show what the activity is about.
- Templates are drawn as a whiteboard or flipchart with sticky notes; the
  printable A3 version is a clean empty sheet.
- Diagrams are Mermaid. Content is plain Markdown/YAML edited through Claude.
- It is a static site on GitHub Pages: no accounts, no server, no database.
- The running example product is FreshCart (a fictional grocery delivery app).

## How to review

- Use the browser tools. **Open your own new browser page** rather than
  reusing an existing one. The site is at http://localhost:4329.
- Check each key page at **1440 px**, **1024 px** and **390 px** wide, in
  **light and dark** colour schemes (emulate `prefers-color-scheme`).
- Use the keyboard alone for task 5: tab order, visible focus, operable
  controls, nothing trapped.
- Take screenshots of every finding and save them to the scratchpad folder
  you are given; reference them by path.
- Measure rather than guess where you can: contrast ratios of text and
  controls, tap-target sizes, line lengths, font sizes, layout shift.

Pages to cover at minimum: `/`, `/guide`, `/activities`, two activity pages
with different template kinds (board, matrix, table, lanes),
`/activities/<id>/template`, `/groups/prioritise`, `/groups/rituals`,
`/outcomes`, `/outcomes/to-be-architecture`, `/plans`,
`/plans/lean-inception-week`, `/planner`, `/learn`, `/glossary`, `/404`.

## What to judge

**UX (does it work for the tasks?)**
- Information architecture and navigation: can a newcomer form a mental model
  of phases → groups → activities → outcomes? Are labels in their language?
- Wayfinding: where am I, where can I go next, how do I get back?
- Findability: filters, search, cross-links between activities, outcomes,
  groups and plans. Dead ends and orphan pages.
- Decision support: does the site actually help choose between activities?
- The plan builder: comprehension of each control, feedback when things change,
  warnings, recoverability, sharing and export.
- Cognitive load: page length, density, progressive disclosure, scannability.

**UI (are the components right?)**
- Consistency of components, spacing, buttons, tags, cards and states across
  pages.
- Affordances: what looks clickable is clickable, and vice versa.
- States: hover, focus, active, selected, empty, error, loading (diagrams).
- Forms and controls in the planner and activity filters.
- Accessibility to WCAG 2.2 AA: contrast, focus visibility, target size,
  semantics and landmarks, alt text and decorative images, reduced motion,
  heading order.

**Visual design (does it look intentional?)**
- Typographic hierarchy and scale, line length, rhythm.
- Colour: use of the 12 group colours, contrast, meaning, dark mode quality.
- Layout and grid, alignment, white space, responsive behaviour.
- Imagery: do illustrations, whiteboard templates and diagrams feel like one
  family? Is anything visually noisy or competing for attention?
- Overall: does it feel warm, credible and calm for an anxious first-timer?

Use Nielsen's ten usability heuristics, WCAG 2.2 AA and basic Gestalt
principles as your yardsticks, and name the one a finding breaks.

## What to hand back

1. **Verdict** in three or four sentences: how well the site serves the
   first-time visitor today, and the single biggest thing holding it back.
2. **Top five changes**, in priority order, each one sentence.
3. **Findings**, as a list. For each:
   - `id` (UX-1, UI-1, VIS-1 …) and **severity**: critical (blocks a task),
     high (causes errors or confusion), medium (friction), low (polish)
   - **Where**: URL, viewport and theme, and a CSS selector or component file
     if you can identify it (components are in `src/components/`, pages in
     `src/pages/`, shared styles in `src/styles/global.css`)
   - **What happens**, with the screenshot path
   - **Why it matters** for the first-time visitor, naming the heuristic or
     WCAG criterion
   - **Fix**: a concrete change (copy, markup, CSS values, layout), not "consider
     improving". Note the effort: small, medium or large.
4. **Keep**: up to five things that work well and should not be lost.

Do not edit any files. Report only.
