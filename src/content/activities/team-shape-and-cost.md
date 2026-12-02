---
title: Team shape and cost
group: delivery
summary: Propose who is needed to build and run the product, for how long, and turn that team into a cost range the sponsor can fund.
sequence: 80
duration: 90
difficulty: medium
people: [sponsor, product, tech, business]
produces: [team-and-cost-model]
needs: []
alternatives:
  - activity: scope-negotiation
    when: The budget is already fixed and the real question is how much scope fits inside it, rather than what team and cost the scope implies.
  - activity: estimation
    when: You do not yet know how big the work is. Size it first, because a team shape without a size of work behind it is a guess.
use_when:
  - The sponsor needs a funding request or business case for the next phase.
  - You need to decide whether one team is enough or the work should be split across several.
  - Roles such as design, data or platform engineering might be forgotten unless someone plans for them.
skip_when:
  - The team already exists, is fixed, and is simply continuing onto this work.
materials:
  - The estimates (as a range), the release plan and the milestone plan
  - A table on the wall or in a spreadsheet with one row per role
  - Blended day rates for each role, agreed with whoever owns the budget
origin: Matthew Skelton and Manuel Pais, Team Topologies (2019), for organising around stream-aligned teams and limiting cognitive load. Fred Brooks, The Mythical Man-Month (1975), on why adding people late does not speed things up.
also_known_as: [Team composition, Resourcing plan, Cost model, Budget estimate]
template:
  kind: table
  caption: Cost is people × weeks × 5 days × day rate. Work it out for both ends of the estimate, add a total line, then add the costs that are not people.
  headers: [Role, People, Weeks, Day rate, Cost (low to high), Why we need them]
  rows:
    - [Product owner, 1 (client), 16 to 24, "", Client's own time, Decides what goes in each release]
    - [Delivery lead, "1", 16 to 24, "700", "56,000 to 84,000", "Plans, unblocks and reports to the sponsor"]
    - [Developers, "4", 16 to 24, "700", "224,000 to 336,000", Build the shopping app and the store picking tools]
    - [Platform engineer, "1", First 8, "700", "28,000", "Sets up cloud environments, pipeline and monitoring"]
---

Once you know roughly how much work there is and in what order it should arrive, the next question is who will do it and what that will cost. This activity turns the [estimates](/outcomes/estimates) and [release plan](/outcomes/release-plan) into a proposed team and a cost range. You do not need to be a resourcing expert to do it well. A small, long-lived team that owns one stream of work end to end, what Team Topologies calls a stream-aligned team, is the right default for most products, and from there the rest is careful arithmetic and honest assumptions.

## How to run it

1. **Find the streams of work.** Look at the release plan and architecture. If one team can hold the whole product in its head, plan one team. Split only when there are clearly separate areas, such as a customer app and a store picking system, that would overload a single team.
2. **Shape each team.** Start with a default of five to nine people and ask which skills each release needs: product ownership, design, development, testing, platform work, data. FreshCart's first team might be one product owner, one delivery lead, one designer, four developers and one tester, with a platform engineer for the first eight weeks.
3. **Plan the ramp.** Not everyone starts on day one. Note when each role joins, scales up or leaves.
4. **Do the arithmetic for both ends of the range.** Leaving aside the client's own product owner, FreshCart's seven core people for 16 to 24 weeks at a blended rate of 700 a day comes to roughly 390,000 to 590,000 in whatever currency you budget in, plus about 28,000 for the platform engineer's eight weeks.
5. **Add non-people costs and contingency**, such as cloud hosting, licences, test devices and third-party services, then write down every assumption behind the numbers.

## What good looks like

The [team and cost model](/outcomes/team-and-cost-model) shows each role with a reason, a ramp over time, and a cost given as a low and high figure tied to the estimate range. A sponsor can see what changes if scope or time moves, because the model shows which number drives which.

## Facilitation tips

- Have the person who owns the budget in the room, or the numbers will be redone later without the reasoning.
- Ask "what happens if we leave this role out?" for each one. A missing tester or designer usually turns into slower delivery, not savings.
- Show how the [trade-off sliders](/activities/trade-off-sliders) affect the team. If time is fixed, more scope means more people, with all the risk that brings.

## Running it remotely

Share a simple spreadsheet with one row per role and formulas for cost, so changes recalculate as people talk. Keep the release plan visible alongside it.

## Watch out for

- **Adding people to hit a date.** New people slow a team down before they speed it up, which is Brooks's point exactly.
- **A single cost figure.** If the estimate is a range, so is the cost.
- **Forgetting the client's own people.** Product ownership, subject experts and testers from the business all cost time, even when no invoice is raised.
