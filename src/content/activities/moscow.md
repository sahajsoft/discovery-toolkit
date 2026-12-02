---
title: MoSCoW
group: prioritise
summary: Sort features into Must have, Should have, Could have and Won't have this time, so everyone knows what a release cannot ship without and what gets dropped first when time runs short.
sequence: 64
duration: 60
difficulty: easy
people: [sponsor, business, product, tech]
produces: [prioritised-features]
needs: []
alternatives:
  - activity: sequencer
    when: You need the order in which features are built, wave by wave, rather than a single in-or-out line for one release.
  - activity: kano-model
    when: You keep arguing about whether something is a Must, and it would help to ask what users take for granted and what would delight them.
  - activity: scope-negotiation
    when: Stakeholders keep promoting everything to Must, and they need to trade against a real budget instead of choosing labels.
  - activity: value-vs-effort
    when: You have a long list and nobody has judged value or effort yet, so a quick first sort will help before you draw any line.
use_when:
  - A fixed date or budget is set and you need to know what can flex inside it.
  - You are writing a contract or statement of work and need agreed priorities.
  - Stakeholders already know the labels and you need a decision in one sitting.
skip_when:
  - The release scope is still open and you are exploring what the MVP is; the sequencer or MVP canvas suit that better.
materials:
  - Four columns on the wall labelled Must, Should, Could and Won't (this time)
  - The feature cards, ideally already rated in the technical, business and UX review
  - A rough effort figure per feature, so you can check the Musts fit
origin: Devised by Dai Clegg at Oracle in 1994 and adopted by DSDM (now the Agile Business Consortium), whose guidance keeps Must haves to around 60% of the effort.
also_known_as: [MoSCoW prioritisation, "Must, Should, Could, Won't"]
template:
  columns: 4
  caption: "Add up the effort in each column: Musts at no more than about 60%, with roughly 20% in Coulds as contingency if estimates slip."
  cells:
    - title: Must have
      hint: Without it, launching on the date makes no sense
      rows: 3
    - title: Should have
      hint: Important, not vital. Painful to leave out, but a workaround exists
      rows: 3
    - title: Could have
      hint: Wanted, but less missed. The first to drop when time runs short
      rows: 3
    - title: Won't have this time
      hint: Agreed out of this release, written down so it stays out
      rows: 3
    - title: No more than 60% of effort
      hint: Add up the Must estimates
    - title: The rest of the effort
      hint: What's left after Musts and Coulds
    - title: Around 20% of effort
      hint: Your contingency pool
    - title: Not counted
      hint: Not part of this release's effort
  source:
    name: MoSCoW prioritisation (DSDM Agile Project Framework)
    author: Agile Business Consortium
    url: https://www.agilebusiness.org/resource/what-is-moscow-prioritization/
  downloads:
    - label: MoSCoW matrix template by Miro
      url: https://miro.com/templates/moscow-matrix-basic/
      tool: miro
---

MoSCoW sorts a list into four buckets whose names do the explaining: Must have, Should have, Could have and Won't have this time. (The lower-case o's are only there to make it pronounceable.) It works because the labels are blunt enough for anyone to use, and because the fourth bucket makes people say out loud what is being left out, which is the decision most prioritisation quietly avoids. It is best when a release has a fixed date or budget, because then the buckets tell the team exactly what to cut, and in what order, when time runs short.

## How to run it

1. **Define the release you are prioritising**, for example "FreshCart launch in the three pilot stores on 1 March". MoSCoW only means something against a fixed boundary.
2. **Agree the test for a Must.** Ask: "If this were missing on launch day, would we still launch?" If the answer is yes, it is not a Must. For FreshCart, paying by card is a Must; saving favourite lists is not.
3. **Sort the cards quickly**, starting with the obvious ones, and put anything disputed to one side.
4. **Debate the disputed cards** one at a time, using the Must test and any ratings from the [technical, business and UX review](/activities/tech-business-ux-review).
5. **Check the balance.** Add up the effort in the Must column. If it is much more than about 60% of what the team can deliver, move cards down until it fits.
6. **Read out the Won't column** and ask the sponsor to confirm it in front of the team.

## What good looks like

The Must column is short enough to fit comfortably, with room left for Shoulds and Coulds. The Won't column is not empty, and the sponsor has said yes to it. Each Must has passed the "would we still launch?" test, and the team knows that if time runs short, Coulds go first, then Shoulds.

## Facilitation tips

- Write "this time" on the Won't column in large letters. People let go more easily when out means "not yet" rather than "never".
- When someone insists on a Must, ask what the workaround would be without it. If there is one, it is a Should.
- Use [trade-off sliders](/activities/trade-off-sliders) beforehand if date and scope are both claimed as fixed.

## Running it remotely

Set up four lanes on a shared board and let people drag cards silently for five minutes. Then discuss only the cards that moved more than once.

## Watch out for

- **Everything is a Must.** If more than about 60% of the effort is Must, the labels have lost their meaning; try [scope negotiation](/activities/scope-negotiation) instead.
- **No boundary.** Without a fixed date or budget, MoSCoW drifts into a wish list.
- **Won't quietly becoming Could.** Keep the Won't list visible during delivery so it stays out.
