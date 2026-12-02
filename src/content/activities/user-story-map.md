---
title: User story map
group: solution
summary: Lay out everything the product could do in the order users experience it, then slice it horizontally into releases that each let a user complete the whole journey.
sequence: 48
duration: 180
difficulty: hard
people: [product, ux, tech, business]
produces: [user-story-map, feature-list]
needs: []
alternatives:
  - activity: feature-brainstorming
    when: You only need a quick, wide list of features to prioritise, not a structured backlog, and you have 90 minutes rather than half a day.
  - activity: to-be-journey
    when: You want the lighter Lean Inception version, walking one persona and goal at a time and leaving release planning to the sequencer.
  - activity: impact-mapping
    when: The bigger risk is building things that do not move the business goals, so you need to link work to goals before you organise it by user flow.
use_when:
  - You need a first backlog that the delivery team can start from.
  - A flat list of features has grown so long that nobody can see the whole product.
  - You want to define a first release that is thin but complete end to end.
skip_when:
  - The product is small enough that a simple prioritised list is clear to everyone.
  - Personas and the main journey are not agreed yet; the map has no backbone without them.
materials:
  - A long wall, at least four metres
  - Sticky notes in three colours (activities, tasks, details)
  - Tape or string for release lines
  - The personas, to-be journeys and feature list, if you have them
origin: "Jeff Patton, User Story Mapping: Discover the Whole Story, Build the Right Product (O'Reilly, 2014)."
also_known_as: [Story mapping, Backlog map]
template:
  kind: lanes
  caption: User activities run across the top in the order you would tell the story; tasks under them form the backbone, details hang below, and each tape line slices off a release with its target outcome written on the left.
  steps:
    - Plan the shop
    - Fill the basket
    - Book a slot
    - Pay
    - Receive the order
  lanes:
    - title: User tasks
      hint: Short verb phrases in story order, e.g. reuse last week's list
    - title: Release 1
      hint: "Target outcome, e.g. a basic weekly shop arrives before Christmas"
    - title: Release 2
      hint: Next outcome; sub-tasks, alternatives and exceptions
    - title: Later
      hint: Details that can wait
  source:
    name: User story mapping
    author: Jeff Patton
    url: https://www.jpattonassociates.com/the-new-backlog/
  downloads:
    - label: Story map concepts quick reference, by Jeff Patton
      url: https://jpattonassociates.com/wp-content/uploads/2015/03/story_mapping.pdf
      tool: pdf
    - label: User story map template
      url: https://miro.com/templates/user-story-map/
      tool: miro
---

A user story map lays out everything a product could do in the order users experience it. Along the top runs the backbone, the big activities a user goes through from left to right. Under each activity hang the smaller tasks and stories, most important at the top, and then you draw horizontal lines across the map to slice it into releases. Jeff Patton developed the technique because a flat backlog loses the story. A list of two hundred items cannot show you that the first release lets people fill a basket but not pay for it, whereas a map makes that gap obvious at a glance.

## How to run it

1. **Pick the users and the scope.** Agree which [personas](/activities/personas) and which part of the product you are mapping, and bring the [to-be journey](/activities/to-be-journey) and the feature list if you have them.
2. **Write the backbone.** Ask "What does the user do first? Then what?" and write each big activity on a sticky, left to right. For FreshCart that might be plan the shop, fill the basket, book a slot, pay and receive the order. Five to ten activities is plenty.
3. **Add the tasks under each activity**, the steps the user takes, still in order. Tell the story aloud to check nothing is missing.
4. **Fill in the details.** Under each task, add variations, alternatives and the "what goes wrong" stories, with the most essential at the top.
5. **Slice the first release.** Draw a line across the whole map. Above it goes the smallest set of stories that lets a user complete the journey end to end, however crudely. Name the release by what it achieves, such as "Maria can get a basic weekly shop delivered".
6. **Slice the next releases** the same way, each with its own named outcome.

## What good looks like

The map reads left to right as a story, and every activity has something in the first slice, so nobody ships half a journey. Each slice has a named outcome tied to the [product goals](/activities/product-goals). The map becomes the [user story map](/outcomes/user-story-map) and, once refined, the starting backlog for delivery.

## Facilitation tips

- Walk the backbone in the persona's voice before adding detail, which catches missing activities early.
- Step back regularly. The map is meant to be seen whole, so if it is too small to read from across the room, give it more wall.
- Keep the first slice painfully thin by asking of each story: "Could the user still get the job done without it?"

## Running it remotely

Use a board with the backbone row and release lines drawn in advance and locked in place. Work activity by activity with the whole group, then do the slicing together so everyone sees the trade-offs being made.

## Watch out for

- **A backlog in disguise.** Without a backbone and an order, it is just a list on a wall.
- **Slicing by component.** "Release 1: the database" delivers nothing anyone can use.
- **Mapping forever.** Three hours is enough for a discovery; more detail can be added during delivery.
