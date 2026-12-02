---
title: Architecture decision records
area: how
summary: Short documents, one per significant technical decision, recording the context, the options considered, what was decided and what it will cost.
recommended_activity: tech-options-and-decisions
used_by: Current and future developers, to understand why the system is built the way it is and to revisit a decision when its context changes.
also_known_as: [ADRs, Decision log, Technical decisions]
---

An architecture decision record, or ADR, is a page-long note about one important technical choice: which database, whether to rebuild or extend, which cloud provider. Michael Nygard proposed the format in 2011, and its strength is how little it asks for: a title, the context that forced the decision, the decision itself, its status, and the consequences, good and bad. ADRs come out of [tech options and decisions](/activities/tech-options-and-decisions), where the team compares options against the [cross-functional requirements](/outcomes/cross-functional-requirements) and sometimes runs a short spike (a time-boxed experiment) before committing.

## Why it matters

Six months into delivery, someone new asks "why on earth did we use a separate slot service?" and nobody remembers. Without a record, the team either defends the choice from memory or reopens it from scratch, wasting time either way. ADRs keep the reasoning next to the decision, so a later team can see what was known at the time and whether that context still holds. They also improve the decision itself: writing down the consequences forces people to admit the downsides of their preferred option.

## What good looks like

- [ ] One decision per record, numbered in sequence.
- [ ] Context explains the forces at play, including constraints and CFRs.
- [ ] At least two real options were considered.
- [ ] Consequences include the costs and risks, not just the benefits.
- [ ] Records live with the code, and superseded ones are marked, never deleted.

## Example

```markdown
# ADR 004: Move slot allocation into a new service

Status: Accepted (12 March)

## Context
Slot allocation lives in the order monolith, has no automated tests and is
understood by one engineer. Christmas peak needs 3x normal load, and the
monolith crashed twice last year. Shoppers pick a slot before shopping, so
slots are on the critical path for the first release.

## Options
1. Extend slot logic inside the monolith.
2. Extract a new slot service with its own database.
3. Buy a third-party slot-booking product.

## Decision
Option 2. Extract slots into a Kotlin service on AWS, fed by Order placed and
Order cancelled events.

## Consequences
+ Slots can scale independently for peak and be changed safely.
+ Reduces dependence on one engineer.
- Two systems must agree on capacity during migration; we run both in
  parallel for four weeks.
- Adds roughly six weeks to the first release estimate.
```

## Common mistakes

- **Writing ADRs after the fact to justify a choice.** Record them as decisions are made, while alternatives are still live.
- **Recording trivia.** Library versions do not need an ADR. Save them for choices that are hard to reverse.
- **Hiding them in a slide deck.** Keep them in the repository, where developers will actually find them.
