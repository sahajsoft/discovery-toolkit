---
title: Success metrics
area: why
summary: The handful of numbers, each with a baseline and a target, that will tell the team whether the product is achieving its business goals.
recommended_activity: success-metrics
used_by: The product owner and sponsor, to judge whether releases are working and to decide what to build or stop building next.
also_known_as: [KPIs, OKRs, North star metric, Measures of success]
---

Success metrics turn each [business goal](/outcomes/business-goals) into something you can count. For every metric you write where the number is today (the baseline), where you want it to be (the target), by when, and how you will measure it. They come from the [success metrics](/activities/success-metrics) session and are often shaped as OKRs, the Objectives and Key Results format John Doerr popularised: a qualitative objective paired with two to four measurable key results. Many teams also pick a single **north star metric**, the one number that best captures the value customers get, to keep everyone pointed the same way.

## Why it matters

Without metrics, a team can ship for a year and still not know whether it helped. Success gets declared on output ("we launched!") rather than outcome, and features that do nothing stay in the product forever. Metrics also change the conversation during delivery: when a release does not move a number, the team learns something and can adjust, rather than defending the plan.

## What good looks like

- [ ] Every business goal has at least one metric.
- [ ] Each metric has a baseline, a target and a date.
- [ ] A mix of **leading** indicators (early signals you can see within weeks) and **lagging** ones (the result that matters, which takes months).
- [ ] You know where the data will come from, and someone has checked it exists.
- [ ] No more than six or seven metrics in total.

## Example

FreshCart, with "weekly repeat orders" as the north star:

| Goal | Metric | Type | Baseline | Target (12 months) |
|---|---|---|---|---|
| Grow online revenue | Online share of total sales | Lagging | 4% | 7% |
| Keep customers coming back | Second order within 30 days | Leading | 22% | 40% |
| Keep customers coming back | Weekly repeat orders (north star) | Lagging | 3,100 | 9,000 |
| Profitable fulfilment | Average basket value | Leading | £38 | £52 |
| Reduce store load | Picking minutes per order | Leading | 24 min | 15 min |
| Smooth checkout | Checkout completion rate | Leading | 61% | 80% |

The team discovered that "picking minutes per order" was not tracked anywhere, so measuring it became a first-release task.

## Common mistakes

- **Vanity metrics.** App downloads feel good but say little about value. Prefer measures of repeated, paid behaviour.
- **No baseline.** A target of "40%" means nothing if you do not know whether today is 10% or 38%.
- **Only lagging metrics.** If every number takes a year to move, you cannot learn from individual releases.
- **Metrics without owners.** Someone needs to look at each number regularly, or it is never checked.
