---
title: Cross-functional requirements
group: tech
summary: Agree, in measurable terms, the qualities the product must have beyond its features (how fast, how secure, how available, how accessible) so they shape the design instead of surprising you at go-live.
sequence: 50
duration: 90
difficulty: medium
people: [tech, product, business, ux]
produces: [cross-functional-requirements]
needs: []
alternatives:
  - activity: trade-off-sliders
    when: You only need a rough sense of how much quality matters against time and budget, not specific targets yet.
  - activity: tech-landscape-review
    when: You are changing an existing system and first need to know how well today's system meets these qualities before setting new targets.
use_when:
  - The product handles money, personal data or health information.
  - Users will rely on it at busy moments, such as a Friday evening order rush or a seasonal sale.
  - Nobody has yet said how fast, how available or how secure "good enough" is.
  - You need to size infrastructure, testing or the team, and the answer depends on load and uptime.
skip_when:
  - It is a throwaway prototype or a spike that real users will never touch.
materials:
  - A deck of category cards (security, performance, availability and so on) to prompt the group
  - A table on the wall with columns for quality attribute, source, stimulus, environment, artifact, response, response measure and priority
  - Any numbers you already have, such as today's traffic, peak days, contractual service levels and regulatory rules
origin: "Thoughtworks' practice of calling non-functional requirements 'cross-functional' because they cut across every feature. The categories draw on the ISO/IEC 25010 software quality model and on the architecture characteristics in Mark Richards and Neal Ford, Fundamentals of Software Architecture (2020)."
also_known_as: [Non-functional requirements (NFRs), Quality attributes, Architecture characteristics, The "-ilities"]
template:
  kind: table
  caption: Write each requirement as a scenario, who or what sets it off, in what conditions, on which part of the system, and a response someone can measure; if you cannot fill in the measure, it is not a requirement yet.
  headers: [Quality attribute, Source, Stimulus, Environment, Artifact, Response, Response measure, Priority]
  rows:
    - [Performance, "2,000 shoppers", Search for an item, Friday evening peak, Product search, Results appear, Within 1 second for 95% of searches, Must]
    - [Availability, Cloud host, One server fails, "Evening peak, 5pm to 9pm", Ordering service, Orders keep flowing, 99.9% uptime in peak hours each month, Must]
    - [Security, An attacker, Tries stolen passwords, Normal running, Shopper sign-in, Blocks and alerts, Account locked after 5 failed tries, Must]
    - [Accessibility, A screen reader user, Checks out, Normal running, Shopper app, Every step can be completed, No WCAG 2.2 AA failures at launch, Should]
  source:
    name: Quality attribute scenarios (SEI), as explained by the arc42 quality model
    author: Len Bass, Paul Clements and Rick Kazman
    url: https://quality.arc42.org/articles/specify-quality-requirements
  downloads:
    - label: Quality attribute (QATT) card, by IASA
      url: https://miro.com/templates/qatt-card-template/
      tool: miro
    - label: QATT card with PowerPoint download, IASA BTABoK
      url: https://iasa-global.github.io/btabok/qatt_card.html
      tool: web
---

A cross-functional requirement, or CFR, is a quality the whole product must have rather than a thing a user can do: how fast it responds, how often it is available, how well it protects data, whether people with disabilities can use it, what laws it must follow. Older books call them non-functional requirements, but that name makes them sound optional, and they are anything but. Leave them unspoken and the team makes its own guesses, which surface at go-live as a site that falls over on the first busy Friday. This session names them early and, crucially, turns each one into a number someone can test.

## How to run it

1. **Explain what a CFR is** with one example from the product. For FreshCart: "Shoppers can add items to the basket" is a feature; "the basket still works when 2,000 people are shopping at once" is a CFR.
2. **Walk the categories one by one.** Use cards for security, privacy, performance, availability, scalability, accessibility, compliance (laws and industry rules), observability (being able to see what the system is doing), usability, maintainability and cost to run. For each, ask "does this matter here, and what would going wrong look like?"
3. **Write each requirement in plain words** on a sticky note, then turn it into a scenario in the table: who or what sets it off (source and stimulus), in what conditions (environment), on which part of the system (artifact) and what should happen (response).
4. **Make it measurable.** Push every vague word ("fast", "secure", "always up") towards a metric and a target, which together form the response measure. Ask "how would we know on launch day that we had met this?" If nobody can say, the requirement needs more work.
5. **Prioritise.** Mark each row must, should or could. Musts drive the architecture; coulds can wait.
6. **Name an owner and a check** for each must: who will verify it, and whether that check can run automatically in the pipeline.

## What good looks like

A one-page table of perhaps ten to twenty rows, each with a target a tester could verify. The musts are few enough to be believed. The [to-be architecture](/activities/to-be-architecture) and [path to production](/activities/path-to-production) both refer back to it, and the CFRs become part of the definition of done rather than a document nobody opens.

## Facilitation tips

- Bring real numbers. Today's peak traffic, the number of stores and the busiest day of the year turn guesses into targets.
- When someone says "it must never go down", ask what an hour of downtime would cost. The answer usually lands on a sensible target such as 99.9%.
- Invite security, legal or operations people for the categories they own, even for twenty minutes.

## Running it remotely

Put the category cards down one side of a shared board and the empty table beside it. Give people five silent minutes per category cluster to add sticky notes, then fill the table together.

## Watch out for

- **Gold-plating.** Every target has a cost; 99.999% availability is a very different system from 99.9%.
- **Unmeasurable entries.** "The system should be secure" is a wish, not a requirement.
- **Forgetting the boring ones.** Logging, monitoring, backups and data retention rarely come up unprompted.
