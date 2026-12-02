---
title: Is / Is not / Does / Does not
group: vision
summary: Sort ideas about the product into four boxes (what it is, what it is not, what it does, what it does not do) to draw clear boundaries everyone agrees on.
sequence: 12
duration: 60
difficulty: easy
people: [sponsor, business, product, ux, tech]
produces: [product-boundaries]
needs: []
alternatives:
  - activity: moscow
    when: The argument is about which specific features make the first release, not about what kind of product this is.
  - activity: press-release
    when: You want boundaries expressed in customer language; the FAQ's "what it will not do" answers do the same job with more context.
use_when:
  - People keep proposing features that belong to a different product.
  - The vision is agreed but its edges are blurry.
  - You need to tell stakeholders clearly what will not be built.
skip_when:
  - Scope was settled in detail elsewhere and nobody is contesting it.
materials:
  - A wall split into four quadrants with the headings written large
  - Sticky notes and markers, one pad per person
  - The product vision on the wall nearby
origin: Activity 3 of Paulo Caroli's Lean Inception (2018). Jonathan Rasmusson's Agile Inception Deck has a similar "NOT list" with in, out and unresolved columns (The Agile Samurai, 2010).
also_known_as: [Is / Is not, In and out list, NOT list]
lean_inception: 3
template:
  kind: board
  columns: 2
  caption: Write the product name above the four boxes. The "not" boxes matter most; they are the decisions that stop scope creep later.
  cells:
    - title: The product IS
      hint: What kind of thing is it?
    - title: The product IS NOT
      hint: What might people wrongly assume it is?
    - title: The product DOES
      hint: Which jobs does it do for its users?
    - title: The product DOES NOT
      hint: What does it deliberately leave out?
  source:
    name: Is / Is not / Does / Does not, from Lean Inception
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/product-is-isnot.html
  downloads:
    - label: Copy Paulo Caroli's Lean Inception board in Miro
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

This activity draws the edges of the product by asking four plain questions: what is it, what is it not, what does it do, and what does it not do? The "not" boxes are where the value lies. Everyone agrees a grocery app delivers groceries; the useful conversation is whether FreshCart also sells meal kits, competes on price with discount chains, or lets stores run their own promotions. Putting those ideas in a box marked IS NOT or DOES NOT, with the sponsor nodding, saves weeks of feature debates later because the decision is already on the wall.

## How to run it

1. **Draw the four quadrants** and read the product vision aloud so everyone starts from the same sentence.
2. **Everyone writes one idea per sticky note** for ten minutes, silently. Encourage people to write things they are unsure about; those are the most useful.
3. **Place each note in the matching quadrant.** People read their notes as they post them.
4. **Read each quadrant aloud and merge duplicates.** Start with IS, then IS NOT, DOES, DOES NOT.
5. **Discuss and settle disagreements.** When a note could go either way ("does it offer same-day delivery?"), ask the sponsor to decide. If they cannot yet, park it in a small "unresolved" area and give it an owner.

## What good looks like

Each quadrant has a handful of short, specific statements. For FreshCart: IS "a delivery app for our own stores"; IS NOT "a marketplace for other retailers"; DOES "let customers book a two-hour slot"; DOES NOT "deliver alcohol in the first release". The not-quadrants hold at least as many decisions as the positive ones, and any unresolved items have an owner and a date. Together these become the [product boundaries](/outcomes/product-boundaries).

## Facilitation tips

- If IS NOT and DOES NOT are nearly empty, prompt: "What would a competitor do that we will not?" and "What would a stakeholder be surprised we are not doing?"
- Keep statements short and concrete. "Does not handle payments in store" is useful; "Does not do everything" is not.
- Revisit the board during [feature brainstorming](/activities/feature-brainstorming) whenever a feature looks like it belongs in DOES NOT.

## Running it remotely

Use four frames on a shared whiteboard and a five-minute silent writing round. Then have the facilitator drag notes into place while each author explains theirs in one sentence.

## Watch out for

- **Features instead of boundaries.** A list of fifty DOES notes is a backlog, not a boundary. Push people to the bigger statements.
- **Unresolved items forgotten.** If nobody owns them, they come back as surprises.
- **No decision maker in the room.** Without the sponsor, the "not" boxes are just opinions.
