---
title: Product goals
group: goals
summary: Agree the three to five business goals the product must achieve, so every feature discussed later can be traced back to one of them.
sequence: 20
duration: 60
difficulty: easy
people: [sponsor, business, product, ux, tech]
produces: [business-goals]
needs: []
alternatives:
  - activity: impact-mapping
    when: You need to connect each goal to the people whose behaviour must change and the features that would change it, not just agree the goals.
  - activity: success-metrics
    when: The goals are already agreed and the gap is that nobody can say how they will be measured.
use_when:
  - Different stakeholders want the product for different reasons.
  - You are about to brainstorm features and need something to judge them against.
  - The sponsor's goal is a single number ("grow online sales") and you need to understand what sits behind it.
skip_when:
  - Clear, written goals already exist and the group agrees with them; review them in ten minutes instead.
materials:
  - The goals template printed large, one column per goal
  - Sticky notes and markers, one pad per person
  - The product vision and is / is not board on the wall nearby
origin: Activity 4 of Paulo Caroli's Lean Inception (2018). The same question appears as "Why are we here?" in Jonathan Rasmusson's Agile Inception Deck (The Agile Samurai, 2010).
also_known_as: [Business goals, Objectives]
lean_inception: 4
template:
  kind: board
  columns: 3
  caption: Cluster everyone's notes into columns, then name each column as one goal. Keep three to five columns.
  cells:
    - title: Goal 1
      hint: One sentence with a verb and an outcome
    - title: Goal 2
      hint: e.g. Make online the easiest way to do the weekly shop
    - title: Goal 3
      hint: e.g. Halve the phone orders stores pick by hand
    - title: Notes that say the same thing
      hint: Everyone's stickies for this goal, grouped
      rows: 2
    - title: Notes that say the same thing
      rows: 2
    - title: Notes that say the same thing
      rows: 2
  source:
    name: Lean Inception, product goals activity
    author: Paulo Caroli
    url: https://caroli.org/en/lean-inception-4/
  downloads:
    - label: Lean Inception workshop board, with a product goals frame
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

Product goals are the handful of business outcomes the product exists to achieve. Agreeing them early matters because everything that follows (personas, features, the MVP) is judged against them. When the team later argues whether FreshCart needs a recipe section, the question becomes "which goal does it serve?", and if the answer is none, the argument is over. Collecting goals from everyone, rather than taking the sponsor's list, also reveals when people are quietly pursuing different things: marketing wants new customers, finance wants a lower cost per order, and stores want fewer phone orders to pick by hand.

## How to run it

1. **Each person writes the goals they think matter most.** Give five minutes of silent writing, one goal per sticky note, two or three notes each. Ask them to finish the sentence "This product succeeds if…".
2. **Share them and group similar goals on the wall.** Each person reads their notes as they post them, and the group clusters notes that say the same thing in different words.
3. **Rewrite each group as one clear goal.** Use a verb and an outcome: "Win back families who left for national delivery apps", not "Customer retention".
4. **Keep three to five goals for the product.** If there are more, ask the sponsor to choose, or merge. Write why each one matters and a first idea of how you will know you got there.

## What good looks like

Three to five short goal statements, each with a reason and a first idea of evidence. For FreshCart: "Make online the easiest way to do the weekly shop" (why: families are leaving for national apps; how we'll know: online share of weekly baskets). The sponsor agrees, the goals do not contradict the [product vision](/outcomes/product-vision), and they are on the wall for the [feature brainstorming](/activities/feature-brainstorming), where each feature is mapped to a goal. The result is the [business goals](/outcomes/business-goals) outcome.

## Facilitation tips

- Push vague goals toward outcomes. "Launch the app" is an output; "Reduce phone orders to stores by half" is a goal.
- If two goals pull against each other (growth versus cost), name the tension and take it to [trade-off sliders](/activities/trade-off-sliders).
- Leave detailed measures for [success metrics](/activities/success-metrics); "how we'll know" only needs a first idea here.

## Running it remotely

Give everyone five minutes to add stickies to a shared board, then cluster together on a call. Use a vote with three dots per person if you need to cut down to five goals.

## Watch out for

- **Features dressed as goals.** "Have a loyalty scheme" is a solution. Ask "so that what?" until you reach the goal.
- **Too many goals.** Ten goals means no priority. Hold the limit at five.
- **Goals nobody owns.** Each goal needs a stakeholder who cares whether it is met.
