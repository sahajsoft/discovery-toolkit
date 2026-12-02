---
title: Discovery playback and handover pack
area: together
summary: The final package of a discovery, presented at the showcase and handed to the team that will build the product, containing every decision, artifact and open question in one place.
recommended_activity: showcase
used_by: The sponsor, to approve the next phase, and the delivery team, to start building without repeating the discovery.
also_known_as: [Inception playback, Showcase deck, Discovery report, Handover pack]
---

The discovery playback is where everything the workshop produced comes together. It has two lives. On the last day it is a presentation at the [showcase](/activities/showcase), where the team walks the sponsor and stakeholders through what they learned and asks for decisions. After that it becomes the handover pack: a living folder, wiki space or board that the delivery team opens on day one and keeps returning to. Each [daily recap](/activities/daily-recap) feeds it, so by the end it is mostly assembly, not writing from scratch.

## Why it matters

Discoveries generate a lot of material on walls and whiteboards, and most of it is lost within a week if nobody gathers it. Without a pack, the delivery team repeats conversations, new joiners have nowhere to learn the "why", and decisions get quietly reopened because nobody can show they were made. The showcase also matters as a moment: it is where the sponsor says yes, no or "change this", in front of the people who will do the work.

## What good looks like

- [ ] Opens with a one-page summary: the problem, the vision, the MVP, the cost range and the decision being asked for.
- [ ] Every outcome listed below is linked, with an owner and a last-updated date.
- [ ] Open questions and riskiest assumptions are shown honestly, not buried.
- [ ] Photos of the original walls sit next to the cleaned-up versions.
- [ ] Lives somewhere the whole team can edit, not as a frozen PDF.

## Example

FreshCart's handover pack, as a wiki space:

```text
00 Summary and decision asked       (sponsor approves MVP, £1.1–1.4M range)
01 Scope, people, decision rights    shared-scope, stakeholder-map, roles-and-responsibilities,
                                     team-expectations
02 Why                               business-goals, success-metrics, trade-off-priorities, impact-map
03 Who                               research-insights, personas, as-is-journey, to-be-journey
04 What                              product-vision, feature-list, user-story-map, mvp-definition
05 How                               architecture (as-is, to-be), CFRs, ADRs, path to production
06 When                              estimates, release-plan, team-and-cost-model, risk-register
07 Open questions and next steps     owners and dates
```

To keep it alive, the product owner reviews it at each release planning session, ADRs and the [risk register](/outcomes/risk-register) are updated as they change, and anything superseded is marked as such rather than deleted, so the history of a decision stays readable.

## Common mistakes

- **A hundred-slide deck.** Nobody reads it. Lead with decisions and link to detail.
- **Hiding the uncomfortable parts.** A pack that shows only confident answers loses trust the first time an assumption breaks.
- **No owner after the workshop.** Name who keeps it current, or it is out of date within a month.
