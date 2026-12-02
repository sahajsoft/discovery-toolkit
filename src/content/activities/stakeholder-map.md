---
title: Stakeholder map
group: kick-off
summary: Place everyone who can affect or is affected by the product on a power and interest grid, so you know who to involve closely, who to keep informed and who could block the work.
sequence: 8
duration: 60
difficulty: medium
people: [sponsor, business, product]
produces: [stakeholder-map]
needs: []
alternatives:
  - activity: stakeholder-interviews
    when: You know who the stakeholders are but not what they want; talk to them first, then map.
  - activity: impact-mapping
    when: You care about whose behaviour the product must change to hit a goal (customers, staff, partners) rather than who influences the project.
use_when:
  - Many departments, partners or regulators have a say in the product.
  - Someone with power over the work is not in the room and you need a plan for them.
  - You need to decide who to invite to the showcase and how often to update whom.
skip_when:
  - The product has one owner, one team and no outside approvals.
materials:
  - A large two-by-two grid with power on one axis and interest on the other
  - Sticky notes, one per person or group
  - Notes from stakeholder interviews, if you have them
origin: Aubrey Mendelow's power-interest grid from strategic management. Onion diagrams (Ian Alexander's work on requirements stakeholders) are a common companion when you also want to show distance from the product.
also_known_as: [Power-interest grid, Stakeholder analysis, Influence map]
template:
  kind: matrix
  caption: One note per named person or group. Add a plus or minus for supporters and sceptics, and draw lines between people who influence each other.
  x_axis:
    label: Interest
    low: Low
    high: High
  y_axis:
    label: Power
    low: Low
    high: High
  quadrants:
    - title: Keep satisfied
      hint: Brief, regular updates; ask before big decisions
    - title: Manage closely
      hint: Key players; involve them in sessions and decisions
    - title: Monitor
      hint: Light touch; watch in case they move
    - title: Keep informed
      hint: Share progress often; they spot problems early
  notes:
    - text: Priya Nair, sponsor
      x: 0.78
      y: 0.9
    - text: CFO, fleet budget
      x: 0.22
      y: 0.82
    - text: Tom Reyes, store ops
      x: 0.72
      y: 0.64
    - text: Store managers
      x: 0.8
      y: 0.3
    - text: Loyalty card team
      x: 0.24
      y: 0.18
  source:
    name: Power/interest grid
    author: Aubrey Mendelow
    url: https://www.nngroup.com/articles/stakeholder-analysis/
  downloads:
    - label: Copy Mendelow's matrix in Miro
      url: https://miro.com/templates/stakeholder-mapping-mendelows-matrix/
      tool: miro
    - label: NN/g stakeholder mapping sheet (Excel)
      url: https://media.nngroup.com/media/editor/2021/03/30/stakeholder-mapping-template.xlsx
      tool: web
---

A stakeholder map is a picture of everyone who cares about or can influence the product, arranged by how much power they have over it and how interested they are in it. It matters because discovery work is often derailed by someone who was never in the room: a finance director who will not sign off the budget, a data protection officer who blocks launch, a union that objects to new store workflows. Drawing the map early turns those surprises into a plan. For FreshCart, you might find the regional store managers sit in "keep informed" while the chief financial officer, who barely attends meetings but approves the delivery fleet budget, sits firmly in "keep satisfied".

## How to run it

1. **Brainstorm everyone with a stake.** Ask "Who pays, who decides, who uses it, who supports it, who could stop it?" Write one person or group per sticky note. Include people outside the company, such as delivery partners or regulators.
2. **Place each note on the grid.** Discuss power first ("Could they stop or redirect this?"), then interest ("How much does the outcome change their day?").
3. **Mark relationships and attitudes.** A small plus or minus shows supporters and sceptics. Draw lines between people who influence each other.
4. **Agree how to engage each quadrant.** For every name in "manage closely" and "keep satisfied", decide who on the team owns that relationship and how often they will talk.
5. **Spot the gaps.** Who in "manage closely" is missing from the workshop? Invite them, or plan a one-to-one update.

## What good looks like

The map names real people, not just departments, and every high-power stakeholder has an owner and an engagement plan. Sceptics are marked honestly. The team uses the map to plan the [showcase](/activities/showcase) invitation list and the weekly updates, and it becomes the [stakeholder map](/outcomes/stakeholder-map) outcome.

## Facilitation tips

- Run it with a small group (sponsor, product lead, facilitator) if it may get political; a map of who is a blocker is not always safe to draw in front of everyone.
- Use what you heard in [stakeholder interviews](/activities/stakeholder-interviews) to challenge positions that feel like guesses.
- Revisit it when someone changes role; maps go stale quickly.

## Running it remotely

Draw the grid on a shared whiteboard and use one sticky per stakeholder. If the map is sensitive, keep the board private to the core team and share a cleaned-up version.

## Watch out for

- **Everyone in the top right.** If every name lands in "manage closely", push on power: who actually decides?
- **Departments instead of people.** "IT" cannot be engaged; a named head of platform can.
- **Drawing it and filing it.** The value is in the engagement plan, not the picture.
