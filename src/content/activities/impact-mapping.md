---
title: Impact mapping
group: goals
summary: Draw a tree from one business goal to the people who can help reach it, the changes in their behaviour that would do it, and the features that might cause those changes.
sequence: 26
duration: 90
difficulty: hard
people: [sponsor, business, product, ux, tech]
produces: [impact-map, feature-list]
needs: []
alternatives:
  - activity: feature-brainstorming
    when: Goals and personas are already agreed and you need a broad feature list quickly, using a simple persona-by-goal grid.
  - activity: user-story-map
    when: You know the outcome and the users and need to lay out the steps of their journey and slice it into releases.
  - activity: product-goals
    when: You do not yet have an agreed goal; an impact map built on a contested goal will be contested too.
use_when:
  - The sponsor arrives with a long feature list and you need to see which features actually serve the goal.
  - The goal depends on several groups of people, such as customers, staff and partners.
  - You want to find the smallest set of features that could move a measurable goal.
skip_when:
  - The goal has no measure yet; set one with success metrics first.
  - The product is a straight replacement where the features are fixed by the old system.
materials:
  - A long wall or whiteboard with four columns headed Why, Who, How and What
  - Sticky notes in four colours, one per level
  - The product goals and success metrics on the wall nearby
origin: Gojko Adzic's Impact Mapping (2012), which builds on the effect mapping practice of the Swedish consultancy inUse (Mijo Balic and Ingrid Ottersten).
also_known_as: [Effect mapping, Goal-actor-impact-deliverable map]
template:
  kind: board
  columns: 4
  caption: Read it left to right as a tree. Every deliverable must trace back through an impact and an actor to the goal.
  cells:
    - title: Goal (why)
      hint: "Why are we doing this? e.g. online share of weekly shops from 8% to 15%"
      rows: 4
    - title: Actor (who)
      hint: Who can help or block the goal? e.g. busy parents
      rows: 2
    - title: Impact (how)
      hint: How must their behaviour change?
    - title: Deliverable (what)
      hint: What could we build or do to cause that?
    - title: Impact (how)
      hint: e.g. Reorder their usual basket in two minutes
    - title: Deliverable (what)
      hint: e.g. A repeat-last-order button
    - title: Actor (who)
      hint: e.g. Store pickers
      rows: 2
    - title: Impact (how)
      hint: e.g. Find substitutes without calling the customer
    - title: Deliverable (what)
      hint: e.g. Substitute suggestions in the picking app
    - title: Impact (how)
    - title: Deliverable (what)
  source:
    name: Impact Mapping
    author: Gojko Adzic
    url: https://www.impactmapping.org/drawing.html
  downloads:
    - label: Impact mapping template (goal, actors, impacts, deliverables)
      url: https://miro.com/templates/impact-mapping/
      tool: miro
---

An impact map is a tree that starts with one business goal and asks three questions in turn: who can help us reach it, how would their behaviour have to change, and what could we build or do to cause that change? It works because it puts features last. Most projects start with a feature list and hope the goal follows; an impact map starts with the goal and treats every feature as a guess about changing someone's behaviour. For FreshCart, the goal "increase online share of weekly shops from 8 to 15 percent" leads to actors like busy parents, store pickers and delivery drivers, to impacts like "parents reorder their usual basket in under two minutes", and only then to deliverables like a "repeat last order" button.

## How to run it

1. **Write one measurable goal at the root.** Take it from [product goals](/activities/product-goals) and [success metrics](/activities/success-metrics). One goal per map keeps it readable.
2. **List the actors.** Who can help or hinder the goal? Include customers, staff, partners and anyone who might block it, such as a competitor or a regulator.
3. **Add impacts for each actor.** Write each as a behaviour change: "store pickers find substitutes without calling the customer". Impacts are the heart of the map, so spend most of your time here.
4. **Add deliverables under each impact.** Only now brainstorm features or non-software actions (training, a policy change) that could cause the behaviour.
5. **Pick a path.** Choose the one or two impacts most likely to move the goal and mark the smallest deliverables that would test them. Those become candidates for the [MVP definition](/outcomes/mvp-definition).

## What good looks like

The map has one clear goal, a handful of actors, impacts written as observable behaviour, and deliverables that trace cleanly back to them. Some branches are deliberately left unbuilt. The team can say which path they are betting on and how they will know if it worked. It produces the [impact map](/outcomes/impact-map) and a goal-linked [feature list](/outcomes/feature-list).

## Facilitation tips

- If people jump straight to features, write them in a parking area and ask "whose behaviour would that change, and how?"
- Impacts should be verbs about people, not features. "Easy checkout" is a feature; "customers complete checkout without help" is an impact.
- Keep the first map shallow. Depth in one branch beats breadth everywhere.

## Running it remotely

Use a mind-map or whiteboard tool with four colours and build the tree as a group. Work one level at a time, with a short silent writing round before discussing each level.

## Watch out for

- **Vague goals.** "Improve the customer experience" gives the map nothing to aim at. Get a number first.
- **Building every branch.** The map shows options; the point is to choose a few.
- **Forgetting non-software deliverables.** Sometimes training store staff moves the goal more than any feature.
