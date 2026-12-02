---
title: Set the technical direction
question: How will we build it, and what must it withstand?
order: 7
color: teal
icon: server-cog
---

Once you know what the product should do and for whom, someone has to say how it will be built and what it must cope with: the evening rush, a security audit, a release every week. These activities give the technical people in the room a structured way to answer, in terms the rest of the group can follow and challenge. You are not designing every detail. You are making the few decisions that would be expensive to get wrong, writing them down, and making sure nothing technical surprises the plan, the budget or the launch date.

## How to choose

Start with [cross-functional requirements](/activities/cross-functional-requirements), because they set the bar the system must clear (how fast, how available, how secure, how accessible) and everything else is measured against them. With those on the wall, draw the [to-be architecture](/activities/to-be-architecture): a context diagram and a container diagram are enough to give everyone the same picture. The drawing will throw up open questions, and [tech options and decisions](/activities/tech-options-and-decisions) is where you settle the expensive ones and record why, so they are not re-argued later. Finish with [path to production](/activities/path-to-production), which plans how changes will reach users safely; run it early if environments or approvals depend on other teams, since those lead times are often the slowest thing in the whole project.

If you are changing an existing system rather than building a new one, run [as-is architecture](/activities/as-is-architecture) and [tech landscape review](/activities/tech-landscape-review) first, so the to-be picture starts from reality rather than a blank page.

## If you only have an hour

Spend thirty minutes on the must-have cross-functional requirements, with a number against each, and thirty minutes sketching a context diagram that shows every user and every outside system. Write the open decisions on a list with an owner and a date, and leave the rest to the first weeks of delivery.
