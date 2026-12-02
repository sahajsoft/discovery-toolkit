---
title: Release plan
group: delivery
summary: Slice the features into a sequence of releases, each one usable from start to finish, so everyone can see what users will get first, what comes next and roughly when.
sequence: 76
duration: 90
difficulty: medium
people: [product, business, ux, tech]
produces: [release-plan]
needs: []
alternatives:
  - activity: milestone-planning
    when: The business needs dated checkpoints across the whole programme (go-live readiness, data migration, staff training, funding gates) rather than a plan of which features reach users in which release.
  - activity: sequencer
    when: You are in a Lean Inception and want to order features into waves by value, effort and dependency first; the waves then become a natural first draft of the releases.
  - activity: user-story-map
    when: There is no map of the user journey yet. Release slices are cut across a story map, so build the map first if you do not have one.
use_when:
  - You have a prioritised feature list or story map and need to show what goes out in which order.
  - Stakeholders expect "everything at launch" and need to see a credible path of smaller releases instead.
  - You want each release tied to something you expect to learn or a goal it should move.
skip_when:
  - The work is a single release with a fixed scope, so a release plan would contain one row.
  - Nothing has been prioritised yet; prioritise first, or the plan will be a wish list.
materials:
  - The user story map or prioritised features from earlier sessions
  - Tape or string to draw horizontal release lines across the wall
  - The estimates and the trade-off sliders, for checking the plan is realistic
origin: Jeff Patton, User Story Mapping (2014), for slicing releases horizontally across the user journey. Mike Cohn, Agile Estimating and Planning (2005), for planning releases from sized features and team velocity.
also_known_as: [Release roadmap, Release slicing, Incremental release plan]
template:
  kind: lanes
  caption: The steps of the shopping journey run across the top, as in a story map. Each row is a release that works end to end, with a date window and what it should teach you.
  steps: [Find products, Build a basket, Pay, Book a slot, Pick and deliver]
  lanes:
    - title: Walking skeleton
      hint: "End April, the team only: one order end to end"
    - title: Staff pilot
      hint: "Late July, 2 stores. Can stores pick without hurting service?"
    - title: Release 1 (MVP)
      hint: "1 November, 8 stores. Will customers reorder within 30 days?"
    - title: Release 2
      hint: "March 2028, all 42 stores. Does it pay its way?"
  source:
    name: The New User Story Backlog is a Map
    author: Jeff Patton
    url: https://www.jpattonassociates.com/the-new-backlog/
  downloads:
    - label: User story map template (add a section per release)
      url: https://miro.com/templates/user-story-map/
      tool: miro
---

A release plan answers the question users and the business ask most: **what will people actually get, and in what order?** It takes the prioritised features and cuts them into slices, where each slice is a release that real people can use from beginning to end. It is a plan about the product. The dated business checkpoints around it, such as training staff, migrating data or a funding decision, belong in the [milestone plan](/activities/milestone-planning). The two are drawn up side by side and should agree, but they answer different questions for different audiences, and mixing them produces a plan that serves neither.

## How to run it

1. **Lay out the journey.** Put the steps of the user's journey across the top of the wall, as in a [user story map](/activities/user-story-map), with the features for each step stacked beneath in priority order.
2. **Draw the first line.** Ask "what is the smallest set that lets a real customer complete the whole journey?" and run a line of tape under it. For FreshCart that might be browse, basket, card payment and a fixed delivery slot in one pilot store. This usually matches the [MVP definition](/outcomes/mvp-definition).
3. **Name each release by its purpose**, not just its number. "R1 pilot: will people reorder?" tells everyone why it exists and what it should prove.
4. **Draw the next lines** for two or three later releases. Detail fades the further ahead you go, and that is fine.
5. **Check it against reality.** Add up the [estimates](/outcomes/estimates) for each slice, compare them with the team's likely pace, and give each release a target window such as "weeks 9 to 12" rather than a single date.

## What good looks like

Each release is usable on its own, has a stated purpose and a rough window, and the first one is small enough to arrive while people still care. A sponsor can read the [release plan](/outcomes/release-plan) and explain to a colleague what customers will see in the spring.

## Facilitation tips

- Watch for horizontal thinking such as "R1 is the back end, R2 is the front end". Nothing in R1 would reach a user, so ask what a customer could do after it.
- When someone insists a feature must be in R1, ask what would go wrong if it arrived in R2. Often the answer is "nothing much".
- Keep the [trade-off sliders](/activities/trade-off-sliders) visible. If time is fixed, scope is what moves between releases.

## Running it remotely

Build the journey columns on a shared board and use thick horizontal lines for releases that people can drag up and down. Moving a line is quicker, and less personal, than arguing about individual cards.

## Watch out for

- **A first release that is everything.** If R1 holds 80 percent of the features, you have a single release with a new name.
- **Dates on everything.** Firm dates beyond the first release suggest a certainty nobody has.
- **No link to learning.** A release that proves nothing is a missed chance to steer the next one.
