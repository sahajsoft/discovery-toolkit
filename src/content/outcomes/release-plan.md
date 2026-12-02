---
title: Release plan
area: when
summary: Which features reach which users in which release, roughly when, and what each release is meant to teach you.
recommended_activity: release-plan
used_by: The product owner and delivery team use it to steer scope release by release, and stakeholders use it to know when users will get what.
also_known_as: [Release roadmap, Delivery roadmap, Increment plan]
---

A release plan answers the question "what will users get, and when?" It groups the ordered features into releases, each one a version of the product that real people use, and gives each a target window, an audience and a purpose. It comes from the [release plan](/activities/release-plan) session, which takes the waves from the [prioritised features](/outcomes/prioritised-features), the slices of the [user story map](/outcomes/user-story-map), and the ranges from the [estimates](/outcomes/estimates), and fits them to the team's capacity.

The release plan is easy to confuse with the [milestone plan](/outcomes/milestone-plan), so it helps to keep them apart. A release is **something users receive**, and the release plan is the team's tool for flexing scope. A milestone is **a dated checkpoint that someone outside the team depends on**, such as a contract signed, staff trained or a go/no-go decision, and many milestones involve no software at all. Releases change shape as you learn; milestones are commitments you protect.

## Why it matters

Without a release plan, the MVP tends to become one big launch with all the risk packed into a single day. Releasing in steps gets real feedback early, gives the team natural points to drop or add scope, and shows stakeholders when value actually arrives.

## What good looks like

- [ ] Each release has a name, an audience, a target window and a learning goal.
- [ ] Early releases go to small, friendly audiences before the public.
- [ ] Every release lets users complete a whole journey, not half of one.
- [ ] Target windows come from estimates and team capacity, with buffer before fixed dates.
- [ ] Scope beyond the next release is deliberately loose.

## Example

FreshCart's release plan, with delivery starting 5 April 2027:

| Release | Target | Who gets it | Scope | What we learn |
|---|---|---|---|---|
| Walking skeleton | End April | The team | Order one product end to end with a test card | The architecture and pipeline work |
| Staff pilot | Late July | 60 staff in 2 stores | Waves 1–2: browse, basket, card payment, slots, pick list | Can stores pick without hurting service? |
| Release 1 (MVP) | 1 November | Customers of 8 stores | Adds reorder last basket and substitutions | Will customers reorder within 30 days? |
| Release 2 | March 2028 | All 42 stores | Live tracking, loyalty link, saved weekly list | Does it scale and pay its way? |

During delivery the substitutions feature slipped, and because time was the most fixed of the [trade-off priorities](/outcomes/trade-off-priorities), it moved to release 2 while release 1 kept its date.

## Common mistakes

- **Dates without scope flexibility.** If both scope and date are fixed, it is a contract, not a plan.
- **Mixing in milestones.** Putting "contract signed" in the release table blurs who owns what; keep it on the milestone plan.
