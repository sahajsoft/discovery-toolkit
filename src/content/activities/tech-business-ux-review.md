---
title: Technical, business and UX review
group: prioritise
summary: Rate every feature on how well it is understood, how much effort it takes, how much business value it brings and how much users will love it, so you can order features on evidence rather than on who argues loudest.
sequence: 60
duration: 120
difficulty: medium
people: [tech, business, ux, product]
produces: [prioritised-features]
needs: []
lean_inception: 7
alternatives:
  - activity: value-vs-effort
    when: You need a rough first cut in under an hour and are happy to fold business and user value into one score, with no plan to sequence into waves afterwards.
  - activity: kano-model
    when: The open question is which features users expect as standard and which would delight them, rather than how much each costs to build.
  - activity: cost-of-delay
    when: Timing drives value (a seasonal peak, a regulatory date, a competitor launch), so you need to know what waiting costs, not just how valuable a feature is.
use_when:
  - You have a feature list from brainstorming or a story map and are about to sequence it.
  - Business, tech and UX people each think a different feature is the important one.
  - You need to expose which features are still poorly understood before anyone commits to them.
skip_when:
  - There are fewer than about ten features; simply talk them through.
materials:
  - The feature cards from feature brainstorming, one feature per card
  - Green, yellow and red stickers or markers for confidence
  - Pens for writing the E, $ and ♥ marks on each card
  - The review table drawn on the wall
origin: "Paulo Caroli, Lean Inception: How to Align People and Build the Right Product (2018), activity 7 of the Lean Inception week."
also_known_as: [Feature review, "Tech, business and UX review", Feature rating]
template:
  kind: table
  caption: "Rate how sure you are of what to build and of how to build it, from low to high: high on both is green, one high and one medium is yellow, anything else is red, and a low with no high beside it is not ready for the MVP."
  headers:
    - Feature
    - Sure what to build? (business, UX)
    - Sure how to build it? (tech)
    - Confidence
    - Effort (E to EEE)
    - Business value ($ to $$$)
    - UX value (♥ to ♥♥♥)
  rows:
    - [Reorder last week's basket, High, High, Green, E, "$$$", "♥♥♥"]
    - [Suggest substitutes for out-of-stock items, Medium, High, Yellow, EE, "$$", "♥♥♥"]
    - [Live driver tracking on a map, High, Low, Red, EEE, "$", "♥♥"]
    - [Weekly meal plans from past orders, Low, Medium, "Red, not for the MVP", EEE, "$$", "♥"]
  source:
    name: "Technical, User eXperience and Business Review (The Lean Inception)"
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/tech-and-business-review.html
  downloads:
    - label: Lean Inception workshop board by Paulo Caroli
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

Once the [feature brainstorming](/activities/feature-brainstorming) wall is full, the team needs a fair way to compare cards before deciding what comes first. This review gives every feature four quick marks, each from the people best placed to judge it: a confidence colour from the whole group, effort from the tech people, business value from the business people and user experience value from the UX people. Splitting the judgement this way stops one voice from deciding everything, and putting all four marks on the same card means the later [sequencer](/activities/sequencer) can balance waves at a glance. It is also where hidden doubt comes out: a feature everyone wants but nobody can explain gets a red dot, which is far better found now than in the second sprint.

## How to run it

1. **Read each feature aloud and agree what it means.** Rewrite the card if people understand it differently. Split it if it is really two features.
2. **Agree a confidence colour.** Business and UX people rate how sure they are about *what* to build, and tech people how sure they are about *how*, each as low, medium or high. High on both is green, one high and one medium is yellow, and anything else is red; a low with no high beside it means the feature is not ready for the MVP.
3. **Tech people rate the effort** as E, EE or EEE, relative to the other cards rather than in days.
4. **Business people rate the value** as $, $$ or $$$: how much it moves the [business goals](/activities/product-goals).
5. **UX people rate the experience value** as ♥, ♥♥ or ♥♥♥: how much it matters to the [personas](/activities/personas).
6. **Note any dependency** ("needs online payment first") with an arrow or a small note on the card.

## What good looks like

Every card carries a colour and three marks, and the people who gave each mark could explain it. Reds are few and each has a follow-up question attached. Nobody is surprised by the ratings, because the debate happened at the wall rather than afterwards.

## Facilitation tips

- Keep the pace brisk, roughly two minutes per card. Park long debates on a separate board and come back to them.
- Make each group rate its own scale, but let anyone challenge a mark with a reason.
- Anchor the scales with one obvious card first. If "reorder last week's basket" is a single E, other cards are rated relative to it.

## Running it remotely

Put the features in rows of a shared table with four rating columns. Ask each discipline to fill in its own column silently for ten minutes, then walk the table together and discuss only the cells someone flags.

## Watch out for

- **Value inflation.** If every card is $$$, ask the business people to keep at most a third of cards at the top.
- **Effort as a promise.** These are relative signals, not estimates; say so before someone writes them into a plan. Use [estimation](/activities/estimation) for numbers.
- **Skipping this before sequencing.** The sequencer depends on these marks, and the toolkit warns against jumping straight to it.
