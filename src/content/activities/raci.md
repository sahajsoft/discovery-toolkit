---
title: Roles and responsibilities (RACI)
group: kick-off
summary: Agree, decision by decision, who does the work, who has the final say, who must be asked and who just needs to be told, so nobody waits for an approval that nobody owns.
sequence: 7
duration: 60
difficulty: easy
people: [sponsor, business, product, tech]
produces: [roles-and-responsibilities]
needs: []
alternatives:
  - activity: stakeholder-map
    when: You need to understand who has influence over the work and how to engage them, rather than assign who does and decides what.
  - activity: kickoff
    when: The team is small and everyone already knows who decides; a line in the working agreements ("the product owner decides scope") is enough.
use_when:
  - More than one person thinks they own the same decision, such as scope or technology.
  - Work is shared across companies, for example a client and a delivery partner.
  - Decisions in past projects stalled because nobody knew who could say yes.
skip_when:
  - One person makes every decision and is in the room every day.
materials:
  - A grid with decisions or deliverables down the side and roles across the top
  - Sticky notes or markers in four colours, one per letter
  - The scope box from the kickoff, as a source of decisions to list
origin: The responsibility assignment matrix is a long-standing project management tool, described in PMI's PMBOK Guide. Variants such as DACI (Driver, Approver, Contributors, Informed) and Bain's RAPID focus on decisions rather than tasks.
also_known_as: [RACI matrix, Responsibility assignment matrix, Decision rights, DACI]
template:
  kind: table
  caption: Write R, A, C or I in each cell. Every row needs exactly one A, and at least one R.
  headers: [Decision or deliverable, Sponsor (Priya Nair), Product lead, Tech lead, Store ops lead (Tom Reyes)]
  rows:
    - [Discovery scope, A, R, C, C]
    - [Budget and spend, A, R, C, I]
    - [Technology choices, I, C, "A, R", I]
    - [MVP sign-off, A, R, C, C]
  source:
    name: Responsibility assignment matrix (RACI)
    author: the Project Management Institute's PMBOK Guide
  downloads:
    - label: Use Atlassian's RACI chart in Confluence
      url: https://www.atlassian.com/software/confluence/templates/raci-chart
      tool: web
    - label: NN/g RACI template (Excel)
      url: https://media.nngroup.com/media/articles/attachments/NN:g_Product_Development_RACI_Template.xlsx
      tool: web
---

A RACI is a simple grid that answers, for each important decision or deliverable, four questions: who is **Responsible** for doing the work, who is **Accountable** for the final call, who must be **Consulted** before it is made, and who only needs to be **Informed** afterwards. It earns its hour because unclear decision rights are one of the quietest ways a discovery stalls. At FreshCart, the head of digital might assume she approves the MVP while the operations director assumes it is his call because stores will run it, and neither finds out until the showcase. Writing the grid makes that collision happen on day one, when it is cheap.

## How to run it

1. **List the decisions and deliverables.** Start with the ones that cause trouble: scope, budget, technology choices, MVP sign-off, go-live, design approval. Six to ten rows is plenty.
2. **List the roles across the top.** Use roles rather than names where you can (sponsor, product lead, tech lead), then write the current person under each.
3. **Find the A first, row by row.** Ask "If two people disagree, whose decision is final?" There must be exactly one Accountable per row. Two A's means nobody is accountable.
4. **Add R, C and I.** Responsible people do the work; Consulted people give input before the decision, which takes time, so keep C's few; Informed people hear the result.
5. **Read each column down.** A role with many A's is a bottleneck. A role with no letters may not need to be in the workshop.
6. **Get the sponsor to confirm the grid** and keep it beside the [shared scope](/outcomes/shared-scope).

## What good looks like

Every row has one A and at least one R, the grid fits on one page, and the people named have agreed to it out loud. When a question like "Can we drop the loyalty feature?" comes up, someone points at the grid and the right person decides within the day. The result is the [roles and responsibilities](/outcomes/roles-and-responsibilities) outcome.

## Facilitation tips

- Focus on decisions, not tasks. A RACI of every task becomes a spreadsheet nobody reads.
- When two people both claim A, do not settle it in the room by vote; take it to the sponsor and record the answer.
- Challenge long C lists. Consulting six people on every technology choice is how weeks disappear.
- Revisit it when someone joins or leaves.

## Running it remotely

Build the grid as a table on a shared whiteboard or document and let people type letters directly. Ask everyone to fill their own column first, in silence, then compare; mismatches show up instantly.

## Watch out for

- **More than one A.** Shared accountability usually means none.
- **Everyone consulted on everything.** It feels inclusive and makes every decision slow.
- **A grid that contradicts reality.** If the sponsor overrules the named A in practice, fix the grid, not the people.
