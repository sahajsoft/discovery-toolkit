---
title: Technology health assessment
area: how
summary: An honest rating of the existing code, infrastructure, delivery pipeline and team skills, showing what is fit to build on and what needs fixing first.
recommended_activity: tech-landscape-review
used_by: The tech lead and sponsor, to decide what to reuse, what to replace and how much effort to set aside for fixing the foundations.
also_known_as: [Tech landscape review, Technical due diligence, Tech debt assessment]
---

A technology health assessment looks at what exists today and asks, area by area, how well it will support the product you are about to build. It covers the code (how easy is it to change safely?), the infrastructure (how reliable and scalable is it?), the delivery pipeline (how quickly and safely do changes reach users?), and the people (does the team have the skills to run it?). You produce it in the [tech landscape review](/activities/tech-landscape-review), building on the [as-is architecture](/outcomes/as-is-architecture). Many teams use the four DORA metrics, from the DevOps Research and Assessment programme, as a common yardstick for the pipeline: how often you deploy, how long a change takes to reach production, how often changes fail, and how quickly you recover.

## Why it matters

Plans and estimates quietly assume that the foundations work. If a release takes three weeks of manual testing, or only one person can deploy the order system, every feature in the plan inherits that cost. A health assessment makes those hidden costs visible early, so they appear in the [estimates](/outcomes/estimates) and the [risk register](/outcomes/risk-register) rather than as surprises. It also gives the sponsor a fair basis for a hard decision, such as rebuilding a component rather than extending it.

## What good looks like

- [ ] Covers code, infrastructure, delivery pipeline, security and team skills.
- [ ] Each area has a simple rating (for example red, amber, green) and evidence behind it.
- [ ] Pipeline health is measured with real numbers where possible.
- [ ] Findings are linked to their effect on the new product, not just listed.
- [ ] Recommended actions are prioritised.

## Example

FreshCart's assessment summary:

| Area | Rating | Evidence | Effect on the new app |
|---|---|---|---|
| Order system code | Amber | No automated tests on slot allocation; one expert | Slot changes are slow and risky |
| Infrastructure | Red | On-premise, crashed twice last Christmas peak | Cannot handle target volumes |
| Deployment frequency | Red | Monthly release, weekend downtime | Weeks between a fix and users seeing it |
| Lead time for changes | Red | Around 25 days from commit to production | |
| Change failure rate | Amber | About 1 in 5 releases rolled back | |
| Time to restore | Amber | Typically 4–6 hours | |
| Team skills | Green | Strong Java and mobile skills; no cloud experience | Plan training or pairing |

The team recommended moving slot allocation out of the monolith first, since it blocks two of the top three business goals.

## Common mistakes

- **Blaming people.** Frame findings around systems and constraints, or the people who know the most will stop talking.
- **Opinions without evidence.** "The code is terrible" is not a finding. Show test coverage, incident counts, release history.
- **Reviewing everything equally.** Focus on the parts the new product actually depends on.
