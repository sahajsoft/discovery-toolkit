---
title: Design studio
group: solution
summary: Have a mixed group sketch many ideas for one specific problem, critique them together and combine the best parts into one or two concepts worth testing.
sequence: 46
duration: 120
difficulty: medium
people: [ux, product, tech, business]
produces: [solution-concepts]
needs: []
alternatives:
  - activity: feature-brainstorming
    when: You need breadth, meaning which features the product should have, rather than depth on how one of them should work.
  - activity: to-be-journey
    when: The open question is the flow across several steps, not what a single screen or moment looks like.
use_when:
  - A specific moment in the product is tricky and the team has competing ideas about it.
  - You want developers and business people shaping the design, not just reviewing it.
  - You need something concrete enough to test with users or to estimate.
skip_when:
  - The problem is still vague; frame it with a journey or interviews first.
  - The interaction is standard (a login, a settings page) and a known pattern will do.
materials:
  - A4 paper, folded into eight panels, several sheets per person
  - Thick black pens, so nobody draws fine detail
  - Dot stickers for voting
  - The persona, the journey step and the "how might we" question, posted on the wall
origin: "The studio critique format from architecture and design schools, brought into software by UX practitioners such as Todd Zaki Warfel and widely used at Thoughtworks and Pivotal Labs. Crazy 8s and the solution sketch come from Jake Knapp's Sprint (2016), and critique formats from Gamestorming (Gray, Brown and Macanufo, 2010)."
also_known_as: [Design charrette, Sketch studio, Crazy 8s]
template:
  kind: board
  columns: 4
  caption: A Crazy 8s sheet for the sketching rounds; fold A4 paper into eight panels and sketch one rough idea per panel, one minute each.
  cells:
    - title: How might we…?
      hint: e.g. …let a shopper fix a wrong substitution without calling the store?
      span: 4
    - title: "1"
      hint: One rough idea, one minute
    - title: "2"
    - title: "3"
    - title: "4"
    - title: "5"
    - title: "6"
    - title: "7"
    - title: "8"
  source:
    name: Crazy 8's, Google Design Sprint Kit
    author: Google Design Sprint team
    url: https://designsprintkit.withgoogle.com/methodology/phase3-sketch/crazy-8s
  downloads:
    - label: Crazy 8s template (FigJam)
      url: https://www.figma.com/templates/crazy-8-template/
      tool: figjam
    - label: Crazy 8s brainstorming template (Atlassian Confluence)
      url: https://www.atlassian.com/software/confluence/templates/crazy-8s-brainstorming
      tool: web
    - label: Design studio quick reference, by Jeff Patton
      url: https://jpattonassociates.com/wp-content/uploads/2015/03/design_studio_quickref.pdf
      tool: pdf
---

A design studio is a fast, structured way for a mixed group to sketch, critique and refine ideas for one specific problem. Everyone draws, including the developers and business people who insist they can't, and the best ideas are combined rather than argued over. The format borrows from the studio critiques of architecture and design schools, was carried into software by UX practitioners at places like Thoughtworks and Pivotal, and shares its sketching exercises with Jake Knapp's Sprint. It works because sketching in silence gives quiet people equal weight, and because a picture on the wall ends abstract debates that words keep going in circles.

## How to run it

1. **Frame the problem as a "how might we" question**, narrow and real: "How might we let Maria fix a wrong substitution without calling the store?" Post the persona, the relevant [to-be journey](/activities/to-be-journey) step and any constraints beside it.
2. **Diverge with Crazy 8s (8 minutes).** Each person folds a sheet into eight panels and sketches eight rough ideas, one minute each. Quantity matters more than quality, and ugly is fine.
3. **Present and critique (3 minutes each).** Each person pins up their sheet and talks through their two favourite ideas, and the others respond with "I like…", "I wish…" and "What if…".
4. **Refine (10 minutes).** Everyone sketches one more detailed concept, borrowing freely from anyone's sheet.
5. **Critique again, then vote.** Each person places three dots on the parts they find strongest, which can be single panels rather than whole sketches.
6. **Converge.** In pairs or as one group, combine the most-voted parts into one or two concepts and draw them clearly enough to test.

## What good looks like

One or two concepts are on the wall that the whole group recognises as partly their own, each with a short note on the problem it solves and what you would test first. Ideas people liked but set aside are kept rather than thrown away. The sketches become [solution concepts](/outcomes/solution-concepts).

## Facilitation tips

- Start with a two-minute warm-up sketch, such as drawing a toaster, to get past "I can't draw".
- No talking during sketching and no defending during critique. Presenters explain their ideas; they do not argue for them.
- Have a UX designer in the room to draw the converged concept clearly, without replacing the group's ideas with their own.
- Run several short rounds on different problems rather than one round on "the whole app".

## Running it remotely

Ask everyone to sketch on paper and photograph it, which is faster and looser than drawing on screen. Upload the photos to a shared board under each person's name, then critique there and vote with digital dots.

## Watch out for

- **A problem that is too wide.** "Design the app" produces eight login screens, so pick one moment on the journey.
- **The most senior voice winning.** If the most senior person's sketch always wins, vote silently and reveal the dots together.
- **Polish over ideas.** Concepts should stay rough enough that people feel free to change them.
