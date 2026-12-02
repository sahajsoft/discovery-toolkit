---
title: Value versus effort
group: prioritise
summary: Place each feature on a two-by-two grid of value against effort to spot the quick wins, the big bets and the work not worth doing.
sequence: 63
duration: 60
difficulty: easy
people: [product, business, tech, ux]
produces: [prioritised-features]
needs: []
alternatives:
  - activity: tech-business-ux-review
    when: You want business value and user value judged separately by the right people, with doubt made visible, because you plan to sequence the features into waves afterwards.
  - activity: cost-of-delay
    when: Value depends heavily on timing, and "high value" would hide the difference between a feature needed before the Christmas rush and one that could wait a year.
  - activity: dot-voting
    when: You only have twenty minutes and need to shortlist a long list before anyone rates effort.
  - activity: moscow
    when: A release date or budget is already fixed and you need an in-or-out line, not a ranking of everything.
  - activity: sequencer
    when: You have already rated the features and now need to decide which ones go in which wave of building.
use_when:
  - You have a long, unsorted feature list and need a quick first cut.
  - You want a picture that executives understand at a glance.
  - You have an hour or less.
skip_when:
  - Features depend heavily on each other; the grid ignores order and dependencies.
  - Value is hotly disputed; the grid will only move the argument onto the vertical axis.
materials:
  - A large two-by-two grid on the wall, with value running up and effort running across
  - The feature cards
  - Effort ratings from the tech people, if you already have them
origin: "A long-standing lean and consulting tool with no single author, often called the impact/effort matrix. Its more rigorous cousin is Weighted Shortest Job First, which grew out of Don Reinertsen's The Principles of Product Development Flow (2009)."
also_known_as: [Impact/effort matrix, Value/complexity grid, Quick-wins matrix, 2x2 prioritisation]
template:
  kind: matrix
  caption: "Agree what value means in one sentence, place cards along the effort axis first, then slide each one up or down for value."
  x_axis: { label: Effort, low: Less work, high: More work }
  y_axis: { label: Value, low: Less value, high: More value }
  quadrants:
    - title: Quick wins
      hint: High value, low effort. Do these first.
    - title: Big bets
      hint: High value, high effort. Plan them and find a smaller first slice.
    - title: Fill-ins
      hint: Low value, low effort. Only if cheap and nearby.
    - title: Money pits
      hint: Low value, high effort. Drop them, or ask why they're here.
  notes:
    - { text: "Reorder last basket", x: 0.2, y: 0.84 }
    - { text: "Substitutions", x: 0.36, y: 0.64 }
    - { text: "Christmas delivery slots", x: 0.74, y: 0.86 }
    - { text: "Save favourite lists", x: 0.22, y: 0.3 }
    - { text: "Live driver tracking", x: 0.78, y: 0.3 }
  source:
    name: Impact/effort matrix, a common lean prioritisation tool with no single author
  downloads:
    - label: Impact/effort matrix template by Miro
      url: https://miro.com/templates/impact-effort-matrix/
      tool: miro
---

Value versus effort is the simplest prioritisation picture there is: two axes, four boxes, and every feature placed by asking "how much good does it do?" and "how much work is it?" Its strength is speed and clarity. In an hour, a long list turns into a handful of obvious quick wins, a few big bets that need thought, and some cards that quietly fall off the bottom. Its weakness is the same simplicity, since it folds business value and user value into one number and says nothing about order or dependencies. Treat it as a fast first cut, then refine with the [sequencer](/activities/sequencer) or [MoSCoW](/activities/moscow).

## How to run it

1. **Define value in one sentence** before anything else, tied to the [business goals](/activities/product-goals). For FreshCart: "value means more repeat orders or fewer failed deliveries."
2. **Place cards along the effort axis first**, led by the tech people and relative to each other. Effort is usually less contested, so it builds momentum.
3. **Slide each card up or down for value**, led by the product and business people, without moving it sideways.
4. **Read the quadrants aloud.** Name the quick wins, the big bets, the fill-ins and the money pits, and check that the group agrees with each.
5. **Decide what to do with each quadrant.** Quick wins go to the top of the list; big bets get split into a smaller first slice; money pits are challenged or dropped.
6. **Photograph the grid** and write the order you agreed underneath it.

## What good looks like

Cards spread across all four boxes rather than bunched in the top left. Quick wins are genuinely quick, big bets have a named first slice, and at least a few cards have been dropped or parked. The group can explain the placement of any card in a sentence.

## Facilitation tips

- If everything lands in the top half, ask people to place cards relative to each other: "is this more or less valuable than reorder last week's basket?"
- Keep the axis labels relative (lower, higher) rather than absolute numbers, which invite false precision.
- Watch for big bets that are really two features. Splitting them often turns half of the work into a quick win.

## Running it remotely

Draw the grid on a shared whiteboard and lock it. Ask tech people to drag cards horizontally first, then hand over to business people to drag vertically, so each axis is set by those best placed to judge it.

## Watch out for

- **A crowded top-right corner.** If most cards are big bets, the features are too big; split them.
- **Ignoring dependencies.** A quick win that needs a big bet first is not quick.
- **Mistaking the grid for a plan.** It sorts a list; it does not say what ships when.
