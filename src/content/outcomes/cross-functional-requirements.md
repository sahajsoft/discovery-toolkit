---
title: Cross-functional requirements (CFRs)
area: how
summary: A list of the qualities the system must have, such as speed, availability, security and accessibility, each with a measurable target.
recommended_activity: cross-functional-requirements
used_by: The tech lead, developers and testers, to design for the right load and risk and to check every release against agreed targets.
also_known_as: [Non-functional requirements, NFRs, Quality attributes, Architecture characteristics]
---

Cross-functional requirements, or CFRs, describe how well the system must work rather than what it does. They cover things like how fast pages load, how many users it must handle at peak, how often it may be down, how data is protected and who must be able to use it. They are called cross-functional because they cut across every feature: a performance target applies to search, checkout and tracking alike. Many people know them as non-functional requirements, but that name makes them sound optional, which they are not. You agree them in the [cross-functional requirements](/activities/cross-functional-requirements) session, and the position of the quality slider in your [trade-off priorities](/outcomes/trade-off-priorities) tells you how demanding they should be.

## Why it matters

Features get discussed for weeks; qualities get assumed. Then the app launches, slows to a crawl during the Saturday morning rush, and the team discovers that nobody ever agreed what "fast enough" meant. CFRs are expensive to retrofit because they shape architecture, hosting and cost, so they need to be on the table before the [to-be architecture](/outcomes/to-be-architecture) is drawn. Written with numbers, they also become tests the team can automate and check on every release.

## What good looks like

- [ ] Every CFR has a measurable target, not an adjective.
- [ ] Targets are tied to a reason: peak trading, regulation, a known user group.
- [ ] Each one states how and when it will be tested.
- [ ] The list covers performance, scalability, availability, security, privacy, accessibility and operability.
- [ ] The sponsor understands which targets drive cost.

## Example

FreshCart's main CFRs:

| Quality | Target | Why | How we check |
|---|---|---|---|
| Performance | Product search returns in under 1 second for 95% of requests | Shoppers abandon slow search | Load test in pipeline |
| Scalability | 5,000 concurrent shoppers; 3× normal load on Christmas week | Peak trading | Quarterly peak test |
| Availability | 99.9% monthly for ordering and slots (about 43 minutes of downtime) | Missed slots lose orders | Uptime monitoring |
| Security | Card data never stored by FreshCart; payment pages meet PCI DSS | Regulation | Annual audit, dependency scans |
| Privacy | Customer data stays in the UK; deletion on request within 30 days | UK GDPR | Data review each release |
| Accessibility | WCAG 2.2 AA on all shopper screens | Older shoppers like Derek | Automated checks plus manual review |

## Common mistakes

- **Adjectives instead of numbers.** "Fast", "secure" and "scalable" cannot be tested.
- **Copying a template without thinking.** 99.999% availability sounds great and costs a fortune. Ask what the business really needs.
- **Writing them and never testing them.** If a CFR is not checked automatically or on a schedule, it erodes quietly.
