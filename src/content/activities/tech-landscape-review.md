---
title: Tech landscape review
group: current-state
summary: Run a structured health check of the code, infrastructure, delivery pipeline, security and team you are inheriting, so plans and estimates reflect how hard change really is.
sequence: 38
duration: 120
difficulty: hard
people: [tech, product]
produces: [tech-health-assessment]
needs: []
alternatives:
  - activity: as-is-architecture
    when: You do not yet know which systems exist and how they connect. Draw the landscape before you judge its health.
  - activity: path-to-production
    when: The main concern is how code will reach users in future, and you are designing the new pipeline rather than auditing the current one.
use_when:
  - You are taking over existing code, infrastructure or a team's way of working.
  - Estimates depend on how quickly and safely the current systems can be changed.
  - Releases are slow or painful and nobody can say exactly why.
skip_when:
  - It is a greenfield build with a new team and nothing to inherit.
  - A thorough review was done in the last few months; refresh the scorecard instead.
materials:
  - Read-only access to code repositories, the build pipeline, dashboards and the issue tracker, arranged a week ahead
  - Recent audit, penetration test or incident reports
  - The health scorecard below, on a wall or slide
  - Red, amber and green dot stickers
origin: "The four delivery metrics come from the DORA research programme, described in Accelerate by Nicole Forsgren, Jez Humble and Gene Kim (2018), and the annual State of DevOps reports. The scorecard format follows common consultancy technical due-diligence practice; Martin Fowler's technical debt quadrant helps sort debt that was chosen from debt that was accidental."
also_known_as: [Technology health check, Technical due diligence, Tech assessment]
template:
  kind: table
  caption: "One row per area: code and tests, tech debt, infrastructure, pipeline, observability, security, team skills and the four delivery metrics."
  headers: [Area, "Rating (green, amber, red)", "Trend (better, same, worse)", Evidence, Biggest issue]
  rows:
    - [Delivery pipeline, Red, Same, Two-day manual regression before every release, We can ship at most once a fortnight]
    - [Code quality and tests, Amber, Better, "Build takes 40 minutes; checkout code has few tests", Nobody wants to touch checkout]
    - [Team skills, Red, Worse, Only one person understands the nightly stock export, The export stops if she leaves]
  source:
    name: Squad Health Check model, applied to technology areas
    author: Henrik Kniberg and Kristian Lindwall, Spotify
    url: https://engineering.atspotify.com/2014/09/squad-health-check-model
---

A tech landscape review is a structured health check of the systems and the team you are inheriting. Where the [as-is architecture](/activities/as-is-architecture) shows what exists, this review asks how well it works: can the team change it safely and quickly, will it stay up, is it secure, and do the people who run it have what they need? Skipping it is how projects discover in month three that every release needs two weeks of manual testing. The DORA research summarised in Accelerate gives you a neutral way in, with four delivery measures that reliably predict how well an organisation ships software.

## How to run it

1. **Ask for access a week ahead.** You want read-only access to the code, the build pipeline, dashboards, the issue tracker and any recent security reports, because much of the review is reading before talking.
2. **Invite the right mix.** Bring the tech lead, a couple of developers, someone from operations, a security contact and any vendor involved. Include a recent joiner too, since they still remember what was confusing.
3. **Walk the areas one at a time** using the scorecard below, spending about ten minutes on each. Look at the evidence, ask two or three questions, then agree a rating: green for healthy, amber for workable but costly, red for anything that blocks or endangers the product.
4. **Estimate the four DORA metrics**: how often you deploy, how long a change takes from commit to production, what share of releases cause a failure, and how long it takes to recover from one. Ranges are fine, and "weekly to monthly" is a useful answer.
5. **Pick the top three risks** and write each as a sentence a sponsor can read, such as "Every release needs a two-day manual regression, so we can ship at most once a fortnight."

These questions open each area well:

- **Code and tech debt:** Which part is everyone afraid to touch? How long does a build take, and how much is covered by automated tests?
- **Infrastructure:** Where does it run, who pays for it, and what is reaching end of life?
- **Pipeline:** How does a one-line change reach production, step by step?
- **Observability:** When did it last break, and how did you find out?
- **Security:** When was the last penetration test, what is still open, and where are passwords and keys kept?
- **Team skills:** If one person left tomorrow, what would stop?

## What good looks like

You leave with a one-page scorecard showing a rating, a line of evidence and the biggest issue for each area, plus three plainly worded risks. This becomes the [technology health assessment](/outcomes/tech-health-assessment), which feeds [estimation](/activities/estimation) and the [RAID log](/activities/raid-log).

## Facilitation tips

- Frame it as understanding, not an audit. The people in the room built this under constraints you do not know yet, and defensiveness hides the real problems.
- Ask about the last specific example rather than the general case, just as in a good user interview.

## Running it remotely

Put the scorecard on a shared board and screen-share the pipeline and dashboards live. Watching a real build run is worth ten descriptions of one.

## Watch out for

- **Opinions dressed as findings.** "The code is a mess" needs an example before it goes on the scorecard.
- **Ignoring people.** Knowledge locked in one head is as serious a risk as an unsupported database.
- **Fixing it in the room.** Note the issue, but leave designing the fix for later.
