---
title: As-is journey map
group: users
summary: Map, step by step, what a user goes through today to get something done, including what they feel and where it hurts, so you know what the new product must fix.
sequence: 34
duration: 120
difficulty: medium
people: [ux, product, business, users]
produces: [as-is-journey]
needs: []
alternatives:
  - activity: event-storming
    when: The pain sits inside the business process and the handovers between departments and systems, rather than in what the customer experiences.
  - activity: to-be-journey
    when: Nothing comes before the product, because it is genuinely new, so there is no current experience worth mapping and you can go straight to designing the future.
  - activity: empathy-map
    when: You need depth on how a user feels in one moment rather than the whole sequence of steps.
use_when:
  - The product replaces or improves something people already do today, however clumsily.
  - Different teams each own a slice of the experience and nobody sees the whole.
  - You need evidence for which problems are worth solving first.
skip_when:
  - The product creates a completely new behaviour with no current equivalent.
  - A recent, trusted journey map already exists; review it instead of redrawing it.
materials:
  - A long strip of wall or paper, at least three metres
  - Sticky notes in four colours (steps, touchpoints, pain points, opportunities)
  - A marker for drawing the emotion line
  - Interview snapshots, complaints and any process data you have
origin: "Customer journey mapping from service design practice, as set out in Jim Kalbach's Mapping Experiences (2016; second edition 2020)."
also_known_as: [Current-state journey, Customer journey map, Experience map]
template:
  kind: lanes
  caption: Write the persona, the scenario and what they expect above the map, then fill each phase from the top row down.
  steps: [Plan the shop, Book a slot, Fill the basket, Wait for delivery, Receive and unpack]
  lanes:
    - title: Doing
      hint: What they actually do at this point
    - title: Touchpoints
      hint: The channel, system or person they deal with
    - title: Thinking
      hint: Questions and thoughts going through their head
    - title: Feeling
      hint: One line across, high when happy, low when frustrated
    - title: Pain points
      hint: Where it hurts, with a quote or number as evidence
    - title: Opportunities
      hint: Fill this row last
  source:
    name: Journey Mapping 101
    author: Nielsen Norman Group
    url: https://www.nngroup.com/articles/journey-mapping-101/
  downloads:
    - label: NN/g journey map template
      url: https://media.nngroup.com/media/articles/attachments/NNG_Journey_Map_Template.pdf
      tool: pdf
---

An as-is journey map lays out, step by step, what a user goes through today to get something done, along with what they think and feel at each step and where it hurts. Jim Kalbach's Mapping Experiences shows why these maps align a team so well: once the whole sequence is on one wall, people who each own a slice of it see the full experience for the first time. For FreshCart, the map might follow a family shopper from writing the list to unpacking the bags, and reveal that the worst moment is not in the shop at all but at the front door, when half the substitutions turn out wrong.

## How to run it

1. **Choose one persona and one scenario.** "Maria does the weekly shop using the current click-and-collect website." Mapping all customers doing everything produces mush.
2. **Agree the start and end points**, then the stages in between. Five to seven stages is typical.
3. **Fill in the steps** under each stage: what the persona actually does. Draw on [user interviews](/activities/user-interviews) and, if you can, watch someone do it.
4. **Add touchpoints**, meaning the channel, system or person they deal with at each step. This is where business and tech people start to recognise their own part of the story.
5. **Draw the emotion line** across the map, high where it goes well and low where it hurts. Ask for evidence for each dip: a quote, a complaint, a number.
6. **Mark pain points**, then the moments that matter most, and only after that add opportunities in the bottom row.
7. **Pick the top three pain points** by dot vote. They feed the [product goals](/activities/product-goals) and the [to-be journey](/activities/to-be-journey).

## What good looks like

Someone who was not in the room can read the wall from left to right and understand today's experience. Every pain point is specific ("The delivery slot disappears during checkout and she has to start again"), and the emotion line has clear dips the team agrees on. The finished wall becomes the [as-is journey](/outcomes/as-is-journey).

## Facilitation tips

- Invite people who touch the journey every day, such as customer service and store staff, and a real customer if you can. They correct the map faster than anyone.
- Keep the opportunities row empty until the pain is clear, because early solutions stop people observing.
- If important steps happen behind the scenes, such as store picking or van routing, add a "backstage" row rather than starting a second map.

## Running it remotely

Prepare the grid on the whiteboard with one lane per row and the stages already labelled if you agreed them beforehand. Work through it stage by stage with the whole group rather than in breakout rooms, so the story stays continuous.

## Watch out for

- **Mapping the process instead of the person.** If no feelings appear, it has become a flowchart.
- **The happy path only.** At every stage, ask "What happens when this goes wrong?"
- **Too many journeys.** One good map beats four half-finished ones.
