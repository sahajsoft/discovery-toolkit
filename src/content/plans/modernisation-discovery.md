---
title: Modernisation discovery
summary: Two weeks to understand an ageing system, agree a target architecture and plan a safe, staged route to it.
discovery_type: modernisation
length: 10 half days, plus interviews beforehand
order: 50
days:
  - title: Before day one
    focus: Interview the people who run, change and depend on the system
    sessions: [stakeholder-interviews]
  - title: Day 1
    focus: Why modernise, and who decides
    sessions: [kickoff, raci, stakeholder-map]
  - title: Day 2
    focus: What the business needs from the change
    sessions: [product-goals, success-metrics, trade-off-sliders]
  - title: Day 3
    focus: Draw the system as it really is
    sessions: [as-is-architecture]
  - title: Day 4
    focus: How healthy is it?
    sessions: [tech-landscape-review]
  - title: Day 5
    focus: Understand the business domain the system encodes
    sessions: [event-storming]
  - title: Day 6
    focus: What the new system must withstand, and its shape
    sessions: [cross-functional-requirements, to-be-architecture]
  - title: Day 7
    focus: The big technical decisions, and how changes will reach production
    sessions: [tech-options-and-decisions, path-to-production]
  - title: Day 8
    focus: Test what we are assuming, then plan the stages
    sessions: [assumption-mapping, milestone-planning]
  - title: Day 9
    focus: Size it and staff it
    sessions: [estimation, team-shape-and-cost]
  - title: Day 10
    focus: Stress-test the plan, record the risks, and hand it over
    sessions: [pre-mortem, raid-log, showcase]
---

Modernisation discoveries fail in a particular way: everyone agrees the old system is bad, nobody agrees on what "done" looks like, and the plan quietly becomes a rewrite that takes three times as long as promised. This plan is built to prevent that, by grounding the target in measurable business goals and moving towards it in milestones that each deliver value.

## Why it is shaped this way

The first two days establish why the business wants to modernise and who has authority, because modernisation decisions cut across many teams and a [RACI](/activities/raci) avoids weeks of "who signs this off?". Days 3 to 5 are spent understanding the existing system from three angles: its structure, its health, and the business processes it encodes. [Event storming](/activities/event-storming) is the step teams most often skip and most often regret, because the old system's behaviour *is* the requirements.

Only then does the plan look forward: qualities, target architecture, key decisions and the path to production. The last days turn that into milestones, not a big-bang release, and stress-test them with a pre-mortem.

## Adapting it

- **If users feel the system's pain directly**, add an [as-is journey](/activities/as-is-journey) on day 3 or 4.
- **For a cloud migration**, give the path to production a full day and include operations and security people.
- **Bring the code.** A tech landscape review based on what people remember is much weaker than one based on a few hours of reading the repository and the deployment pipeline beforehand.
