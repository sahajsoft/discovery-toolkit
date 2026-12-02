---
title: Trade-off priorities
area: why
summary: An agreed ranking of the forces acting on the project, such as scope, time, budget and quality, so the team knows in advance which one gives way under pressure.
recommended_activity: trade-off-sliders
used_by: The delivery lead and product owner, to make hard calls during delivery quickly and consistently with what the sponsor agreed.
also_known_as: [Trade-off sliders, Success sliders, Project constraints]
---

Trade-off priorities are the photographed, annotated result of [trade-off sliders](/activities/trade-off-sliders): a ranked list of the forces that pull on the project, each with a short sentence explaining what its position means in practice. Because no two forces may share the same rank, the list records which things the sponsor will protect and which they are willing to give up. [Scope negotiation](/activities/scope-negotiation) can also refine it later, when stakeholders trade features for time or money.

## Why it matters

Every project eventually hits a moment where something has to give: an integration takes longer, a key person leaves, a regulator adds a requirement. Teams without agreed priorities make that call under pressure, often by quietly cutting quality, because it is the force nobody sees until later. With priorities written down, the decision is already mostly made, and it was made calmly by the people with authority to make it. The list also shapes the [cross-functional requirements](/outcomes/cross-functional-requirements), since a "fixed" quality slider means very different performance and security targets from a "flexible" one.

## What good looks like

- [ ] Four to seven forces, each in its own distinct position.
- [ ] A one-line, concrete meaning under each ("Time is fixed: the Christmas trading peak starts 1 December").
- [ ] The sponsor agreed to the order in front of the team.
- [ ] Vague forces like "quality" are split or defined.
- [ ] A date for revisiting it, such as each release planning session.

## Example

FreshCart's sliders, from most fixed to most flexible:

| Rank | Force | What it means for us |
|---|---|---|
| 1 | Time | First release must be live before the Christmas trading peak on 1 December. |
| 2 | Security and privacy | Payment and customer data must meet PCI DSS and UK GDPR; no shortcuts. |
| 3 | Ease of use | Checkout must work for shoppers who are not confident with apps. |
| 4 | Budget | Within the £1.1–1.4M range; going over needs sponsor approval. |
| 5 | Scope | Features can move to later releases freely to protect the date. |

When the substitution feature ran late in week six, the team pointed at this table and moved it to release two the same day.

## Common mistakes

- **Everything "fixed".** If the sponsor will not rank, the list has no value. Hold the rule.
- **Never looking at it again.** Bring it out whenever a hard choice comes up; that is its whole purpose.
- **Recording positions without reasons.** "Budget: 4" is forgettable. The sentence underneath is what people remember.
