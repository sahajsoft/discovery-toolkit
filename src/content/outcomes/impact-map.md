---
title: Impact map
area: why
summary: A mind map that connects a business goal to the people who can help achieve it, the change in their behaviour that would help, and the features that could cause that change.
recommended_activity: impact-mapping
used_by: The product owner and delivery team, to check that every feature traces back to a goal and to drop the ones that do not.
also_known_as: [Impact mapping, Goal-actor-impact-deliverable map]
---

An impact map is a tree with four levels, a technique described by Gojko Adzic. At the root is a **goal** (why are we doing this?). Branching from it are **actors**, the people whose behaviour can help or hinder the goal (who?). From each actor come **impacts**, the change in behaviour you want from them (how?). Only at the outermost level do you reach **deliverables**, the features or activities that could cause those impacts (what?). You build it in [impact mapping](/activities/impact-mapping), starting from the [business goals](/outcomes/business-goals), and its outer leaves feed straight into the [feature list](/outcomes/feature-list).

## Why it matters

Teams naturally jump from a goal to a list of features, skipping the question of whose behaviour needs to change and why. That shortcut produces backlogs full of features that are nice to have but move nothing. An impact map makes the reasoning visible, so when someone proposes a feature you can ask which branch it belongs on. If it hangs off no impact, it probably should not be built yet. The map also reveals actors the team had forgotten, such as store staff or delivery drivers, whose behaviour matters as much as the customer's.

## What good looks like

- [ ] One measurable goal at the root per map.
- [ ] Actors include internal people and partners, not only customers.
- [ ] Impacts describe behaviour ("orders again within a week"), not features.
- [ ] Several alternative deliverables per impact, so options stay open.
- [ ] The most promising path is highlighted for the first release.

## Example

A slice of FreshCart's map. Read it left to right: the goal (why), the people who can move it (who), the change in their behaviour (how), and the features that could cause that change (what):

```mermaid
flowchart LR
  accTitle: A slice of FreshCart's impact map
  accDescr: The goal of raising second orders within 30 days from 22 to 40 percent branches to two actors. Busy parents should reorder without rebuilding the basket, through a reorder button and saved weekly lists, and trust substitutions, through approving them in the app and a no-substitutes option. Store pickers should pick fewer wrong items, through barcode checks and product photos.
  goal["<b>Goal</b><br/>Second order within 30 days<br/>rises from 22% to 40%"]:::goal
  parent(["<b>Busy parent</b><br/>first-time online shopper"]):::person
  pickr(["<b>Store picker</b>"]):::person
  i1["Reorders without rebuilding<br/>the basket"]:::impact
  i2["Trusts that substitutions<br/>will be sensible"]:::impact
  i3["Picks fewer wrong items"]:::impact
  f1["<b>Reorder last basket</b> button<br/>first release"]:::goal
  f2["Saved weekly list"]:::feature
  f3["Approve or reject<br/>substitutions in the app"]:::feature
  f4["No substitutes option per item"]:::feature
  f5["Barcode check on the<br/>picking handset"]:::feature
  f6["Photos of products<br/>on the pick list"]:::feature
  goal --> parent
  goal --> pickr
  parent --> i1
  parent --> i2
  pickr --> i3
  i1 --> f1
  i1 --> f2
  i2 --> f3
  i2 --> f4
  i3 --> f5
  i3 --> f6
```

## Common mistakes

- **Starting from features.** If the map is reverse-engineered from a backlog, it only justifies decisions already made.
- **Vague goals.** "Delight customers" gives you nothing to measure branches against. Use a goal from [success metrics](/outcomes/success-metrics).
- **Treating every leaf as committed scope.** Deliverables are options to test, not promises.
