---
title: As-is architecture
group: current-state
summary: Draw the systems that exist today, what they connect to, where the data flows and where it hurts, so the new product's plan rests on what is really there.
sequence: 36
duration: 120
difficulty: medium
people: [tech, product, business]
produces: [as-is-architecture]
needs: []
alternatives:
  - activity: event-storming
    when: You need to understand the business process and where it crosses systems and teams, not only which boxes exist and how they are wired.
  - activity: tech-landscape-review
    when: Everyone already knows which systems exist and how they connect, and the real question is how healthy they are and how fast the team can change them.
  - activity: to-be-architecture
    when: The product is genuinely greenfield with nothing to integrate with, so the time is better spent designing the target.
use_when:
  - The new product has to work with systems that already exist, such as stock, payments, identity or a loyalty scheme.
  - Nobody can produce an up-to-date diagram, or the ones that exist disagree.
  - Estimates and risks depend on integrations nobody in the room fully understands.
skip_when:
  - It is a brand-new product with no existing systems to connect to.
  - A current, trusted diagram already exists and the owners confirm it in ten minutes.
materials:
  - A large whiteboard or paper wall and markers in three colours
  - Red sticky notes for pain points
  - Any existing diagrams, runbooks or vendor documentation, gathered beforehand
  - The system context template below, printed large
origin: "Simon Brown's C4 model (system context and container diagrams), from Software Architecture for Developers; the practice of whiteboarding the current landscape is common to most agile inception formats."
also_known_as: [Current-state architecture, System landscape, Context diagram]
template:
  kind: board
  columns: 3
  caption: Draw a labelled arrow from the middle box to each person and system, saying what moves and how, and stick red notes on the pains.
  cells:
    - title: Person
      hint: Who uses it? e.g. a family shopper
    - title: Person
      hint: e.g. a store picker
    - title: Person
      hint: e.g. a customer service agent
    - title: External system
      hint: e.g. the store stock system
    - title: Software system in scope
      hint: The one system you are mapping, e.g. today's web shop
    - title: External system
      hint: e.g. the payment provider
    - title: External system
      hint: e.g. the loyalty scheme
    - title: External system
      hint: e.g. van routing
    - title: External system
      hint: Owned by someone else, but it matters to us
  source:
    name: The C4 model, system context diagram
    author: Simon Brown
    url: https://c4model.com/diagrams/system-context
---

The as-is architecture is a picture of the systems that exist today: what they are, what talks to what, where the data goes and where it hurts. You do not need to be an architect to run this session, but you do need the people who build and run those systems in the room, a whiteboard and a set of good questions. It matters because almost no product is truly new. FreshCart will depend on the supermarket's stock system, its loyalty scheme and its payment provider, and each of them brings constraints that will shape the plan, the estimates and the risks.

## How to run it

1. **Invite the people who know the systems.** That means the tech lead, someone from operations or support who gets called when things break, the longest-serving developer, a security contact and anyone from a vendor whose product you rely on. A business person helps explain why each system exists.
2. **Draw the system context first.** Put the product or business area in the middle as a single box, then draw around it the people who use it and the other systems it connects to. This is level 1 of Simon Brown's C4 model, and it should fit on one sheet.
3. **Zoom into the key containers.** For the systems you will change or depend on, draw the main parts that run separately: web and mobile apps, APIs, databases, queues and batch jobs. This is C4 level 2, and it is as deep as a discovery needs to go.
4. **Draw the integrations and data flows.** Label every arrow with what moves and how. "Stock levels, nightly file over SFTP" tells you far more than an unlabelled line.
5. **Mark the pain points** with red stickies directly on the diagram: slow, fragile, expensive, poorly understood, contract ending.
6. **Write the owner and the data it holds** on each box, so they are not lost when the whiteboard is wiped.

At each box, these questions do most of the work:

- What does this do, and who owns it?
- Where does its data come from, and how fresh is it?
- What happens when it goes down, and who notices first?
- What would it take to change it, and who has to approve?
- Which part are people afraid to touch?

## What good looks like

A new developer can understand the diagram in five minutes because it has a key, labelled arrows and visible pain points, and every box has an owner. The team knows which systems the product depends on and which constraints are truly fixed, like a vendor contract or data residency rules, as opposed to habit. It becomes the [as-is architecture](/outcomes/as-is-architecture) and the starting point for the [to-be architecture](/activities/to-be-architecture).

## Facilitation tips

- Hand the pen to the newest developer. They ask the questions experts skip.
- When people disagree about how something works, write the question on a sticky, park it and check later.
- Collect existing diagrams beforehand, but redraw rather than present them; they are usually out of date.

## Running it remotely

Use a diagramming board with a simple shape key. One person draws while others narrate, and a shared monitoring dashboard settles doubts about what connects to what.

## Watch out for

- **Too much detail.** If you are drawing database tables or classes, you have gone too deep.
- **Missing the humans.** A manual step, such as someone retyping orders into the stock system each morning, is part of the architecture.
- **Only the happy path.** Ask about failures, retries and month-end jobs.
