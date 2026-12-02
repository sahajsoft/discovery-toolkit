---
layout: ../layouts/Prose.astro
title: "Start here: how discovery works"
section: guide
toc: true
model: true
description: What a discovery is for, how to plan one, and how to choose and order the activities.
lede: Everything you need to plan your first discovery workshop, in about ten minutes of reading. No product background assumed.
---

A **discovery** (often called an **inception**) is a short, intense period at the start of a piece of work where the people who will fund it, use it and build it get into a room and agree what they are doing and why. It usually runs from one day to two weeks, it is made of workshop activities, and it ends with decisions written down on a wall rather than a hundred-page requirements document.

Discovery exists because the most expensive mistakes in software are made before anyone writes code. A team that builds the wrong thing well has still built the wrong thing, and a sponsor who discovers in month four that the team understood "MVP" differently has lost three months. A discovery spends a few days of everyone's time to avoid that, by forcing the important disagreements into the open while they are still cheap to resolve.

The picture above is the whole shape of it. The top tier is what you do: activities, grouped by what they are for and laid out in the order a discovery runs them. The bottom tier is what you leave with: outcomes in six areas, each answering one question the sponsor and the team need settled. The rest of this guide explains how to get from one to the other.

## What you should leave with

A discovery is finished when the team can answer six questions with confidence, and each answer takes the form of an outcome: an artifact, on the wall or in a document, that the delivery team will keep using.

| Question | You can answer it when you have… |
|---|---|
| **Together:** are we aligned, and do we know who decides? | [Shared scope](/outcomes/shared-scope), a [stakeholder map](/outcomes/stakeholder-map), [roles and responsibilities](/outcomes/roles-and-responsibilities) |
| **Why:** why are we doing this, and how will we know it worked? | [Business goals](/outcomes/business-goals), [success metrics](/outcomes/success-metrics), [trade-off priorities](/outcomes/trade-off-priorities) |
| **Who:** who are we building for, and what is their world like? | [Personas](/outcomes/personas), [as-is](/outcomes/as-is-journey) and [to-be](/outcomes/to-be-journey) journeys |
| **What:** what are we building first, and what are we not? | A [product vision](/outcomes/product-vision), [boundaries](/outcomes/product-boundaries), a [story map](/outcomes/user-story-map), an [MVP definition](/outcomes/mvp-definition) |
| **How:** how will we build it, and what must it withstand? | [As-is](/outcomes/as-is-architecture) and [to-be architecture](/outcomes/to-be-architecture), [CFRs](/outcomes/cross-functional-requirements), [architecture decisions](/outcomes/architecture-decisions) |
| **When:** when will it arrive, with whom, at what cost and risk? | [Estimates](/outcomes/estimates), a [release plan](/outcomes/release-plan), a [milestone plan](/outcomes/milestone-plan), a [team and cost model](/outcomes/team-and-cost-model), a [risk register](/outcomes/risk-register) |

Not every discovery needs every artifact. A one-day kickoff for a feature in a well-understood product might produce five of them; a two-week discovery for a new platform might produce twenty. What matters is that you choose deliberately, which is where planning starts. The [outcomes page](/outcomes) describes each one, what a good one looks like, and a worked example.

## How a discovery flows

Almost every good discovery moves through the same five phases, the five columns of the wall at the top of this page, even when it is compressed into a single day:

1. **Align.** Agree why the work matters, what is in and out of scope, who decides, and what success looks like.
2. **Understand.** Learn how users and systems work *today*, before designing anything new.
3. **Shape.** Imagine the future: what people will be able to do and how the system will be built.
4. **Decide.** Narrow down. Rate the ideas, choose what comes first, and face the risks.
5. **Plan and hand over.** Turn decisions into a delivery plan and play it back to the people who fund it.

Inside that flow there is a rhythm of opening up and narrowing down. Brainstorming, journeys and story maps *diverge*: they generate options, and the wall gets fuller. Reviews, sequencing and MVP canvases *converge*: they choose, and the wall gets clearer. A plan with only divergent activities ends with a beautiful wall and no decisions; a plan with only convergent ones chooses between options nobody has explored.

[[diverge-converge]]

## Planning a discovery, step by step

1. **Agree the question with the sponsor.** Before choosing a single activity, ask the person funding the work: *"At the end of this discovery, what decision do you want to be able to make?"* Funding a build, choosing between two architectures, and committing to a launch date are very different discoveries.
2. **Pick the outcomes you need.** Work backwards from that decision. If the sponsor needs to commit to a date, you need estimates and a release plan. If they need to know whether the idea is worth building at all, you need goals, success metrics and the riskiest assumptions, and you might not need architecture yet.
3. **Choose one activity per outcome.** Each outcome page names a recommended activity and its alternatives. Start with the recommended one unless your situation matches an alternative's "use it when". The [plan builder](/planner) does this step for you.
4. **Put them in order.** Use the ordering rules below. Most mistakes in discovery plans are ordering mistakes.
5. **Timebox and fit into days.** Add up the durations, then add 20% for overruns and breaks. Prefer half-day sessions: people stay sharp and keep up with their day jobs, and the decision maker can realistically attend every one.
6. **Invite the right people.** Business, product, UX and tech, plus the person who can make product decisions, *every day*. A discovery without its decision maker produces recommendations, not decisions.
7. **Prepare.** Schedule interviews in the week before, set up the templates on a wall or digital whiteboard, send the agenda, and agree the date of the final showcase with the sponsor before day one.
8. **Run it, recapping daily.** Finish each day with a short [daily recap](/activities/daily-recap). Keep every output visible for the whole discovery; the wall is the team's shared memory.
9. **Play back and hand over.** End with a [showcase](/activities/showcase) to the sponsor and stakeholders, then turn the wall into a [discovery playback pack](/outcomes/discovery-playback) the delivery team will actually use.

## Putting activities in the right order

Activities depend on each other's outputs, so order matters more than the choice of any single activity. These rules hold for almost every discovery:

[[order-rules]]

- **Why before what.** Agree goals and vision before brainstorming features. Otherwise every feature idea is equally valid, and the loudest person wins.
- **Who before what.** Describe the users before designing for them. Feature brainstorming in the Lean Inception literally uses a grid of personas against goals.
- **As-is before to-be.** Map today's journey and today's systems before the future ones, so the future is designed against real pain rather than imagined pain.
- **Wide before narrow.** Generate options (brainstorming, journeys, story maps) before choosing between them (reviews, sequencing, MVP).
- **Qualities before architecture.** Agree the [cross-functional requirements](/activities/cross-functional-requirements) before drawing the [target architecture](/activities/to-be-architecture), because the CFRs are what the architecture must satisfy.
- **Understanding before estimating.** Estimate only once features are understood and the architecture is sketched; estimates made earlier are guesses with numbers attached.
- **MVP before plans.** Decide what the first release contains before planning releases, milestones, team and cost.
- **Risks throughout, stress-test at the end.** Capture risks as they surface in every session, then run a [pre-mortem](/activities/pre-mortem) on the finished plan.

## Choosing between similar activities

Several activities can produce the same outcome. These are the choices people ask about most often; each activity page has an "Or try instead" panel with the rest.

| If you need to… | Start with | Switch to |
|---|---|---|
| Agree what the product is | [Product vision](/activities/product-vision) | [Future press release](/activities/press-release) when people are excited but vague; [product vision board](/activities/product-canvas) when you need vision, users and business goals on one page |
| Understand users | [Personas](/activities/personas) | [Empathy map](/activities/empathy-map) when you have little time and one key user; [user interviews](/activities/user-interviews) when nobody has evidence |
| Find the features | [Feature brainstorming](/activities/feature-brainstorming) | [User story map](/activities/user-story-map) when the product is a flow of steps; [impact mapping](/activities/impact-mapping) when goals are clear but the route to them is not |
| Prioritise | [Sequencer](/activities/sequencer) after a [feature review](/activities/tech-business-ux-review) | [MoSCoW](/activities/moscow) for a quick cut against a deadline; [value vs effort](/activities/value-vs-effort) for a visual first pass; [cost of delay](/activities/cost-of-delay) when timing drives value |
| Understand an existing system | [As-is architecture](/activities/as-is-architecture) | [EventStorming](/activities/event-storming) when the business rules are the hard part; [tech landscape review](/activities/tech-landscape-review) for the health of code and delivery |
| Plan delivery | [Release plan](/activities/release-plan) | [Milestone planning](/activities/milestone-planning) when the business tracks dated checkpoints with non-software work |
| Face risks | [RAID log](/activities/raid-log) | [Pre-mortem](/activities/pre-mortem) to stress-test a finished plan; [assumption mapping](/activities/assumption-mapping) when the biggest risk is that the idea itself is wrong |

## Who should be in the room

Discovery works when the people who know the business, the users and the technology make decisions together. That usually means the **sponsor** or a delegated decision maker, **business** experts who know the domain and its rules, a **product** person, a **UX** designer or researcher, and **tech** people who will build and run it. Aim for six to ten people in the core group; more than twelve and quieter people stop contributing.

You also need a **facilitator**, ideally someone neutral, whose job is to run the activities, keep time and make sure every voice is heard. The facilitator should not be the person with the strongest opinion about the answer.

## Mistakes to avoid

Each of these is common, and each has a simple fix if you plan for it before day one.

[[mistakes]]

- **Skipping the why.** Teams jump to features because features feel productive, but without goals there is no way to say no to anything. Agree goals and the vision first, even in a one-day kickoff.
- **Absent decision makers.** If the sponsor only joins the showcase, expect the showcase to reopen every decision. Book the decision maker for every day before you book the room.
- **Too much in a day.** Four heavy activities in a day produce four tired, shallow outputs. Plan two and do them well; the plan builder warns you when a day is overloaded.
- **Designing in detail too early.** Discovery decides direction, so pixel-perfect screens and database schemas belong in delivery. Sketch just enough for everyone to agree.
- **Treating the MVP as the finished product.** The MVP is the smallest thing that tests whether you are right, not a cut-down version of everything. Ask what it has to prove, then cut whatever does not help prove it.
- **Letting the wall die.** If the outputs are not turned into a playback pack and a backlog within a week, the discovery fades from memory. Book the time for the write-up before the discovery ends.

## After the discovery

Within a week, share the [playback pack](/outcomes/discovery-playback) with everyone who took part, turn the first waves of the [prioritised features](/outcomes/prioritised-features) into a backlog, and set up the [success metrics](/outcomes/success-metrics) so the MVP can be measured from the day it ships. Revisit the [trade-off sliders](/activities/trade-off-sliders) and the [risk register](/outcomes/risk-register) whenever something significant changes; they are working tools, not souvenirs.

Ready to plan?

<p class="closing">
  <a class="btn" href="/planner">Build a plan</a>
  <a class="btn ghost" href="/outcomes">Browse outcomes</a>
  <a class="btn ghost" href="/plans">Open a sample plan</a>
</p>
