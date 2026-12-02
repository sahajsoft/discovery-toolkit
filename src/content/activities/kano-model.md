---
title: Kano model
group: prioritise
summary: Sort features by how users will feel about them (taken for granted, more-is-better, or a pleasant surprise) so the MVP covers the basics before it spends effort on delight.
sequence: 62
duration: 75
difficulty: medium
people: [product, ux, business, tech]
produces: [prioritised-features]
needs: []
alternatives:
  - activity: moscow
    when: The question is what a fixed release cannot ship without, judged by the business, rather than how users will react to each feature.
  - activity: tech-business-ux-review
    when: You need effort and business value rated alongside user value, so the features can be sequenced into waves.
  - activity: value-vs-effort
    when: User reactions are fairly clear and the deciding factor is what each feature costs to build.
use_when:
  - The feature list mixes table stakes with nice-to-haves and nobody is separating them.
  - Competitors already offer a lot and you need to know what users will simply expect.
  - The team is tempted to build clever features before the basics work.
skip_when:
  - You have no user research and no access to users, so every placement would be a guess.
materials:
  - Four labelled columns on the wall, plus a small "reverse" corner
  - The Kano sheet, to record each feature's two answers
  - The feature cards, and the personas and research insights for reference
  - Optionally, a short Kano survey for later validation with real users
origin: "Noriaki Kano and colleagues, 'Attractive Quality and Must-be Quality' (1984), from research on customer satisfaction at Tokyo University of Science."
also_known_as: [Kano analysis, Kano categories, Basics-performance-delighters]
template:
  kind: table
  caption: "Answer each question with I like it, I expect it, I'm neutral, I can live with it, or I dislike it; the pair of answers gives the category, as the examples show."
  headers:
    - Feature
    - If FreshCart has it, how do you feel?
    - If it does not, how do you feel?
    - Category
  rows:
    - [Secure card payment, I expect it, I dislike it, Must-be (basic expectation)]
    - [Delivery within two hours, I like it, I dislike it, One-dimensional (performance)]
    - [A recipe card matched to the basket, I like it, I'm neutral, Attractive (delighter)]
    - [Choice of app colour theme, I'm neutral, I'm neutral, Indifferent]
  source:
    name: Attractive Quality and Must-Be Quality (1984)
    author: Noriaki Kano, Nobuhiko Seraku, Fumio Takahashi and Shin-ichi Tsuji
    url: https://www.jstage.jst.go.jp/article/quality/14/2/14_KJ00002952366/_article/-char/en
  downloads:
    - label: Kano model template by Miro
      url: https://miro.com/templates/kano-model/
      tool: miro
---

The Kano model, from Japanese quality researcher Noriaki Kano, starts from a simple observation: features do not all affect people's satisfaction in the same way. Some are **basic expectations**: nobody praises a grocery app because card payment works, but everyone leaves if it does not. Some are **performance** features, where more is simply better, such as faster delivery or more accurate stock. Some are **delighters**, which nobody asks for but people love when they find them. And some are **indifferent**, which users would not notice at all. Sorting features this way protects you from two common mistakes: shipping an MVP that dazzles but misses a basic, and polishing features that nobody cares about.

## How to run it

1. **Explain the four categories** with an everyday example people already know, such as a hotel: clean sheets are basic, a faster wifi connection is performance, and a handwritten welcome note is a delighter.
2. **Choose a persona** and keep it visible. Kano categories depend on who you ask: a busy parent and a retired shopper may disagree.
3. **Place each feature** in a column by asking two questions in turn: "How would this shopper feel if it were there?" and "How would they feel if it were missing?" Write both answers on the Kano sheet. Strong upset when missing means basic; pleasure when present but no upset when missing means delighter.
4. **Use evidence.** Point at [research insights](/outcomes/research-insights), complaints or competitor apps when you place a card, and mark any placement that is a guess.
5. **Read the board for the MVP.** All basics go in, a few performance features follow, and one carefully chosen delighter can make the product memorable.

## What good looks like

Every basic expectation is in the MVP or has a stated reason why not, the delighters are few and deliberate, and the indifferent column has given the team permission to drop something. Guessed placements are marked so you can check them with users later.

## Facilitation tips

- Run it without a survey in the workshop, using the team's knowledge of users. It takes an hour and gets you most of the value.
- Reach for a proper Kano survey only when you have access to dozens of real users and the decision is costly. The survey asks each user a "how would you feel if it had this?" and "if it lacked this?" question per feature and classifies the answers with a standard table.
- Remind people that delighters fade. Same-day delivery delighted shoppers once; now many expect it.

## Running it remotely

Set up four columns on a shared board and give people a few silent minutes to drag cards for one persona. Discuss only the cards that end up between columns or that someone has moved twice.

## Watch out for

- **The team's opinion presented as the user's.** Mark guesses as guesses.
- **Too many delighters in the MVP.** They are costly and rarely what makes or breaks a first release.
- **Forgetting reverse features**, which some users actively dislike, such as push notifications for every deal.
