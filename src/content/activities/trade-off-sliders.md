---
title: Trade-off sliders
group: goals
summary: Rank the forces that pull on a project (scope, time, cost, quality and more) so that when something has to give, everyone already knows what.
sequence: 24
duration: 45
difficulty: easy
people: [sponsor, business, product, tech]
produces: [trade-off-priorities]
needs: []
alternatives:
  - activity: moscow
    when: You need to rank individual features rather than the forces acting on the whole project.
  - activity: scope-negotiation
    when: Priorities are already clear but stakeholders disagree on what fits in the budget.
use_when:
  - Stakeholders say everything is equally important.
  - You expect pressure on the date, budget or scope later and want the decision made calmly now.
  - Business and tech people quietly disagree about how much quality or speed matters.
skip_when:
  - The project is tiny and has one decision maker who is in the room every day.
materials:
  - A wall chart or slide with one row per slider and five positions from "fixed" to "flexible"
  - One marker per slider (a sticky note or a magnet works)
origin: The Agile Samurai, Jonathan Rasmusson (2010), part of the Agile Inception Deck. Boost calls the same idea Success Sliders.
also_known_as: [Success sliders, Project sliders, Trade-off matrix]
template:
  kind: lanes
  caption: Put one knob on each row, and never two knobs in the same column. Add a column for every slider you add.
  steps: [On (fixed), Firm, Middle, Flexible, Off (very flexible)]
  lanes:
    - title: Scope
      hint: Every feature on the list makes it in
    - title: Budget
      hint: We stay within the agreed spend
    - title: Time
      hint: Live on the agreed date, before the Christmas peak
    - title: Quality
      hint: High quality, few defects
    - title: Ease of use
      hint: One of the other things that matter; add your own
  source:
    name: The Agile Inception Deck, trade-off sliders
    author: Jonathan Rasmusson
    url: https://agilewarrior.wordpress.com/2010/11/06/the-agile-inception-deck/
  downloads:
    - label: Blank Inception Deck in PowerPoint (the sliders are slide 12)
      url: https://agilewarrior.wordpress.com/wp-content/uploads/2010/11/blank-inception-deck.pptx
      tool: web
---

Every project is squeezed by the same handful of forces: how much it does, when it lands, what it costs and how good it has to be. Trade-off sliders put those forces side by side and make the group agree on an order, with one rule that does all the work: **no two sliders can sit in the same position**. Nobody gets to say "all of it, on time, on budget". Ranking forces people to say out loud which thing they would protect and which they would sacrifice, which is exactly the conversation that otherwise happens in a panic three months into delivery.

## How to run it

1. **Pick the sliders.** Start with scope, time, budget and quality, then add the two or three forces that matter for this product. Common extras are user experience, security, ease of change, and "beat a competitor to market".
2. **Explain the one rule.** Each slider takes its own position from fixed to very flexible. Two sliders cannot share a column.
3. **Ask the sponsor to place them first**, silently, and then ask the rest of the group to move any slider they disagree with while explaining why.
4. **Test each position with a concrete question.** "If we are three weeks late, would you rather drop features or move the date?" Real trade-offs surface faster than abstract ones.
5. **Photograph the final positions** and write one sentence under each slider saying what it means in practice, for example "Time is fixed: the regulatory deadline is 31 March."

## What good looks like

The sliders are in a clear order, the sponsor has agreed to it in front of the team, and each position has a short reason attached. Most importantly, the team can use it later: when a hard choice comes up in delivery, someone can point at the chart and the decision is mostly made.

## Facilitation tips

- Sponsors often try to keep everything at "fixed". Hold the rule gently but firmly; the activity is worthless without it.
- If quality ends up "very flexible", pause. Ask what that means for security, performance and support, because the team will be living with that choice.
- Revisit the sliders at the showcase, and again whenever something big changes.

## Running it remotely

Draw a grid on the whiteboard with one row per slider and give each slider a coloured card. Lock the grid so only the cards move. Ask people to drag cards in silence for three minutes before anyone speaks.

## Watch out for

- **Too many sliders.** More than seven and the ranking stops meaning anything.
- **Vague sliders.** "Quality" can mean bug-free, fast, accessible or secure. Split it if people read it differently.
- **Agreement without the decision maker.** If the person who will actually make the call is absent, the result is a guess.
