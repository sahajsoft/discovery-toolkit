---
title: Estimates
area: when
summary: Rough, ranged sizes for the features and the release they make up, with the assumptions behind them, good enough to plan and budget but not a promise.
recommended_activity: estimation
used_by: The delivery lead uses them to build the release plan and cost model, and the sponsor uses the totals to decide whether the MVP is affordable.
also_known_as: [Sizing, High-level estimates, Rough order of magnitude (ROM)]
---

Estimates in a discovery answer one question: roughly how much work is this, and how sure are we? They are made in the [estimation](/activities/estimation) session by the people who will do the work, usually by sizing features relative to each other in t-shirt sizes (S, M, L) and then converting those sizes into a range of effort. Mike Cohn's *Agile Estimating and Planning* is the standard reference, and its central lesson applies directly: early estimates are uncertain by nature, so express them as ranges, keep them relative, and revisit them once the team has real speed data.

## Why it matters

The [release plan](/outcomes/release-plan), the [team and cost model](/outcomes/team-and-cost-model) and the MVP's cost all rest on estimates, so a naive estimate undermines every promise made at the showcase. Ranges matter because a single number is read as a commitment: when "12 weeks" turns into 18, trust goes with it, whereas "12 to 18 weeks" sets honest expectations. Writing down the assumptions behind each size tells everyone what would make the estimate move.

## What good looks like

- [ ] The people who will build it did the sizing, with business and UX in the room to answer questions.
- [ ] Every estimate is a range, and the widest ranges are explained.
- [ ] Sizes are relative to a reference feature the whole team understands.
- [ ] Assumptions and exclusions are listed next to the numbers.
- [ ] Non-feature work (environments, the [path to production](/outcomes/path-to-production-plan), testing, hardening) is included.

## Example

FreshCart's release one, sized against "basket" as a medium. Effort is in pair-weeks, one pair of developers for one week:

| Feature | Size | Pair-weeks | Assumption or risk |
|---|---|---|---|
| Browse my store's range | L | 6–9 | Store catalogue data is clean enough to display |
| Basket and checkout | M | 3–5 | Reference feature |
| Card payment | M | 3–5 | Provider chosen by end of April |
| Book a one-hour slot | L | 6–10 | Courier partner exposes slot capacity |
| Pick list on store handset | L | 5–8 | Handsets supplied by store operations |
| Reorder last basket | S | 1–2 | |
| Approve or reject substitutions | L | 6–10 | Red card; spike in first fortnight |
| Accounts and sign-in | M | 3–4 | |
| Environments, pipeline, monitoring | M | 4–6 | |
| **Total** | | **37–59** | |

With three pairs, that is 12 to 20 weeks of build. Adding six weeks for the staff pilot and hardening gives 18 to 26 weeks, which fits inside the 30 weeks between 5 April and 1 November with some margin.

## Common mistakes

- **Precision theatre.** Estimating in hours during discovery implies a certainty nobody has.
- **Estimating for someone else.** Sizes from people who will not do the work rarely survive contact with the team that does.
- **Forgetting the invisible work.** Security reviews, app store approval and data migration take real weeks.
- **Never re-estimating.** Replace guesses with measured pace after the first few weeks of delivery.
