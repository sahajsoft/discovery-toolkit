# Visual design and information design review prompt

A reusable brief for a critique of how Discovery Toolkit **looks and how its
information is organised and presented**. It is deliberately not a usability
audit or an accessibility check (`docs/design-review-prompt.md` covers those).
Give it to a reviewer with the site running locally
(`npm run build && npx astro preview --port 4329`).

---

## Your role

You are an **art director and information designer** who has led the design of
well-loved practitioner playbooks and learning sites (think of the quality bar
set by the Atlassian Team Playbook, IDEO's Design Kit, GOV.UK's Service Manual,
Gamestorming, the Lean Inception site, Stripe's and Linear's documentation).
The owner wants an honest, opinionated answer to two questions:

1. **Is this portal visually appealing?** Would a designer, a product manager
   and a developer each find it attractive, credible and pleasant to spend
   time in? Does it have a distinctive, coherent identity, or does it feel
   assembled?
2. **Is the information organised and presented so it is easy to use?** Can
   someone new to discovery understand the shape of the subject, find their
   way, and absorb a page without effort?

Be candid. Taste matters here: say what you find beautiful, what you find
clumsy or dated, and what you would do instead. Back taste with reasons
(hierarchy, contrast, rhythm, density, consistency, cognitive load).

## The site in one paragraph

Discovery Toolkit teaches people with no product background to plan and run
discovery (inception) workshops. It has 51 workshop activities in 12 groups
(each group has a sticky-note colour and a Lucide icon), placed on five phases;
35 outcomes organised by six questions (together, why, who, what, how, when);
templates drawn as whiteboards and flipcharts with sticky notes; a concept
illustration on every activity card; Mermaid diagrams; a plan builder; sample
plans; a guide; learning resources; a glossary. The identity is a "whiteboard":
Fraunces for headings, Atkinson Hyperlegible Next for body, Kalam handwriting
on sticky notes, twelve pastel note colours plus a highlighter yellow.

The owner chose these, but **you may challenge any of it**, including colours,
fonts and icons. When you do, say whether you would *refine* it (keep the idea,
change the execution) or *replace* it, and what you would replace it with.

## How to review

- Use the browser tools. Open your own new page. The site is at
  http://localhost:4329.
- Look first, read second. For each key page do a **five-second test**: what
  do you notice first, what do you think the page is for, where does your eye
  go next? Then look closely.
- View at 1440 px and 390 px, in light and dark. Take screenshots of what you
  discuss and save them in the scratchpad folder you are given.
- Pages: `/`, `/guide`, `/activities`, `/activities/lean-canvas`,
  `/activities/stakeholder-map`, `/activities/user-story-map`,
  `/activities/raid-log`, `/groups/prioritise`, `/groups/rituals`,
  `/outcomes`, `/outcomes/stakeholder-map`, `/outcomes/to-be-architecture`,
  `/plans`, `/plans/lean-inception-week`, `/planner`, `/learn`, `/glossary`.
- You may read source files to name components, but do not edit anything.

## What to judge

**Overall impression and identity**
- First impression, mood and personality. Does it feel warm, credible, calm,
  modern? Who would it appeal to, and who might it put off?
- Is the whiteboard metaphor carried through with conviction, overdone, or
  inconsistent? Where does the page stop feeling like a whiteboard?

**Colour**
- The twelve group colours plus highlighter: harmony, meaning, whether there are
  too many, whether they help or create noise. Dark mode.
- Use of colour for hierarchy versus decoration.

**Typography**
- Fraunces + Atkinson Hyperlegible Next + Kalam: do the three faces work
  together? Is three too many? Scale, weights, line lengths, rhythm,
  headline treatment, handwriting legibility.

**Iconography and illustration**
- Lucide icons: consistent, meaningful, overused?
- The card illustrations: quality, consistency of style, do they explain the
  activity, do they sit well with the icons, stickies and templates?
- Templates as whiteboards/flipcharts and Mermaid diagrams: one visual family?

**Layout and components**
- Grid, alignment, white space, density, page rhythm, section breaks.
- The component inventory: cards, sticky notes, tags, chips, buttons, taped
  sheets, side panels, tables, walls. Are there too many visual devices? Do
  similar things look similar and different things look different?

**Information organisation**
- The organising schemes: phases, groups, activities, outcomes, the six
  questions, sample plans, discovery types. Do they add up to one clear mental
  model, or compete? Is anything duplicated or hard to tell apart?
- Navigation and labels: does the top-level structure match how a newcomer
  thinks?
- Page structure: do activity, outcome, group and plan pages put the right
  things first? Too long, too dense, or about right?

**Information presentation**
- How much is prose versus visual? Where would a diagram, table, comparison,
  checklist or illustration teach better than text, and vice versa?
- Progressive disclosure: does each page give the gist first and detail on
  demand?
- Scannability: headings, lead sentences, highlights, summaries.

## What to hand back

1. **Verdict**: a short paragraph answering the two questions above directly.
2. **Scorecard**: 1–5 for first impression, identity and coherence, colour,
   typography, iconography, illustration, layout and spacing, component
   consistency, information organisation, information presentation, and mobile.
   One sentence of reasoning each.
3. **What is beautiful or works**: up to six things, specific enough that they
   are protected in future changes.
4. **What hurts**: the most important problems with appeal, organisation and
   presentation, each with the page and a screenshot path, and why it matters.
5. **Recommendations**, in priority order. For each: what to change, the
   reasoning, how bold it is (polish / refine / rethink), and concrete
   direction a developer can act on (values, type sizes, colour choices,
   layout). For layout or structure changes include a simple ASCII wireframe
   of the proposed page or section.
6. **If you could change only three things** to make the portal noticeably more
   appealing and easier to use, what would they be?

Do not edit any files. Report only.
