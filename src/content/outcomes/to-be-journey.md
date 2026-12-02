---
title: To-be (future) journey
area: who
summary: A step-by-step map of how a persona will get something done once the new product exists, showing which features support each step.
recommended_activity: to-be-journey
used_by: The product owner, designers and developers, to see how features fit together into a complete experience and to slice releases that make sense to users.
also_known_as: [Future-state journey, User journey, Target experience map]
---

A to-be journey tells the story of the same persona doing the same task, but in the world you plan to build. It keeps the stages of the [as-is journey](/outcomes/as-is-journey) where they still apply, removes the pain points you intend to fix, and adds a row showing which features make each step possible. You build it in the [to-be journey](/activities/to-be-journey) session, and the features it reveals flow into the [feature list](/outcomes/feature-list) and later the [user story map](/outcomes/user-story-map).

## Why it matters

Features brainstormed in isolation often fail to join up. The team builds a great checkout, but nobody thought about how the shopper finds out their order is delayed. Walking a persona through the whole future experience catches those gaps while they are still cheap to fix. It also helps people outside the team understand the plan: a sponsor who skims past a feature list will follow a story about Maria doing her shop in eight minutes.

## What good looks like

- [ ] Same persona and scenario as the matching as-is journey, so you can compare.
- [ ] Each as-is pain point is either solved or consciously left for later.
- [ ] Every step names the features or services that support it.
- [ ] Staff and back-office steps are included where the user depends on them.
- [ ] Steps needed for the first release are marked.

## Example

Maria's weekly shop in the new FreshCart app:

| Stage | Plan | Book slot | Build basket | Pay | Wait | Receive |
|---|---|---|---|---|---|---|
| Does | Opens saved "weekly shop" list | Sees slot availability on the home screen | Taps "reorder last basket", edits five items | One tap with saved card | Gets push updates and approves a substitution | Quick doorstep check |
| Feels | Calm | Reassured | Quick: 8 minutes | Easy | In control | Satisfied |
| Features | Saved lists | Slot preview | Reorder, smart search | Saved payment | Order tracking, substitution approval | Digital receipt |
| Behind the scenes | | Slot capacity from store | | Payment provider | Picker handset flags out-of-stock item | |
| Release | 1 | 1 | 1 | 1 | 2 | 1 |

Marking the release row showed that substitution approval depended on the picker handset, which pushed handset work earlier in the plan.

## Common mistakes

- **A fantasy journey.** If every step is delightful and nothing depends on a back-office system, the map is not yet honest.
- **Losing the link to the as-is map.** Without the comparison, nobody can see what improved.
- **Skipping the release row.** A journey that only works when every feature exists does not help you plan the first release.
