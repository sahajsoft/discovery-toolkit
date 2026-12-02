---
title: Risk register (RAID log)
area: when
summary: "A living log of the Risks, Assumptions, Issues and Dependencies around delivery, each with an owner, an action and a date to review it."
recommended_activity: raid-log
used_by: The delivery lead keeps it up to date throughout delivery, and the sponsor and steering group review its top items at every checkpoint.
also_known_as: [RAID log, RAID register, Risk log]
---

A risk register lists what could knock delivery off course, so it can be acted on early. Most teams keep it as a RAID log, with four kinds of entry: **Risks** (something that might happen and would hurt), **Assumptions** (something the plan takes as true), **Issues** (a risk that has already happened) and **Dependencies** (something the team needs from someone else). Each entry gets an owner, an action and a review date. The [RAID log](/activities/raid-log) session builds it, and a [pre-mortem](/activities/pre-mortem), where the group imagines the project has failed and explains why, surfaces risks people would not otherwise say aloud.

It sits next to the [riskiest assumptions](/outcomes/riskiest-assumptions), with a different job. That outcome is about learning: a few product bets you test with experiments, usually early. The risk register is about managing: a broader list of delivery and organisational threats that you mitigate, monitor and report on for the whole life of the project.

## Why it matters

Most project surprises were predicted by someone who did not feel it was their place to say so. Writing risks down with owners turns private worry into shared work, and regular review means problems arrive as planned conversations rather than emergencies. Dependencies also connect to the [milestone plan](/outcomes/milestone-plan), since many milestones exist to retire one.

## What good looks like

- [ ] Every entry has a single named owner and a next action, not just a description.
- [ ] Risks are rated for likelihood and impact, so the top few are obvious.
- [ ] Issues are separated from risks; something already happening needs action, not monitoring.
- [ ] It is short enough to review in fifteen minutes, with closed items archived.
- [ ] It is reviewed on a fixed rhythm, at least fortnightly during delivery.

## Example

The top of FreshCart's RAID log at handover:

| Type | Description | L / I | Owner | Action | Review |
|---|---|---|---|---|---|
| Risk | Courier partner cannot add capacity for the Christmas peak | M / H | Procurement | Agree a second courier on standby by September | 30 Jun 2027 |
| Risk | Store teams resist picking after the last pilot added work without staff | H / H | Tom Reyes | Fund picking hours per store; measure picking time in the staff pilot | 26 Jul 2027 |
| Assumption | Store catalogue data is accurate enough to show online | M / H | Tech lead | Sample 500 products in the first fortnight | 16 Apr 2027 |
| Issue | No full-time product owner named yet | — / H | Priya Nair | Appoint before delivery starts | 19 Mar 2027 |
| Dependency | Payment provider contract | M / H | Finance | Sign by 30 April for the staff pilot | 30 Apr 2027 |

## Common mistakes

- **Owners that are teams.** "IT" owns nothing; a person does.
- **Writing it once.** A register reviewed only at the showcase is a historical document.
- **Only technical risks.** People, contracts and suppliers cause more delays than code.
