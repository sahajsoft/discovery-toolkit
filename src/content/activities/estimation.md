---
title: Estimation
group: delivery
summary: Size the features relative to each other, then turn those sizes into an honest range of effort, so the plan carries its uncertainty instead of hiding it behind a single number.
sequence: 72
duration: 120
difficulty: hard
people: [tech, product, ux]
produces: [estimates]
needs: []
alternatives:
  - activity: value-vs-effort
    when: You only need rough effort to decide what comes first, not a forecast that dates, budgets and team size will be built on.
  - activity: tech-business-ux-review
    when: You are running a Lean Inception and want a quick effort and confidence mark on each feature as input to the sequencer, rather than a full sizing exercise.
use_when:
  - The sponsor needs a forecast of time or cost to fund the next phase.
  - You have a prioritised feature list or story map that is detailed enough to size.
  - Delivery will be planned around a date or a budget, and you need to know whether the scope fits.
skip_when:
  - The features are still too vague to compare; shape them first or run a spike.
  - The team and budget are fixed and the only question is what fits, which scope negotiation answers better.
materials:
  - The prioritised feature list or user story map, one card per feature
  - A sizing wall with columns from XS to XL, plus one for features to discuss, split or spike
  - Two or three reference features the team already understands well
  - Planning poker cards or sticky notes for silent voting
origin: Mike Cohn, Agile Estimating and Planning (2005), for relative sizing and planning poker (first described by James Grenning). Steve McConnell, Software Estimation (2006), for estimating in ranges and the cone of uncertainty, which he adapted from Barry Boehm.
also_known_as: [T-shirt sizing, Relative sizing, Planning poker, Affinity estimation]
template:
  columns: 6
  caption: Sizes go across the top before you start. Place each feature silently under a size, and move anything that keeps bouncing to the last column. The day ranges are examples for one pair of developers.
  cells:
    - title: XS
      hint: Under 2 days
    - title: S
      hint: 2 to 5 days
    - title: M
      hint: 1 to 2 weeks
    - title: L
      hint: 2 to 4 weeks
    - title: XL
      hint: Over 4 weeks; split it
    - title: Discuss, split or spike
      hint: Moved twice, too big or not understood
    - title: ""
      hint: Change the delivery-slot wording
    - title: ""
      hint: Reorder last basket
    - title: ""
      hint: "Search products by name (reference)"
    - title: ""
      hint: Book a one-hour slot
    - title: ""
      hint: Live stock from the legacy store system
    - title: ""
      hint: Approve or reject substitutions
  source:
    name: Affinity estimation
    author: Mike Cohn, Mountain Goat Software
    url: https://www.mountaingoatsoftware.com/agile/story-points/affinity-estimation
  downloads:
    - label: Relative estimation with T-shirt sizing
      url: https://miro.com/templates/relative-estimation-tee-shirt-sizing-template/
      tool: miro
---

Nobody can say exactly how long software will take at the start, and pretending otherwise causes more damage than admitting it. Steve McConnell's cone of uncertainty shows why: early in a project, before the details are known, a single-number estimate can easily be out by a factor of two in either direction, and discovery usually ends somewhere around that point. Good estimation in discovery therefore aims for two things. It compares features **relative to each other**, which people are much better at than guessing absolute hours, and it expresses the total as **a range**, so the plan and the budget carry the uncertainty openly.

## How to run it

1. **Choose reference features.** Pick two or three the team understands well and agree their sizes first, for example "search products by name is an M". Every other feature is sized by comparison: "bigger or smaller than search?"
2. **Size silently, then talk.** Each person picks a size for a feature on their own and everyone reveals together. Discuss only where votes differ by more than one size, because the gap usually means people imagine different work.
3. **Split or spike the giants.** Anything XL or unknown either gets split into smaller features or flagged for a short technical spike, a time-boxed investigation, before it is sized.
4. **Calibrate sizes to time.** Agree what each size means in effort for your team, ideally using past work, and write it on the wall.
5. **Add up a low and a high total**, add an allowance for the work nobody lists (testing, environments, meetings, bug fixing), and state the result as a range with the assumptions behind it.

## What good looks like

Every feature in scope has a size, the large unknowns are named, and the [estimates](/outcomes/estimates) read like "FreshCart's first release is 14 to 22 pair-weeks, assuming the stock API exists". The range goes straight into the [release plan](/activities/release-plan) and the [team shape and cost](/activities/team-shape-and-cost) model.

## Facilitation tips

- Only the people who will build it should size it. Sponsors in the room tend to nudge numbers down without meaning to.
- Keep the conversation on what the work involves, not on defending a number. "What were you picturing?" works better than "why so big?"
- Time-box each feature to a few minutes. If it will not settle, it is probably not understood well enough yet.

## Running it remotely

Use a planning poker tool or simple emoji reactions so votes are revealed together. Keep the reference features pinned at the top of the board for constant comparison.

## Watch out for

- **False precision.** "1,312 hours" sounds reassuring and means nothing at this stage.
- **The low end becomes the promise.** Always present both ends, and explain what would push the work towards the high end.
- **Estimates as commitments.** An estimate is a forecast that improves as you learn. Agree when it will be revisited, usually after the first few weeks of delivery.
