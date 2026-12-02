---
title: Feature brainstorming
group: solution
summary: Fill a grid of personas against product goals with the features each persona needs to reach each goal, so every feature traces back to a real user and a real reason.
sequence: 42
duration: 90
difficulty: easy
people: [product, business, ux, tech]
produces: [feature-list]
needs: []
alternatives:
  - activity: user-story-map
    when: You need features in the order users experience them and already sliced into releases, not just a wide list, and you can spare half a day.
  - activity: impact-mapping
    when: The goals are fuzzy or contested, and you need each feature tied to a measurable change in someone's behaviour before you list features at all.
  - activity: design-studio
    when: You already know which features you need and the hard part is how one of them should work or look.
use_when:
  - You have agreed personas and product goals and need a first list of features quickly.
  - You want everyone, not just product people, to contribute ideas.
  - You are running a Lean Inception; this is activity 06 on day three.
skip_when:
  - A trusted, recent backlog exists and the team only needs to prioritise it.
  - There are no personas or goals yet; run those first or the grid has no edges.
materials:
  - A large grid on the wall, goals across the top and personas down the side
  - Sticky notes in one colour per person, and markers
  - The persona cards and product goals, visible nearby
origin: "Paulo Caroli, Lean Inception: How to Align People and Build the Right Product (2018), activity 06."
also_known_as: [Feature discovery, Persona-goal grid]
lean_inception: 6
template:
  kind: board
  columns: 4
  caption: Goals across the top and personas down the side, both in priority order; write one feature per sticky in the cell where that persona needs it to reach that goal, and leave a cell empty if they need nothing there.
  cells:
    - title: ""
      hint: Goals across, personas down
    - title: Goal 1
      hint: e.g. Grow online revenue
    - title: Goal 2
      hint: e.g. Keep customers coming back
    - title: Goal 3
      hint: e.g. Make orders profitable to fulfil
    - title: Persona 1
      hint: e.g. Maria, the busy parent
    - title: ""
      hint: e.g. Reorder last week's basket
    - title: ""
      hint: e.g. Approve substitutions before delivery
    - title: ""
      hint: e.g. See how close the basket is to £40
    - title: Persona 2
      hint: e.g. Derek, the retired shopper
    - title: ""
      hint: e.g. Order by phone, paid on the app
    - title: ""
    - title: ""
    - title: Persona 3
      hint: e.g. Aisha, the store picker
    - title: ""
    - title: ""
      hint: e.g. Message the shopper about a swap
    - title: ""
      hint: e.g. Pick list sorted by aisle
  source:
    name: "Lean Inception: Discover the Features"
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/discover-features.html
  downloads:
    - label: Lean Inception Workshop board, by Paulo Caroli
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

Feature brainstorming fills a simple grid: personas down the side, product goals across the top, and in each cell the features that would help that persona reach that goal. It comes from Paulo Caroli's Lean Inception, where it runs on day three after the [product goals](/activities/product-goals) and [personas](/activities/personas) are agreed. The grid's discipline is the point. Because every feature has to land in a cell, every feature traces back to a real user and a real business reason, and an empty cell shows you a goal that no persona is served by.

## How to run it

1. **Set up the grid.** Copy the goals across the top and the personas down the left side. Three goals and three personas give nine cells, which is a comfortable size.
2. **Explain what a feature is.** It is something a user can do with the product, written as a short action: "Re-order last week's basket", rather than "a database of past orders" or "make it easy".
3. **Pick one persona and one goal**, then ask: "What does Maria need to reach 'grow repeat orders'?" Everyone writes silently for three minutes, one feature per sticky.
4. **Read and place.** Each person reads their stickies aloud and puts them in the cell, grouping duplicates as you go.
5. **Repeat for every persona and goal.** Later cells go faster, often a minute or two each.
6. **Scan for gaps and repeats.** An empty cell raises a question: does that persona matter to that goal? A feature that turns up in many cells is probably core.

## What good looks like

You have somewhere between 20 and 60 short, action-shaped features, each in a cell and free of implementation detail, and everyone in the room recognises every one of them. The grid is your first [feature list](/outcomes/feature-list), ready for the [technical, business and UX review](/activities/tech-business-ux-review) that comes next, and for the [to-be journey](/activities/to-be-journey), which will find the ones you missed.

## Facilitation tips

- Keep the energy on quantity, since judging comes later in the review. If someone says "that's too hard", note it on the sticky and move on.
- Make sure tech people write features too. They often spot enablers like "Sign in with loyalty card" that others overlook.
- When a feature is vague, such as "personalisation", ask "What would the user actually do?" until it becomes an action.

## Running it remotely

Draw the grid on the whiteboard and lock it so only stickies move. Give everyone their own sticky colour so you can see who has gone quiet, use a visible timer for each cell, and read aloud by going round the names in order.

## Watch out for

- **Solutions in disguise.** "Use machine learning for recommendations" is a technique, whereas "See suggestions based on past baskets" is a feature.
- **Orphan features.** A sticky that fits no cell is either pointing at a missing persona or goal, or is not needed.
- **Too much detail.** "Make the button green" is a design decision, not a feature.
