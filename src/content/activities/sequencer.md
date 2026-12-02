---
title: Sequencer
group: prioritise
summary: Arrange the reviewed features into small, balanced waves in the order you will build them, then draw the line that marks which waves make up the MVP.
sequence: 66
duration: 120
difficulty: medium
people: [product, business, tech, ux]
produces: [prioritised-features]
needs: [tech-business-ux-review]
lean_inception: 9
alternatives:
  - activity: moscow
    when: There is one fixed release with a set date or budget and you only need an in-or-out line, not an order of building.
  - activity: user-story-map
    when: You want to slice releases along the user's journey from end to end, and the features are still too coarse to sequence.
  - activity: cost-of-delay
    when: The order should be driven by what waiting costs, for example a feature that loses its value after the Christmas peak, rather than by balancing effort and value per wave.
  - activity: value-vs-effort
    when: The features have not been rated yet, and you need a quick first sort of value against effort before you can sequence anything.
use_when:
  - You have reviewed features and need to decide which ones form the MVP.
  - The team will build in increments and wants each step to deliver something people can see.
  - Features depend on each other, so the order matters as much as the selection.
skip_when:
  - The scope is already fixed by contract and only the in-or-out question remains.
materials:
  - The rated feature cards from the technical, business and UX review
  - A flipchart with five or more numbered wave rows, each wide enough for three cards, with the rules written above them
  - A strip of tape or a thick marker for the MVP line
origin: "Paulo Caroli, Lean Inception: How to Align People and Build the Right Product (2018), activity 9 of the Lean Inception week."
also_known_as: [Feature sequencer, Wave planning]
template:
  kind: lanes
  caption: "Rules for every wave: up to 3 cards, at most 1 red, at least 1 green, no more than 5 E, at least 4 $ and 4 ♥; stick an MVP note beside the wave where the first usable release ends."
  steps:
    - Card 1
    - Card 2
    - Card 3
    - Wave check (E, $, ♥, colours)
    - MVP or increment
  lanes:
    - title: Wave 1
      hint: Green, valuable cards that others depend on
    - title: Wave 2
    - title: Wave 3
    - title: Wave 4
    - title: Wave 5
    - title: Wave 6
      hint: Later, less certain work
  source:
    name: "Sequence the Features (The Lean Inception)"
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/define-sequence.html
  downloads:
    - label: Lean Inception workshop board by Paulo Caroli
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

Picking the most valuable features is only half of prioritising; the other half is deciding the order, so that every step delivers something useful and nothing is built before what it depends on. The sequencer does this by placing the reviewed feature cards into waves, each one a small, balanced batch of work. A handful of simple rules keeps each wave honest: not too much effort, not too much doubt, and always enough value for the business and for users. Because the rules are visible on the wall, the arguments shift from "my feature first" to "does this wave still pass?", which is a much easier conversation. When the waves are full, the team draws the MVP line, and everything above it is the first version worth shipping.

## How to run it

1. **Write the rules above the waves.** Start from the toolkit's example and adapt it: at most three cards and one red card per wave; a wave cannot be all yellow or red; no more than five E of effort; at least four $ and four ♥. Caroli adds one more: a card that depends on another must sit in a later wave.
2. **Place features into waves, earliest first.** Begin with the cards that are green, valuable and enabling. For FreshCart, "browse and search products" and "pay by card" have to come before "reorder last week's basket".
3. **Check each wave against the rules.** Add up the marks out loud. If a wave breaks a rule, swap or split cards until it passes.
4. **Draw the MVP line after the first waves**, at the point where a [persona](/activities/personas) could complete a real journey and the business could learn something.
5. **Group the later waves into increments** and give each a short name, such as "Delivery slots and substitutions".

## What good looks like

Every wave passes the rules, the MVP line sits early, and the cards above it tell a coherent story: a shopper can order groceries and get them delivered, even if crudely. Everyone can say why each card is where it is, and red cards sit in later waves or have a spike planned before them.

## Facilitation tips

- Let the rules do the arguing. When someone pushes a pet feature forward, ask which card it replaces.
- Move fast at first and refine later; a rough sequence on the wall beats a perfect one in someone's head.
- Walk an MVP journey end to end once the line is drawn. Missing steps reveal missing cards.

## Running it remotely

Draw numbered wave rows on a shared board with the rules in a locked banner across the top. Put the effort and value marks on each card so totals are easy to count, and have one person keep a running tally per wave.

## Watch out for

- **An MVP line drawn too far down.** If the MVP holds most of the waves, it is a full release in disguise.
- **Rules treated as law.** They are guides; bend one deliberately and write down why.
- **Skipping the review.** Without the colours and marks from the [technical, business and UX review](/activities/tech-business-ux-review), the rules have nothing to check.
