---
title: MVP canvas
group: prioritise
summary: Bring the week's work together on one page that says what the first MVP is, who it is for, what it includes, how you will know it worked, and what it will cost.
sequence: 70
duration: 120
difficulty: medium
people: [sponsor, business, product, ux, tech]
produces: [mvp-definition]
needs: []
lean_inception: 10
alternatives:
  - activity: lean-canvas
    when: You are still testing whether the business model works at all, rather than defining the first slice of a product.
  - activity: product-canvas
    when: You want one page for the whole product and its vision, not for the first release.
  - activity: scope-negotiation
    when: Stakeholders have not yet agreed what fits in the first release; settle that before filling in the canvas.
use_when:
  - You have sequenced features and drawn an MVP line, and need to describe the MVP in one place.
  - Stakeholders need a one-page summary to approve or fund the first release.
  - The team needs to agree how it will judge whether the MVP worked.
skip_when:
  - The first release is a fixed, contractual scope with no hypothesis to test; a release plan says more.
materials:
  - The MVP canvas, drawn large on the wall or one copy per group
  - All the week's outputs on the wall, from vision and personas to journeys and the sequencer
  - Sticky notes and markers
origin: "Paulo Caroli, Lean Inception: How to Align People and Build the Right Product (2018), activity 10 of the Lean Inception week. The idea of an MVP as a test of a hypothesis comes from Eric Ries, The Lean Startup (2011)."
also_known_as: [Minimum viable product canvas, MVP definition]
template:
  columns: 3
  caption: "Fill the blocks in number order from the outputs already on the wall, and repeat for the next increment if time allows."
  cells:
    - title: Segmented personas
      order: 2
      hint: Who is this MVP for? Can we test it with a smaller group?
      rows: 3
    - title: MVP proposal
      order: 1
      hint: What is this MVP, and what are we trying to learn?
    - title: Expected result
      order: 5
      hint: What learning or result do we expect?
      rows: 3
    - title: Features
      order: 4
      hint: What will we build? Which actions get simpler or better?
      rows: 4
    - title: Journeys
      order: 3
      hint: Which journeys will this MVP improve?
      rows: 3
    - title: Metrics to validate the business hypotheses
      order: 6
      hint: What data tells us to persevere or pivot?
      rows: 3
    - title: Cost and schedule
      order: 7
      hint: What will it cost, and when can we check the data?
  source:
    name: "Build the MVP Canvas (The Lean Inception)"
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/build-mvp-canvas.html
  downloads:
    - label: Lean Inception workshop board by Paulo Caroli
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

An MVP, or minimum viable product, is the smallest version of the product that real people can use and that teaches you whether you are on the right track. The MVP canvas is the last working session of a Lean Inception, and it pulls everything together: the vision, the personas, the journeys and the features above the [sequencer](/activities/sequencer)'s MVP line, plus the results you expect and how you will measure them. Its power is that it fits on one page. A sponsor can read it in two minutes, and the team can check every later decision against it. It works best after the sequencer, because the features block is then a choice the group has already made rather than a fresh argument.

## How to run it

1. **Split into groups, one per block.** With a group of twelve, pairs work well. Give the MVP proposal block to the people closest to the product decision.
2. **Fill in each block from the outputs on the wall.** Personas come from the [personas](/activities/personas) session, journeys from the [to-be journeys](/activities/to-be-journey), and features from the waves above the MVP line. Nothing new should be invented here.
3. **Write the metrics as a test.** Phrase the expected result as a hypothesis and the metric as its check. For FreshCart: "We believe busy parents in the three pilot towns will reorder weekly; we will know when 30% of first-time shoppers place a second order within 14 days."
4. **Present the canvas and refine it together.** Each group reads its block aloud; the room checks that the blocks agree with each other.
5. **Repeat for later MVPs** if time allows, using the next increments from the sequencer.

## What good looks like

A single page where every block is consistent with the others: the features serve the journeys, the journeys serve the personas, and the metrics test the proposal. The cost and schedule block is honest, and the sponsor can say yes or no to it as written. Someone who missed the week can read it and understand what is being built first and why.

## Facilitation tips

- Write the MVP proposal last if it is stuck; the other blocks often make it obvious.
- Challenge any metric that cannot fail. "Users will like it" is not a test.
- Keep the cost and schedule block in ranges, and link it to the [estimates](/outcomes/estimates) where they exist.

## Running it remotely

Put the canvas on a shared board with each block in its own frame, and assign a breakout room per block for twenty minutes before everyone returns to present.

## Watch out for

- **The MVP as the finished product.** It is the first step, built to learn; say so on the canvas.
- **New features sneaking in.** Anything not on the sequencer wall goes on a parking board.
- **Vanity metrics.** Downloads and page views rarely test the hypothesis; behaviour like repeat orders does.
