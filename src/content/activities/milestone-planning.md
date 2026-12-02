---
title: Milestone planning
group: delivery
summary: Lay out the dated checkpoints the business will track, from software releases to data migration, staff training and go-live readiness, on one shared timeline.
sequence: 78
duration: 90
difficulty: medium
people: [sponsor, business, product, tech]
produces: [milestone-plan]
needs: []
alternatives:
  - activity: release-plan
    when: The question is what users get and in what order. Pick the release plan when the audience is the product team and the focus is features, not business checkpoints.
  - activity: raid-log
    when: The milestones are already agreed and what you need now is to track the dependencies and risks that threaten them.
  - activity: path-to-production
    when: Most of the checkpoints are technical, such as environments, pipelines and deployment mechanics, rather than business readiness.
use_when:
  - Going live needs work beyond software, such as training, migration, marketing or legal sign-off.
  - A steering group or board needs a small set of dates to track progress against.
  - Several teams or suppliers must arrive at the same point at the same time.
skip_when:
  - The product team releases continuously and nothing outside the team depends on dates.
  - The work is small enough that the release plan already tells the business everything it needs.
materials:
  - A long timeline on the wall with months or quarters across the top
  - One horizontal lane per workstream, labelled on the left
  - The release plan and RAID log, for cross-checking
  - Diamond-shaped stickers or notes for milestones
origin: Long-standing project and programme management practice, where milestone charts and readiness gates predate software. The go-live readiness checklist draws on service transition practice such as ITIL.
also_known_as: [Milestone chart, Roadmap timeline, Programme plan, Go-live plan]
template:
  kind: lanes
  caption: Put the fixed dates in first. Each milestone is a date with a yes-or-no test and an owner; "release 1 live in 8 stores" is a milestone, "working on checkout" is not.
  steps: ["Mar–Apr", "May–Jun", "Jul–Aug", "Sep–Oct", "Nov–Dec (peak)"]
  lanes:
    - title: Software releases
      hint: Staff pilot late July; release 1 live 1 November
    - title: Data and integration
      hint: Courier slot-capacity feed agreed by 28 May
    - title: Operations and support
      hint: Picking handsets in 2 pilot stores by 9 July
    - title: People and training
      hint: Pickers trained in 8 launch stores by 22 October
    - title: Governance and funding
      hint: Funding approved 19 March; go or no-go 8 October
  downloads:
    - label: Milestone chart template
      url: https://www.miro.com/templates/milestone-chart/
      tool: miro
    - label: Timeline template
      url: https://mural.co/templates/timeline
      tool: mural
---

A milestone plan shows the handful of dates the business will steer by. Where the [release plan](/activities/release-plan) answers "what will users get, and in which order?", the milestone plan answers "what must be true by when, across everything, for this to succeed?" That second question reaches well beyond software. FreshCart cannot launch just because the app is ready: the product catalogue has to be migrated, pickers in the pilot store need training, customer support needs a rota and a script, and the board has to approve funding for the regional rollout. Each of those is a milestone, each has an owner who is often outside the product team, and missing any one of them delays go-live as surely as a late feature.

## How to run it

1. **Name the workstreams.** Start with software releases, then add whatever else must happen: data and integration, people and training, operations and support, marketing, legal, governance and funding.
2. **Place the fixed dates first.** Contract ends, regulatory deadlines, trading peaks such as Christmas, and board meetings are not negotiable, so they anchor everything else.
3. **Copy the releases across** from the release plan as milestones in the software lane, keeping their target windows.
4. **Add the other milestones lane by lane**, each written as a testable statement with an owner. Ask "what must be finished before this can happen?" and draw arrows for the dependencies between lanes.
5. **Walk the timeline end to end** with the sponsor, looking for collisions such as a store launch during peak trading or training booked before the software exists.

## What good looks like

There are between eight and fifteen milestones, enough to steer by without drowning in detail. Each one has a date or narrow window, a yes-or-no test and an owner, and the dependencies across lanes are drawn. The [milestone plan](/outcomes/milestone-plan) and the [release plan](/outcomes/release-plan) tell the same story from two angles.

## Facilitation tips

- Business stakeholders often know non-software milestones that the tech team has never heard of. Ask them directly what has to happen in stores, in finance and in support.
- Distinguish fixed dates from target dates visually, for example with a solid diamond for fixed and an outline for target.
- Feed every cross-team dependency into the [RAID log](/activities/raid-log) before the session ends.

## Running it remotely

Use a timeline template on a shared whiteboard with locked lanes. Ask each workstream owner to place their own milestones in a short breakout, then review the whole timeline together.

## Watch out for

- **Activities instead of milestones.** "Testing" is a stretch of work, while "pilot store signs off user testing" is a milestone.
- **Software-only plans.** If every milestone is a release, ask what else has to be ready on launch day.
- **Dates set by hope.** Check each software milestone against the [estimates](/outcomes/estimates), and keep the uncertainty visible as a window.
