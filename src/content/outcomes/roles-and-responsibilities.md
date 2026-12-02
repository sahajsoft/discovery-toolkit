---
title: Roles and responsibilities (RACI)
area: together
summary: A table that names, for each important decision or piece of work, who does it, who owns the final call, who must be asked and who only needs to be told.
recommended_activity: raci
used_by: The sponsor, product owner and delivery lead, to know who decides what during delivery and to stop decisions stalling or being made twice.
also_known_as: [RACI matrix, Responsibility assignment matrix, Decision rights]
---

A RACI is a grid with decisions or pieces of work down one side and people or roles across the top. Each cell holds one letter. **R**esponsible is whoever does the work, **A**ccountable is the single person who owns the outcome and makes the final call, **C**onsulted means their input is needed before the decision, and **I**nformed means they are told afterwards. You build it in the [RACI](/activities/raci) session, usually early in the kick-off, and the [stakeholder map](/outcomes/stakeholder-map) tells you which names belong in the columns.

## Why it matters

Most delivery delays that look like technical problems are really decision problems: nobody is sure who can approve the budget change, so it waits; three people each think they own the tech stack, so it is debated for a month. A RACI settles those questions while everyone is calm and in the same room. It also protects people's time, because separating "consulted" from "informed" means a stakeholder who only needs an update stops getting pulled into every workshop, and one whose input really matters is not left out.

## What good looks like

- [ ] Rows are real decisions or deliverables, not vague areas like "the project".
- [ ] Exactly one A per row; if two people claim it, settle that now.
- [ ] Every row has at least one R, and the A has the authority to decide.
- [ ] Not too many Cs; each one slows the decision down.
- [ ] Everyone named has seen the table and agreed to their letters.

## Example

FreshCart's RACI for the key delivery decisions:

| Decision | Priya (Head of Digital) | Product owner | Tech lead | Store Ops Director | CFO | Security |
|---|---|---|---|---|---|---|
| MVP scope | A | R | C | C | I | I |
| Budget and cost range | A | C | C | I | C | – |
| Tech stack and architecture | I | C | A/R | – | – | C |
| Picking process changes | C | C | I | A/R | – | – |
| Go-live decision | A | R | C | C | I | C |

Writing the table surfaced a real gap: nobody owned the picking process until Tom Reyes, the Store Operations Director, agreed to be accountable for it.

## Common mistakes

- **Several As on one row.** Shared accountability usually means nobody decides. Pick one.
- **Rows that are too broad.** "Technology: tech lead" hides the decisions people actually argue about.
- **Building it without the people named.** A RACI agreed behind someone's back is not agreed.
- **Never revisiting it.** When people change roles, update the table, or it quietly stops being true.
