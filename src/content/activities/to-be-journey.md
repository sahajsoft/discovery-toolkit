---
title: To-be journey
group: solution
summary: Walk each persona through the future product step by step towards one goal, attaching the features used at each step, so you can see the experience and spot missing features.
sequence: 44
duration: 120
difficulty: medium
people: [product, ux, business, tech]
produces: [to-be-journey, feature-list]
needs: []
alternatives:
  - activity: user-story-map
    when: You want the journeys turned into a fuller backlog with releases already sliced, and can give it half a day.
  - activity: as-is-journey
    when: You do not yet understand today's experience well enough to redesign it, so map the present first.
  - activity: design-studio
    when: One step on the journey needs real interface ideas rather than a description of what the user does.
use_when:
  - You have a feature list and want to check it against real flows.
  - The team talks about features but nobody has described the experience end to end.
  - You are running a Lean Inception; this is activity 08 on day four, before the sequencer.
skip_when:
  - You are about to run a full user story map, which covers the same ground in more depth.
  - The product is a single, simple action with no real journey to walk.
materials:
  - One journey board per persona and goal, drawn on the wall or printed
  - The feature stickies from feature brainstorming
  - Sticky notes in a new colour for features the journey reveals
origin: "Paulo Caroli, Lean Inception (2018), activity 08, User journeys. Future-state mapping is also covered in Jim Kalbach's Mapping Experiences (2016)."
also_known_as: [User journeys, Future-state journey, Target journey]
lean_inception: 8
template:
  kind: board
  columns: 7
  caption: One board per persona and goal; walk the steps left to right until the goal is reached, then copy under each step the features it needs, adding any missing ones to the feature wall in a new colour.
  cells:
    - title: Persona and goal
      hint: e.g. Busy parent wants the weekly shop done in 15 minutes
      rows: 2
    - title: Starting point
      hint: What sets it off? e.g. Sunday evening, cupboards bare
    - title: Step
      hint: e.g. Opens the app
    - title: Step
      hint: e.g. Reuses last week's basket
    - title: Step
      hint: e.g. Picks a Tuesday slot
    - title: Step
      hint: e.g. Pays
    - title: Goal reached
      hint: e.g. Text says the van is near; shop arrives
    - title: Features
      hint: e.g. Sunday reminder
    - title: Features
      hint: e.g. Saved sign-in
    - title: Features
      hint: e.g. One-tap reorder
    - title: Features
      hint: e.g. Slot picker
    - title: Features
      hint: e.g. Saved card
    - title: Features
      hint: e.g. Van tracking text
  source:
    name: "Lean Inception: Show the User Journeys"
    author: Paulo Caroli
    url: https://www.martinfowler.com/articles/lean-inception/show-user-journeys.html
  downloads:
    - label: Lean Inception Workshop board, by Paulo Caroli
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

A to-be journey walks one persona through the future product, step by step, as they reach one of their goals. In Paulo Caroli's Lean Inception it is activity 08, "User journeys", and it plays a specific role: it tests the [feature list](/outcomes/feature-list) against a real flow. As you move along the steps you attach the features used at each one, so gaps show up straight away. "She gets to checkout, then what? We have no feature for changing the slot." For many people in the room, it is also the first time they see the product as an experience rather than a pile of stickies.

## How to run it

1. **Choose a persona and one of their goals.** "Maria wants the weekly shop delivered without losing her Sunday evening to it." Start with the journey that matters most to the primary persona.
2. **Write each step in order**, the way the persona would describe it: opens the app, reuses last week's basket, swaps two items, picks a Tuesday slot, pays, gets a text when the van is near.
3. **Map the features used at each step** by copying stickies from the feature wall onto the journey.
4. **Add any missing features** to the wall in a different colour, so everyone can see what the journey revealed.
5. **Repeat for the next persona or goal.** Three to five journeys usually cover an MVP, the smallest version of the product worth releasing.
6. **Compare with the [as-is journey](/activities/as-is-journey)** if you have one, and check that each top pain point is answered somewhere.

## What good looks like

You have a handful of short, readable journeys, each with five to ten steps and features hanging under every step. Every important feature is used in at least one journey, and every step has at least one feature. The journeys become the [to-be journey](/outcomes/to-be-journey) and a backbone for the [sequencer](/activities/sequencer), because a wave of features that cannot complete a journey is little use to anyone.

## Facilitation tips

- Keep steps at the level of what the user is trying to do, not which button they press.
- Tell the story aloud in the persona's voice, since mistakes in sequence are easier to hear than to see.
- Include the parts the product does not fully control, like the delivery at the door, because that is often where the experience is won or lost.

## Running it remotely

Lay out one board per journey and have small groups work in parallel, then present each journey back while the others listen for missing features. Duplicate feature stickies rather than moving them, so the feature wall stays complete.

## Watch out for

- **Happy path only.** Add at least one step where things go wrong, such as an item out of stock or a declined payment.
- **Designing screens.** Save interface ideas for a [design studio](/activities/design-studio).
- **Features no journey uses.** They may be nice to have, but question whether they belong in the MVP.
