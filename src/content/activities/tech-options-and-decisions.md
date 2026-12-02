---
title: Tech options and decisions
group: tech
summary: Lay out the realistic options for each big technical choice, compare them against what matters most, and record the decision with its reasoning so nobody has to re-argue it later.
sequence: 54
duration: 90
difficulty: medium
people: [tech, product, business]
produces: [architecture-decisions]
needs: []
alternatives:
  - activity: to-be-architecture
    when: You do not yet know which choices need making; draw the overall shape first and the decisions will fall out of it.
  - activity: assumption-mapping
    when: The biggest uncertainty is whether the product idea will work for users or the business, rather than how to build it.
use_when:
  - A choice would be expensive to reverse, such as a cloud provider, a core database, build versus buy, or a payments partner.
  - Stakeholders hold strong preferences and the reasoning behind the choice needs to be visible.
  - The team will change over time and newcomers will ask why it was done this way.
skip_when:
  - The choice is cheap to reverse; let the delivery team make it when they get there.
materials:
  - The cross-functional requirements table and the to-be architecture
  - A decision record template, printed or on a shared page
  - A list of the open decisions, gathered before the session
origin: "Michael Nygard's architecture decision records (ADRs), from his 2011 article 'Documenting Architecture Decisions'. The way options are compared follows the trade-off analysis in Richards and Ford, Fundamentals of Software Architecture (2020)."
also_known_as: [Architecture decision records, ADRs, Decision log, Options analysis]
template:
  kind: board
  columns: 4
  caption: One architecture decision record per decision, no longer than a page; never edit an accepted record, write a new one that supersedes it.
  cells:
    - title: Title
      hint: "A short noun phrase, e.g. ADR 004: Read stock live from the chain's system"
      span: 3
    - title: Status
      hint: Proposed, accepted, deprecated or superseded
    - title: Context
      hint: The forces at play, stated as facts, including the options weighed
      span: 4
    - title: Decision
      hint: Our response, in full sentences starting "We will…"
      span: 4
    - title: Consequences
      hint: What follows, the good, the bad and the neutral
      span: 4
  source:
    name: Documenting Architecture Decisions
    author: Michael Nygard
    url: https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
  downloads:
    - label: Nygard's decision record template (Markdown)
      url: https://github.com/architecture-decision-record/architecture-decision-record/blob/main/locales/en-001/templates/decision-record-template-by-michael-nygard/index.md
      tool: web
    - label: ADR template collection, adr.github.io
      url: https://adr.github.io/adr-templates/
      tool: web
---

Every product rests on a few technical choices that are expensive to undo: where it runs, how it stores data, whether you build a piece or buy it. This session takes the open questions from the [to-be architecture](/activities/to-be-architecture), compares the real options for each one, and writes the result as an architecture decision record, or ADR: a short note saying what was decided, why, and what it will cost. Michael Nygard proposed ADRs because teams kept forgetting why things were the way they were, and then either followed old choices blindly or reversed them without knowing the reasons. A one-page record kept next to the code prevents both.

## How to run it

1. **List the decisions.** Collect the open questions and keep only those that are expensive to reverse. For FreshCart that might be "copy stock data into our own database, or read it live from the chain's system?" and "build our own delivery-slot booking, or buy a product?"
2. **Frame each one as a question** with its context: the constraints, the relevant [cross-functional requirements](/activities/cross-functional-requirements), and the deadline for deciding.
3. **Lay out two to four options.** Always include "do the simplest thing" and, where it applies, "use what the client already has".
4. **Compare them against what matters.** Score each option against the three or four criteria that count here, such as cost, time to deliver, fit with the team's skills, and the must-have CFRs. A small table is enough.
5. **Decide, or plan a spike.** If the group can decide, write the record. If it cannot without evidence, agree a spike: a short, timeboxed experiment with one question to answer and a date to report back.
6. **Write the record** using the template, and agree where records will live, ideally alongside the code.

## What good looks like

A handful of records, each short enough to read in two minutes, with a clear status and named decision makers. The context shows that real alternatives were weighed, and the consequences section is honest about the downsides. Undecided questions have a spike with an owner and a date.

## Facilitation tips

- Separate the options from the opinions. Fill in pros and cons for every option before anyone says which they prefer.
- Ask "what would have to be true for the other option to win?" It surfaces hidden assumptions quickly.
- Invite the person who will run the system in production; they see costs others miss.

## Running it remotely

Share one document per decision with the template already in it. Give people ten silent minutes to add options and pros and cons, then discuss and decide together on a call.

## Watch out for

- **Deciding everything now.** Many choices are better made later, when you know more.
- **Records written after the fact** to justify a choice nobody discussed.
- **Hidden favourites.** If the options were written by the person who already chose, the comparison is theatre.
