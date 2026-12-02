---
title: RAID log
group: risks
summary: Build a single shared register of the risks, assumptions, issues and dependencies that could knock delivery off course, each with an owner and a next step.
sequence: 82
duration: 60
difficulty: easy
people: [sponsor, product, tech, business]
produces: [risk-register]
needs: []
alternatives:
  - activity: pre-mortem
    when: You have no honest list of risks yet and need a quick way to get people to say what really worries them; feed what it finds into the RAID log.
  - activity: assumption-mapping
    when: The risks are mostly about whether the product will work for users and the business, and need experiments to test them rather than owners to manage them.
use_when:
  - Discovery is ending and delivery needs a register to manage from day one.
  - The work depends on other teams, suppliers or decisions outside your control.
  - Sponsors or a governance board expect to see risks reported regularly.
skip_when:
  - The engagement is a short, self-contained piece of work with no outside dependencies.
  - The organisation already has a risk register for this programme; add to that instead of starting a second one.
materials:
  - A wall split into four columns for gathering notes, then a table or shared spreadsheet with the log's headings
  - Sticky notes in four colours, one per column
  - Outputs from the pre-mortem, assumption map and architecture sessions
origin: Long-standing project and programme management practice, common in PRINCE2 and PMI-influenced delivery. There is no single author, and some teams swap Assumptions for Actions or Dependencies for Decisions.
also_known_as: [RAID register, Risk register, RAID analysis, RAID matrix]
template:
  kind: table
  caption: One line per item. Rate risks high, medium or low on likelihood and impact, and give every line an owner and a date to look at it again.
  headers: [Type, Description, Likelihood, Impact, Owner, Action or next step, Review by]
  rows:
    - [Risk, Courier partner cannot add capacity for the Christmas peak, Medium, High, Procurement, Agree a second courier on standby by September, 30 Jun]
    - [Assumption, Store catalogue data is accurate enough to show online, Medium, High, Tech lead, Sample 500 products in the first fortnight, 16 Apr]
    - [Issue, No full-time product owner named yet, "", High, Priya Nair, Appoint one before delivery starts, 19 Mar]
    - [Dependency, Payment provider contract signed, Medium, High, Finance, Sign by 30 April for the staff pilot, 30 Apr]
  downloads:
    - label: RAID log template
      url: https://asana.com/templates/raid-log
      tool: web
    - label: RAID log (Miro)
      url: https://miro.com/templates/raid-log-basic/
      tool: miro
---

A RAID log is the plain, practical list that keeps a project honest once delivery starts. The name is the four columns: **Risks** are things that might happen, **Assumptions** are things you are treating as true without proof, **Issues** are problems already happening, and **Dependencies** are things you need from someone else. Putting all four in one place matters because they turn into each other: an unchecked assumption becomes a risk, a risk that lands becomes an issue, and a late dependency often causes both. Discovery is the best time to start the log, because the team has just spent days surfacing exactly these things.

## How to run it

1. **Harvest what you already have.** Walk the wall and pull in anything that belongs here: the top reasons from the [pre-mortem](/activities/pre-mortem), unproven beliefs from the [assumption map](/activities/assumption-mapping), and integration and data concerns from the architecture sessions.
2. **Add anything still missing, one type at a time**, giving people five silent minutes for each. Dependencies are the most often forgotten, so prompt for other teams, suppliers, approvals and data.
3. **Rate the risks quickly** on likelihood and impact as high, medium or low. Precision is not the point; the point is to separate the few that matter.
4. **Give every item an owner and a next step.** The owner is the person who will chase it, not necessarily the person who will fix it.
5. **Agree how the log will live.** Decide where it is kept, who updates it, and when it is reviewed (weekly in delivery, and at each steering meeting).

## What good looks like

The log is short enough to read in five minutes, each line says something specific about FreshCart rather than projects in general, and every high risk has a named owner and a mitigation already under way. It becomes the team's [risk register](/outcomes/risk-register) and is the first thing a new delivery lead reads.

## Facilitation tips

- If someone struggles to tell a risk from an issue, ask "has it happened yet?"
- Write dependencies as "we need X from Y by Z". It turns a vague worry into something a person can chase.
- Keep the sponsor in the room for the high risks. Many can only be handled by someone with the authority to make a call.

## Running it remotely

Use a shared spreadsheet with the log's headings, or a whiteboard with four lanes to gather notes first. Ask people to add items before the session, so the meeting is spent rating and assigning owners rather than typing.

## Watch out for

- **The everything log.** Two hundred lines means nobody reads it. Merge duplicates and archive the trivial ones.
- **Ownerless items.** "The team" is not an owner.
- **Write once, never read.** A log that is not reviewed weekly is out of date within a month, and a stale log is worse than none because people trust it.
