---
title: EventStorming (big picture)
group: current-state
summary: Map a whole business process as a timeline of things that happen, written on sticky notes by business and technical people together, to expose how the domain really works and where it hurts.
sequence: 40
duration: 180
difficulty: hard
people: [business, tech, product, ux]
produces: [domain-model]
needs: []
alternatives:
  - activity: as-is-journey
    when: The focus is one customer's experience and feelings, rather than everything the business does behind the scenes.
  - activity: as-is-architecture
    when: The business process is well understood and the open question is which systems exist and how they connect.
  - activity: user-story-map
    when: You are designing how the future product will behave for its users and want a backlog out of the session, not a model of today's business.
use_when:
  - The process spans several departments and nobody understands all of it.
  - Business rules live in people's heads rather than in documents.
  - You will later need to split a system into services and want boundaries that follow the business.
skip_when:
  - The domain is simple and one person can explain it fully in ten minutes.
  - You cannot get the domain experts in the room; a wall written only by developers misleads.
materials:
  - A wall at least six metres long covered in paper
  - Plenty of orange sticky notes, plus neon pink, wide pink, small yellow and green
  - Thick markers, one per person
  - The colour legend below, posted before anyone writes
origin: "Alberto Brandolini, Introducing EventStorming (Leanpub, from 2013). It grew out of the Domain-Driven Design community started by Eric Evans' Domain-Driven Design (2003)."
also_known_as: [Event Storming, Big-picture EventStorming, Domain storming]
template:
  kind: lanes
  caption: Time runs left to right. Tape a vertical line at each pivotal event, such as Order placed, to split the wall into chapters.
  steps: [Ordering, Picking in store, Delivery, After delivery]
  lanes:
    - title: People (small yellow)
      hint: Who triggers the event or cares about it
    - title: Domain events (orange)
      hint: Something that happened, in the past tense, e.g. Item substituted
    - title: Systems (wide pink)
      hint: A tool or partner involved, e.g. the payment provider
    - title: Hot spots (neon pink, tilted)
      hint: A problem, question or disagreement
    - title: Opportunities (green)
      hint: An idea worth exploring later
  source:
    name: EventStorming, big picture
    author: Alberto Brandolini
    url: https://www.eventstorming.com/
  downloads:
    - label: EventStorming cheat sheet with the sticky-note legend (DDD Crew)
      url: https://raw.githubusercontent.com/ddd-crew/eventstorming-glossary-cheat-sheet/master/cheatsheet/eventstorming-cheatsheet.pdf
      tool: pdf
    - label: Event Storming template on Miroverse
      url: https://miro.com/templates/event-storming-template/
      tool: miro
---

EventStorming is a workshop where business and technical people map a whole business process as a timeline of things that happen, written on orange sticky notes along a very long wall. Alberto Brandolini designed it to bring everyone who knows a piece of the process into one room and let their knowledge collide. Because the notation is so simple, a warehouse manager and a backend developer can be writing on the same wall within minutes, and disagreements between them show up as hot spots on the wall instead of as bugs in production later. This page covers the big-picture format, which is the one that fits a discovery.

## How to run it

1. **Prepare the space.** Cover a long wall in paper, put the legend up and remove the chairs, because standing keeps the energy up for three hours.
2. **Invite the right mix.** You need domain experts from every part of the process, which for FreshCart means online ordering, store picking, delivery, customer service and finance, plus developers and product people. Eight to fifteen people works well.
3. **Explore chaotically (30 minutes).** Everyone writes domain events in the past tense, such as "Order placed", "Item substituted" and "Van dispatched", and sticks them roughly where they happen in time, without discussion.
4. **Enforce the timeline (45 minutes).** As a group, put events in order, remove duplicates and find the pivotal events that split the story into chapters, like "Order confirmed" and "Order delivered".
5. **Add hot spots, people and systems.** Pink stickies mark problems, questions and arguments, and you can now add who triggers events and which external systems take part.
6. **Walk the story aloud**, once forwards and once backwards. Asking "What had to happen before this?" reveals missing events.
7. **Vote on the biggest problems and opportunities** with two dots each, using [dot voting](/activities/dot-voting).

## What good looks like

The wall tells a readable left-to-right story of the business, with clear chapters and clusters of hot spots that show where the pain is. Developers start to see natural boundaries between parts of the domain, such as ordering, picking and delivery, which later shape services in the [to-be architecture](/activities/to-be-architecture). The photographed wall becomes the [domain model](/outcomes/domain-model).

## Facilitation tips

- Your job is to keep the group writing, not to be the expert. "Put it on a sticky" is your most useful phrase.
- Leave hot spots unresolved during the session; record them and keep moving.
- Photograph the wall in overlapping sections before anyone leaves the room.

## Running it remotely

Use an infinite canvas with a long lane drawn in advance and the legend pinned at the start. Chaotic exploration works well remotely because people do not block each other, but ordering the timeline is slower, so allow half as much time again and appoint one person as timeline keeper.

## Watch out for

- **Missing domain experts.** A wall written only by developers describes the code, not the business.
- **Jumping to design.** Commands, data structures and APIs belong in later, more detailed sessions.
- **Sticky-note fatigue.** Three hours is the limit, so split across two days if you need more.
