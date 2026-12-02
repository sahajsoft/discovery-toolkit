---
title: Team shape and cost model
area: when
summary: The team needed to deliver the plan, role by role, with a cost range and the assumptions that would move it.
recommended_activity: team-shape-and-cost
used_by: The sponsor and finance use it to approve the budget, and the delivery lead uses it to hire, staff and later explain any change in cost.
also_known_as: [Team composition, Resourcing plan, Budget estimate, Cost range]
---

The team and cost model says who you need, for how long, and roughly what that will cost. It lists each role and how many people fill it, states how long the team runs, and multiplies through to a cost range, adding the costs that are not people: licences, cloud hosting, devices, external testing. It is built in the [team shape and cost](/activities/team-shape-and-cost) session from the [estimates](/outcomes/estimates) and [release plan](/outcomes/release-plan). Team Topologies by Matthew Skelton and Manuel Pais is a helpful lens here: most product teams should be a long-lived, cross-functional "stream-aligned" team that owns a slice of the product end to end, rather than a group handing work between specialists.

## Why it matters

The sponsor usually leaves a discovery with one question: what will this cost? A number without a team behind it cannot be challenged or adjusted, and a team without a cost cannot be approved. Laying out the roles shows the trade-offs plainly: drop the quality analyst and the cost falls, but so does confidence in release one. The assumptions list protects everyone later, because when the scope or dates move, it is clear why the cost moves with them.

## What good looks like

- [ ] Every role is named with a count and a reason it is needed.
- [ ] Client-side roles (product owner, subject experts) are listed, even if not costed.
- [ ] The cost is a range, with the rate and duration assumptions shown.
- [ ] Non-people costs are included separately.
- [ ] It ties back to the release plan dates and the [trade-off priorities](/outcomes/trade-off-priorities).

## Example

FreshCart's delivery team, 5 April to 26 November 2027 (about 7.75 months, including four weeks of support after launch):

| Role | People | Why |
|---|---|---|
| Delivery lead | 1 | Plans, unblocks, reports to the steering group |
| Business analyst | 1 | Turns the story map into stories; works with store operations |
| UX designer | 1 | Checkout and substitutions need research and testing |
| Tech lead | 1 | Architecture, integration with store and courier systems |
| Developers (app and backend) | 6 | Three pairs, matching the estimates |
| Quality analyst | 1 | Test strategy, pilot feedback |
| Platform engineer | 0.5 | Environments, pipeline, monitoring |
| **Costed total** | **11.5** | Plus a full-time client product owner and a part-time store operations lead |

```text
11.5 people × 21 days × 7.75 months ≈ 1,870 days
1,870 days × £560–£680 blended day rate ≈ £1.05M–£1.27M
Non-people costs (payment set-up, cloud, handsets, pen test) ≈ £60k–£110k
Total ≈ £1.1M–£1.4M
```

## Common mistakes

- **A single number.** It will be quoted back to you as a promise. Always give a range.
- **Forgetting the client's people.** A missing product owner stalls delivery faster than a missing developer.
- **Staffing for the peak from day one.** Start smaller and grow once the walking skeleton works.
