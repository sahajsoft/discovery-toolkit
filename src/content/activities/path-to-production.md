---
title: Path to production
group: tech
summary: Agree how a change will travel from a developer's laptop to real users safely and often, covering the environments, the automated pipeline, the testing, how releases happen and how you will know it is working.
sequence: 56
duration: 90
difficulty: medium
people: [tech, product]
produces: [path-to-production-plan]
needs: []
alternatives:
  - activity: tech-landscape-review
    when: A delivery pipeline already exists and the first job is to measure how well it works, for example with the DORA metrics.
  - activity: release-plan
    when: The technical route to live is settled and the open question is which features go out in which release.
use_when:
  - The product is new and nothing yet exists to build, test or deploy it.
  - Releases today are slow, manual or frightening.
  - Several groups control a gate on the way to live, such as the client's IT, a hosting provider or a security team.
  - Regulation or the client's change process will dictate how releases happen.
skip_when:
  - You are joining a team with a healthy pipeline that you will simply reuse.
materials:
  - A long strip of paper or a whiteboard to draw the path from left to right
  - Sticky notes in two colours, one for steps and one for manual gates or approvals
  - The cross-functional requirements and the to-be architecture
origin: "Jez Humble and David Farley, Continuous Delivery (2010), which introduced the deployment pipeline. The measures of delivery performance come from Forsgren, Humble and Kim, Accelerate (2018), and the DORA research programme."
also_known_as: [Route to live, Deployment pipeline, CI/CD plan, Release and deployment strategy]
template:
  kind: lanes
  caption: Map every stage a change passes through from a developer's commit to real users, then walk it again marking where changes wait and what goes wrong.
  steps:
    - Commit stage
    - Automated acceptance tests
    - Capacity tests
    - Manual testing
    - Release to production
  lanes:
    - title: What happens
      hint: Builds, tests and checks that run here
    - title: Environment
      hint: Where it runs, and how close to production
    - title: CFRs checked
      hint: Which cross-functional requirements are tested here
    - title: Gate and owner
      hint: Automatic, or who must approve to move on
    - title: Waits and pain points
      hint: How long changes sit here, and what goes wrong
  source:
    name: The deployment pipeline, from Continuous Delivery
    author: Jez Humble and David Farley
    url: https://continuousdelivery.com/implementing/patterns/
---

The path to production is the route every change takes from a developer's machine to real users. It covers the **environments** the software passes through, the **CI/CD pipeline** (continuous integration and continuous delivery: automation that builds and tests every change and makes it ready to release), the **testing strategy**, the **release approach**, and the **monitoring** that tells you it is working once it is live. Planning it in discovery matters because it is often the slowest thing to set up. Accounts, environments, firewall rules and security sign-offs can take weeks, and a team that only discovers this in its first sprint spends a month writing code nobody can deploy. Jez Humble and David Farley's insight was that if releasing is routine and automated, you can do it often and safely; this session designs for that from the start.

## How to run it

1. **Draw the path.** On a long strip, write the stages from left to right, starting from the deployment pipeline in Continuous Delivery: commit stage (build and unit tests), automated acceptance tests, capacity tests, manual testing and release to production. Adjust them to what really happens. Ask "what happens to a change at each step, and who does it?"
2. **Mark the gates.** Add a different-coloured note wherever a person must approve, a ticket must be raised, or a change waits. These are where time goes.
3. **Agree the testing strategy.** Decide what is checked by fast automated unit tests, what by slower integration and journey tests, and what by people. Map the [cross-functional requirements](/activities/cross-functional-requirements) to the stage where each is tested, such as performance in pre-production and accessibility on every build.
4. **Choose a release approach.** Will you release every change, or batch them? Will you use feature flags (switches that hide unfinished features), a canary release to a small share of users first, or a quiet "dark launch"? For FreshCart, releasing to one store's customers before the whole chain is an easy win.
5. **Plan the monitoring.** Agree what you will watch (errors, response times, orders per minute), who gets alerted, and how you will roll back a bad release.
6. **List what to set up first** and who owns each item, with lead times for anything another team controls.

## What good looks like

A one-page picture of the path with every manual gate visible and an owner for each. The team knows how a change reaches users on day one of delivery, how long that will take, and how they would undo it. Long lead-time items are already requested.

## Facilitation tips

- Ask the client's operations and security people what a release looks like today. Their answers reveal the real gates.
- Measure the path in time: "how long from a finished change to users seeing it?" The answer focuses minds.
- Aim for a working "hello world" deployed through the whole path in the first week of delivery.

## Running it remotely

Draw the stages as lanes on a shared whiteboard and invite people from each owning team for their part only. Screen-share any existing pipeline so everyone sees the same reality.

## Watch out for

- **Leaving it to "later".** The path is cheapest to build before there is code to ship.
- **A pre-production that does not resemble production**, which lets problems through unseen.
- **No rollback plan.** If undoing a release is hard, people will release less often.
