---
title: Milestone plan
area: when
summary: A short list of dated checkpoints the wider organisation depends on, each with an owner and the things it is waiting on, including the ones that are not software.
recommended_activity: milestone-planning
used_by: The sponsor and steering group use it to track progress and make go/no-go calls, and teams outside delivery (finance, operations, marketing) use it to plan their own work.
also_known_as: [Milestone chart, Key dates, Programme plan]
---

A milestone plan lists the handful of moments that matter to people beyond the delivery team: funding approved, contracts signed, staff trained, a go/no-go decision. Each milestone has a date, an owner and its dependencies. It is built in the [milestone planning](/activities/milestone-planning) session, usually after the [release plan](/outcomes/release-plan), because some milestones are release dates and many are things that must happen before a release can.

The difference from the release plan is the useful part. The release plan says **what users get and when**, and the delivery team flexes its scope freely. The milestone plan says **what the organisation has promised itself and when**, and most of its items are owned by people who never touch the code: procurement, store operations, marketing, the sponsor. A release can quietly change shape; a missed milestone usually means someone else's plan breaks.

## Why it matters

Software projects are rarely late because of software alone. They are late because a contract took eight weeks, devices arrived after launch, or nobody booked the training. Listing them with owners during discovery makes them visible while there is still time to start them, and gives the steering group a short list to track.

## What good looks like

- [ ] Ten or fewer milestones, each with a specific date and a named owner.
- [ ] Each milestone says what depends on it, so a slip shows its knock-on effect.
- [ ] Non-software milestones (contracts, hiring, training, comms) are included.
- [ ] At least one explicit go/no-go decision, with the evidence it will use.
- [ ] Buffer sits before fixed external dates, not after them.

## Example

FreshCart's milestones:

| Date | Milestone | Owner | What depends on it |
|---|---|---|---|
| Fri 19 Mar 2027 | Funding approved for release 1 | Priya Nair (sponsor) | Team starts 5 April |
| Fri 30 Apr 2027 | Payment provider contract signed | Finance | Card payments in staff pilot |
| Fri 28 May 2027 | Courier partner agrees slot-capacity feed | Procurement | Slot booking |
| Fri 9 Jul 2027 | Picking handsets in 2 pilot stores | Tom Reyes (store ops) | Staff pilot |
| Mon 26 Jul 2027 | Staff pilot starts | Product owner | Pilot evidence for go/no-go |
| Fri 8 Oct 2027 | Go/no-go for public launch | Priya Nair | Marketing spend, store training |
| Fri 22 Oct 2027 | Pickers trained in 8 launch stores | Store operations | Release 1 |
| Mon 1 Nov 2027 | Release 1 live, launch campaign starts | Marketing and product owner | Christmas trading |
| Mon 29 Nov 2027 | Change freeze for Christmas peak | Tech lead | Stable trading |

## Common mistakes

- **Copying the release plan.** If every milestone is a software release, the plan is missing the dependencies that usually cause delay.
- **Milestones without owners.** "Contract signed" with no name next to it will not get signed.
- **Too many milestones.** Fifty dates is a project schedule; the steering group will stop reading it.
