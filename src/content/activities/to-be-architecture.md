---
title: To-be architecture
group: tech
summary: Sketch the system you intend to build at two zoom levels, first how it sits among its users and neighbouring systems and then which major pieces it is made of, so everyone shares one picture of the solution.
sequence: 52
duration: 150
difficulty: hard
people: [tech, product]
produces: [to-be-architecture]
needs: []
alternatives:
  - activity: as-is-architecture
    when: You are mostly changing an existing system and nobody has a clear picture of what is there today; draw that first.
  - activity: event-storming
    when: The business domain is complicated and you need to find the natural boundaries between parts of the system before drawing any boxes.
  - activity: tech-options-and-decisions
    when: The overall shape is obvious and the real uncertainty sits in a handful of specific choices, such as which database or payment provider.
use_when:
  - You are building something new, or changing an existing system enough that its shape will change.
  - Several teams or vendors will build parts of it and need a shared picture.
  - You need an architecture to estimate effort, cost or team shape.
skip_when:
  - The work is a feature inside an existing, well-understood system whose structure will not change.
materials:
  - A large whiteboard and markers in three or four colours
  - The feature list, to-be journeys and cross-functional requirements from earlier sessions
  - The as-is architecture, if one exists
  - A legend card saying what each shape, line and colour means
origin: Simon Brown's C4 model, which describes software at four zoom levels (context, containers, components, code). Discovery needs only the first two.
also_known_as: [Target architecture, Solution architecture, C4 context and container diagrams]
template:
  kind: board
  columns: 12
  caption: The top three rows are the level 1 system context diagram; below them, zoom into the system's containers, then draw an arrow for every interaction and label it with what flows.
  cells:
    - title: Person
      hint: e.g. Shopper, orders the weekly shop
      span: 4
    - title: Person
      hint: e.g. Store picker, picks and packs orders
      span: 4
    - title: Person
      hint: e.g. Driver, delivers in the booked slot
      span: 4
    - title: Software system (in scope)
      hint: "FreshCart: one box, one sentence of purpose"
      span: 12
    - title: External system
      hint: e.g. The chain's stock system
      span: 3
    - title: External system
      hint: e.g. Payment provider
      span: 3
    - title: External system
      hint: e.g. Maps and routing
      span: 3
    - title: External system
      hint: e.g. SMS gateway
      span: 3
    - title: "Level 2: containers inside FreshCart"
      hint: The apps and data stores that run separately, each with its technology
      span: 12
    - title: Container
      hint: e.g. Shopper app [mobile app]
      span: 3
    - title: Container
      hint: e.g. Picker app [handset app]
      span: 3
    - title: Container
      hint: e.g. Ordering service [API]
      span: 3
    - title: Container
      hint: e.g. Order database [database]
      span: 3
  source:
    name: The C4 model (system context and container diagrams)
    author: Simon Brown
    url: https://c4model.com/
  downloads:
    - label: C4 Architecture board
      url: https://miro.com/templates/c4-architecture/
      tool: miro
    - label: C4 model template (FigJam)
      url: https://www.figma.com/templates/c4-model-examples/
      tool: figjam
---

A to-be architecture is a drawing of the system you plan to build, detailed enough that a developer, a product owner and a sponsor can all point at the same box and mean the same thing. You do not need to be an architect to draw a useful one. Simon Brown's C4 model gives you a simple rule: draw the system at fixed zoom levels, like maps of a country and then a city, and label everything in plain words. In discovery the first two levels are enough. The **context diagram** shows your system as one box, surrounded by the people who use it and the other systems it depends on. The **container diagram** zooms in to show the separately running pieces inside: a mobile app, a web site, a backend service, a database.

## How to run it

1. **Recap the inputs.** Put the [cross-functional requirements](/activities/cross-functional-requirements), journeys and features on the wall. The architecture exists to serve them.
2. **Draw the context.** Put your system in the middle as a single box. Around it, add every kind of user and every outside system. For FreshCart that means shoppers, store pickers and drivers, plus the chain's stock system, a payment provider, a mapping service and an SMS gateway.
3. **Label every arrow** with what flows and why, for example "sends order for picking" or "checks stock levels every 5 minutes".
4. **Zoom into the containers.** Split your system into the pieces that run separately: a shopper app, a picker app, an ordering service, an order database. Write the likely technology under each one, marked as provisional.
5. **Check it against the CFRs.** Walk each must-have requirement through the drawing. Where does the evening peak hit? Where is card data stored? Gaps become open questions.
6. **List the open questions** for [tech options and decisions](/activities/tech-options-and-decisions).

## What good looks like

Two clean diagrams with a legend, readable by someone who was not in the room. Every box has a name and a one-line purpose; every arrow has a label. Open questions are written down rather than hidden in vague boxes, and the picture is simple enough to redraw from memory.

## Facilitation tips

- Draw on the wall, not in a tool, at first. A marker invites everyone in; a polished diagram tells people it is finished.
- Hand the pen to someone other than the most senior engineer, and ask them to talk while drawing.
- Keep asking "who or what calls this, and why?" It finds missing users and integrations quickly.

## Running it remotely

Use a shared whiteboard with a small set of ready-made shapes for people, systems and containers. Have one person draw while others comment, and rotate the drawer every thirty minutes.

## Watch out for

- **Going too deep.** Components and classes belong in delivery, not discovery.
- **Technology first.** Choosing tools before you know what the system must do leads to arguments about taste.
- **Unlabelled boxes and arrows.** If a line could mean anything, it means nothing.
