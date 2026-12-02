---
title: Prioritised features (waves)
area: what
summary: The feature list put in order and grouped into waves, each wave a small buildable step, with a line showing which waves make up the MVP.
recommended_activity: sequencer
used_by: The product owner uses it to order the first backlog, and the delivery lead uses it as the backbone of the release plan.
also_known_as: [Feature sequence, Waves, Ordered backlog, Prioritised backlog]
---

Prioritised features are the [feature list](/outcomes/feature-list) turned into an order. In Lean Inception the order comes in **waves**: small groups of features the team would build together, earliest first. The [sequencer](/activities/sequencer) produces it, using the colours and ratings from the [tech, business and UX review](/activities/tech-business-ux-review): a confidence colour (green, yellow, red), effort from E to EEE, business value from $ to $$$ and user experience value from ♥ to ♥♥♥. Simple rules keep each wave balanced, and a line drawn after the first few waves marks the MVP. When you need a faster or less structured ordering, [MoSCoW](/activities/moscow) or [value vs effort](/activities/value-vs-effort) give a similar result.

## Why it matters

"Everything is a priority" is how discoveries end when nobody forces an order. Waves force it, and the rules keep the order sensible: a wave full of red cards (we do not know what or how) is a gamble, and a wave of pure plumbing gives users nothing to react to. Small waves also become the foundation of the [release plan](/outcomes/release-plan).

## What good looks like

- [ ] Every feature is in exactly one wave, or deliberately left out.
- [ ] Each wave obeys the agreed rules, and any exceptions are noted with a reason.
- [ ] Early waves lean towards green cards and features that let a user complete a journey.
- [ ] The MVP line is drawn, and everyone can say why it sits there.
- [ ] Red cards in early waves have a spike or experiment planned.

## Example

FreshCart's sequencer, with Caroli's example rules: at most three cards and one red card per wave, no more than five E of effort, and at least four $ and four ♥.

| Wave | Features (confidence, effort, value, UX) | Check |
|---|---|---|
| 1 | Browse my store's range (green, E, $$, ♥♥) · Basket (green, E, $, ♥) · Pay by card (yellow, EE, $$, ♥) | 4 E, 5 $, 4 ♥ |
| 2 | Book a one-hour slot (yellow, EE, $$$, ♥♥) · Pick list by aisle (green, E, $, ♥) · Order confirmation (green, E, $, ♥) | 4 E, 5 $, 4 ♥ |
| 3 | Approve or reject substitutions (red, EE, $$, ♥♥♥) · Reorder last basket (green, E, $$, ♥♥) | 3 E, 4 $, 5 ♥ |
| **MVP line** | | |
| 4 | Live courier tracking (yellow, EE, $, ♥♥♥) · Loyalty card link (yellow, EE, $$$, ♥) | 4 E, 4 $, 4 ♥ |
| 5 | Saved weekly list (green, E, $$, ♥♥) · Barcode check when picking (yellow, EE, $$, ♥♥) | 3 E, 4 $, 4 ♥ |

Substitutions sit in wave 3 despite their red card because customers would not come back without them, so a spike was booked for the first fortnight.

## Common mistakes

- **Sequencing without the review.** Ordering features before tech, business and UX have rated them turns the sequencer into a vote.
- **Ignoring the rules when they bite.** Bending a rule is fine; doing it silently hides a risk.
- **Treating waves as releases.** Waves are a build order; how they group into releases for users is a separate decision.
