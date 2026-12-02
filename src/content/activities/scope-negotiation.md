---
title: Scope negotiation
group: prioritise
summary: Trade scope, time and budget openly with the people who pay, using a fixed budget of play money so that "we want everything" turns into a set of real choices.
sequence: 68
duration: 90
difficulty: hard
people: [sponsor, business, product, tech]
produces: [mvp-definition, trade-off-priorities]
needs: []
alternatives:
  - activity: trade-off-sliders
    when: You need to agree how scope, time and budget rank against each other in general, before anyone argues over specific features.
  - activity: moscow
    when: Stakeholders broadly agree and you only need to label priorities for a fixed release, not settle a conflict over money.
  - activity: mvp-canvas
    when: Priorities are already agreed and you need to write the MVP, its metrics and its cost down in one place.
use_when:
  - The sponsor or several stakeholders want more than the budget or date allows.
  - Different departments compete for the same delivery team.
  - An estimate has come back bigger than expected and you need to decide what gives.
skip_when:
  - No estimates exist yet; without a price on each feature there is nothing to trade.
  - One person decides everything and is happy to do so in the room; a direct conversation is faster.
materials:
  - Feature cards, each with a price based on the team's relative estimates
  - Play money or tokens for each participant, adding up to well under the price of everything
  - The trade-off sliders and business goals on the wall for reference
  - A visible bar showing the time or budget available
origin: "Luke Hohmann's Buy a Feature, from Innovation Games (2006). The negotiating stance follows Roger Fisher and William Ury, Getting to Yes (1981): focus on interests rather than positions, and invent options that work for both sides."
also_known_as: [Buy a Feature, Budget game, Scope trading, Negotiations]
template:
  kind: table
  caption: "Give each player the same budget (here 100 tokens) so the group can afford about half the list; a feature is bought only when fully paid, otherwise bids go back."
  headers:
    - Feature
    - Price
    - Sponsor
    - Store ops
    - Marketing
    - Total bid
    - Bought?
    - Why they paid for it
  rows:
    - [Christmas delivery slots, "120", "60", "40", "20", "120", "Yes", "The peak is when most new shoppers try us"]
    - [Substitutions for out-of-stock items, "80", "0", "50", "30", "80", "Yes", "Fewer refunds and angry calls to stores"]
    - [Live driver tracking, "150", "30", "0", "40", "70", "No, bids returned", "The board compares us with rival apps"]
  source:
    name: Buy a Feature, from Innovation Games (2006)
    author: Luke Hohmann
    url: https://www.informit.com/store/innovation-games-creating-breakthrough-products-through-9780321437297
  downloads:
    - label: Buy a Feature prioritisation template on Miroverse
      url: https://miro.com/templates/buy-a-feature-prioritization-technique/
      tool: miro
---

Sooner or later every discovery reaches the moment when what people want costs more than what they have. Scope negotiation makes that moment open and fair instead of a private argument with the sponsor. The best-known form is Luke Hohmann's **Buy a Feature**: each feature gets a price based on the team's estimates, each stakeholder gets a limited amount of play money, and together they can afford only part of the list. Some features cost more than any one person holds, so people have to pool money and persuade each other, and the conversations they have while doing it tell you more about real priorities than any ranking. The result feeds the [MVP definition](/outcomes/mvp-definition) and updates the [trade-off priorities](/outcomes/trade-off-priorities).

## How to run it

1. **Price the features.** Use the team's relative [estimates](/activities/estimation) and turn them into prices. Make a few big features cost more than any single budget.
2. **Hand out the money.** Give each stakeholder an equal share; the total should buy roughly half to two-thirds of the list.
3. **Let them buy.** Give people twenty to thirty minutes to spend, pool and persuade. A feature only counts once it is fully paid for.
4. **Listen and note.** Write down why people buy what they buy. These are the interests behind their positions.
5. **Debrief openly.** Read out what was bought and what was not, then ask "what would you trade to get one more?"
6. **Record the decisions** as trades in plain words, and confirm the MVP scope and any change to time or budget with the sponsor.

## What good looks like

Stakeholders leave having chosen the scope themselves, with a clear list of what was bought, what was not, and why. Any request for more scope comes with an explicit trade: more time, more money, or something else out.

## Facilitation tips

The sponsor who wants everything is the hardest part, so plan for them. Look for the interest behind the position, as Fisher and Ury advise. Asking "why do you need live tracking at launch?" might reveal "the board will compare us with a competitor", which a simpler status message could satisfy. Offer real options: a smaller first version, a later wave, or more budget. If they still insist, show the cost plainly ("all of it means June, not March") and write their choice down as a decision.

- Price fairly and explain how prices were set, or the game feels rigged.
- Keep the delivery team in the room to answer "what if we did a simpler version?"

## Running it remotely

Use a shared spreadsheet with a column per stakeholder and the remaining budget calculated automatically. Breakout rooms help stakeholders negotiate in pairs before the group returns.

## Watch out for

- **Fake money with no real consequence.** Tie the result to a real decision, or people spend carelessly.
- **The highest-paid person buying for everyone.** Equal budgets are the point.
- **Negotiating against the team.** The estimates are not up for haggling; the scope is.
