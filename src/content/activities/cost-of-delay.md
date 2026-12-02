---
title: Cost of delay
group: prioritise
summary: Ask what it costs, each week, not to have a feature yet, then divide by how long it takes to build, so the work that loses the most by waiting goes first.
sequence: 65
duration: 90
difficulty: hard
people: [business, product, sponsor, tech]
produces: [prioritised-features]
needs: []
alternatives:
  - activity: value-vs-effort
    when: Timing does not change much and a quick picture of value against effort is enough.
  - activity: sequencer
    when: You want balanced waves that each deliver user and business value, and you lack the numbers or appetite to put a price on waiting.
  - activity: moscow
    when: There is a single fixed release and the question is what goes in, not which order makes the most money.
use_when:
  - Several features compete for the same team and each has a different deadline or seasonal window.
  - Stakeholders argue about priority using words like "urgent" and "important" that nobody can compare.
  - The business can put a rough money value on outcomes such as orders, churn or fines.
skip_when:
  - Nobody can estimate value even roughly, and the session would turn into invented numbers.
  - Everything belongs to one release that ships at once; order then matters little.
materials:
  - The feature cards with rough durations from the tech people
  - A simple table on the wall or a spreadsheet for the sums
  - Four urgency profile sketches (expedite, fixed date, standard, intangible) to sort cards against
origin: "Don Reinertsen, The Principles of Product Development Flow (2009), which made cost of delay central to prioritising. CD3 (cost of delay divided by duration) was popularised by Joshua Arnold and Özlem Yüce at Black Swan Farming, and Weighted Shortest Job First (WSJF) is the relative-scoring form used in the Scaled Agile Framework (SAFe)."
also_known_as: [CD3, Weighted Shortest Job First (WSJF), Urgency profiling]
template:
  kind: table
  caption: "Rough numbers are fine; divide cost of delay by duration and build the highest CD3 first, letting fixed-date work jump ahead to land before its date."
  headers:
    - Feature
    - Urgency profile
    - Cost of delay per week
    - Duration (weeks)
    - CD3 (cost of delay ÷ duration)
    - Order
  rows:
    - [Christmas pre-orders, Fixed date, "£20,000 (only until 24 December)", "5", "4,000", "1"]
    - [Substitutions for out-of-stock items, Standard, "£6,000 (refunds and lost orders)", "3", "2,000", "2"]
    - [Live driver tracking, Intangible, "£1,000 (fewer \"where's my order?\" calls)", "6", "167", "3"]
  source:
    name: "CD3: Cost of Delay Divided by Duration"
    author: Black Swan Farming (Joshua Arnold and Özlem Yüce)
    url: https://blackswanfarming.com/cost-of-delay-divided-by-duration/
---

Most prioritisation asks "how valuable is this?" Cost of delay asks a sharper question: "how much do we lose for every week we do not have it?" The answer brings time into the conversation, which is where many priority arguments are really hiding. A feature worth a lot but only useful before Christmas needs to come before a feature worth more that will be just as valuable next spring. Don Reinertsen argued that if you only measure one thing in product development, it should be cost of delay, because it turns "urgent" and "important" into numbers people can compare. Dividing it by how long a feature takes to build gives a single score, called CD3, that favours work which is both valuable and quick.

## How to run it

1. **Explain the idea with one example.** "If substitutions save us £6,000 a week in refunds, every week we delay them costs £6,000."
2. **Sort features by urgency profile.** *Expedite* means the loss is large and immediate, such as a security flaw. *Fixed date* means the value disappears or a penalty starts after a date. *Standard* means the loss grows steadily the longer you wait. *Intangible* means little is lost now, but it may matter later.
3. **Estimate the weekly cost of delay** for each feature in rough money terms, using ranges where people are unsure. Ask the business people what changes: more orders, fewer refunds, avoided fines, fewer support calls.
4. **Get rough durations** from the tech people, in weeks.
5. **Divide and sort.** Cost of delay divided by duration gives the CD3 score; the highest goes first. Fixed-date items may need to jump the queue to land before their date.
6. **Sanity-check the order** with the group and note any feature whose position surprises people.

If money estimates feel impossible, use **WSJF** instead: score user and business value, time criticality, and risk reduction or opportunity enablement on a relative scale (1, 2, 3, 5, 8…), add them, and divide by a relative job size.

## What good looks like

Every feature has an urgency profile and a rough weekly cost, the assumptions behind the biggest numbers are written down, and the final order makes sense to the sponsor even where it surprises them. Fixed-date work is visibly scheduled before its date.

## Facilitation tips

- Insist on rough numbers and ranges. A precise but invented figure is worse than an honest "somewhere between £2,000 and £8,000".
- Start with the urgency profiles; they are intuitive and often settle the order on their own.
- Bring someone from finance for the key estimates.

## Running it remotely

Use a shared spreadsheet with the columns already set up and the score calculated automatically, alongside a board for sorting urgency profiles.

## Watch out for

- **False precision.** The value lies in the comparison, not the figures.
- **Ignoring intangible work** such as upgrades and tech debt, which looks free to delay until it suddenly is not.
- **Gaming.** If teams know the formula, durations shrink and values grow; ask for the reasoning behind each number.
