---
title: Riskiest assumptions and experiments
area: when
summary: The beliefs the plan depends on that nobody has yet proved, ranked by how much they matter and how little evidence exists, each with a cheap experiment to test it.
recommended_activity: assumption-mapping
used_by: The product owner and UX designer use it to plan research and experiments in the first weeks of delivery, and the sponsor uses the results to confirm or change the MVP.
also_known_as: [Assumption map, Leap-of-faith assumptions, Experiment backlog, Test cards]
---

Every plan rests on beliefs nobody has checked. This outcome picks out the few that would sink the product if wrong, and pairs each with a small experiment. It comes from [assumption mapping](/activities/assumption-mapping), the technique David Bland and Alex Osterwalder describe in *Testing Business Ideas*: write assumptions as statements, sort them into desirability (do people want it?), viability (does it pay?) and feasibility (can we build and run it?), then place each on a grid of importance against evidence. The top-right corner, important and with little evidence, is where you test first.

It differs from the [risk register](/outcomes/risk-register) in what you do about each item. An assumption is something you **believe is true and can find out about**, so you reduce it by learning, ideally early. A risk is something that **might happen**, so you reduce it by mitigating and monitoring over time. An assumption you cannot test cheaply moves to the risk register.

## Why it matters

Discoveries are good at producing confident plans, and confidence is not evidence. If customers will not trust a store picker with their fruit, no engineering saves the product, and finding out after release one would waste most of the budget.

## What good looks like

- [ ] Assumptions are written as testable statements, not topics.
- [ ] All three types are covered, not just the technical ones.
- [ ] The top three to five have an experiment, an owner and a date.
- [ ] Each experiment states in advance what result would prove you wrong.
- [ ] Results feed back into the [MVP definition](/outcomes/mvp-definition) and release plan.

## Example

FreshCart's top assumptions:

| Assumption | Type | Evidence today | Experiment |
|---|---|---|---|
| Busy parents will trust store pickers to choose fresh produce | Desirability | Weak: two interview comments | Concierge test: staff pick and deliver 40 orders by hand for loyalty members |
| Stores can pick an online order in under 18 minutes without hurting in-store service | Feasibility | None: picking time is not tracked | Time 100 picks in two stores during the staff pilot |
| Customers will accept a £40 minimum basket | Viability | Competitors do it | Show the minimum at checkout to 50% of current-site users for two weeks |

A test card for the first one:

```text
We believe that   busy parents will trust our pickers with fresh produce
To verify that    we will hand-pick and deliver 40 orders for loyalty members
And measure       complaints about freshness and reorders within 30 days
We are right if   fewer than 1 in 10 complain and over 25% reorder
```

## Common mistakes

- **Only testing what is easy.** Technical spikes feel productive; the scary assumptions are usually about customers.
- **Experiments with no pass mark.** Without a threshold set in advance, every result looks like a success.
- **Running it once.** Revisit the map at each release.
