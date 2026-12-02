---
title: Assumption mapping
group: risks
summary: Write down what the plan quietly takes for granted, rank each belief by how important it is and how much evidence you have, and pick the few to test before building.
sequence: 62
duration: 60
difficulty: medium
people: [product, business, ux, tech]
produces: [riskiest-assumptions]
needs: []
alternatives:
  - activity: pre-mortem
    when: You trust the idea but worry about the project itself (people, dates, suppliers), and want the team to imagine how delivery could fail.
  - activity: raid-log
    when: You need a living register with owners and dates to manage risks, issues and dependencies through delivery, rather than a short list of beliefs to test with experiments.
  - activity: lean-canvas
    when: The business model is still unwritten, so there are no assumptions on the wall yet; fill a lean canvas first and map the assumptions it exposes.
use_when:
  - The product is new, and nobody has yet proved that users want it or that it will pay its way.
  - The plan rests on beliefs people state as facts, such as "shoppers will pay for delivery".
  - You want to spend a few weeks testing before committing a full team and budget.
skip_when:
  - You are rebuilding an existing product whose users, value and technology are well understood.
  - The decision to build is already made and funded, and nothing learned could change it.
materials:
  - A large 2×2 grid on the wall or whiteboard (importance up, evidence across)
  - Sticky notes in three colours, one each for desirability, viability and feasibility
  - The vision, goals and personas from earlier sessions, on the wall for reference
origin: David J. Bland and Alexander Osterwalder, Testing Business Ideas (2019), which popularised the importance-versus-evidence map. The desirable, viable and feasible lenses come from IDEO's design thinking practice.
also_known_as: [Assumptions map, Assumption mapping workshop, Leap-of-faith assumptions]
template:
  kind: matrix
  caption: Place each note by how important it is first, then by how much evidence you have. The top-right corner is what you test first.
  y_axis: { label: Importance, low: Unimportant, high: Important }
  x_axis: { label: Lack of evidence, low: Have evidence, high: No evidence }
  quadrants:
    - title: Important, have evidence
      hint: Plan around these, and check they stay true
    - title: Important, no evidence
      hint: Test these first; they are your riskiest assumptions
    - title: Unimportant, have evidence
      hint: Safe to set aside
    - title: Unimportant, no evidence
      hint: Park these; test only if it is cheap
  notes:
    - { text: "Parents trust our pickers", x: 0.8, y: 0.86 }
    - { text: "Picks take under 18 min", x: 0.72, y: 0.64 }
    - { text: "A £40 minimum is fine", x: 0.28, y: 0.76 }
    - { text: "Most shop weekly", x: 0.24, y: 0.26 }
    - { text: "Want recipe ideas", x: 0.76, y: 0.2 }
  source:
    name: Assumptions Mapping
    author: David J. Bland
    url: https://strategyzer.com/library/how-assumptions-mapping-can-focus-your-teams-on-running-experiments-that-matter
  downloads:
    - label: David Bland's Assumptions Mapping template
      url: https://www.mural.co/blog/intro-assumptions-mapping
      tool: mural
    - label: Assumption Mapping (Tiremesu, method by David J. Bland)
      url: https://miro.com/templates/assumption-mapping-tiremesu/
      tool: miro
    - label: Assumption Mapping template
      url: https://www.figma.com/templates/assumption-mapping/
      tool: figjam
---

Every product plan rests on beliefs that nobody has checked. Some are about people (will shoppers actually want this?), some about money (will it pay for itself?), and some about building it (can we get stock levels out of the old system in real time?). Assumption mapping makes those beliefs visible and then sorts them on two questions: **how much does success depend on this, and how much evidence do we really have?** The few beliefs that are both critical and unproven are your riskiest assumptions, and they deserve a cheap test before anyone spends months building on top of them.

## How to run it

1. **Explain the three lenses.** Desirability asks whether people want it, viability whether it makes business sense, and feasibility whether we can build and run it. Give each lens its own sticky-note colour.
2. **Write assumptions silently for ten minutes.** Ask people to finish the sentence "For this to work, it must be true that…". For FreshCart that might be "Customers will pay a delivery fee rather than switch to a rival that delivers free" or "Store staff can pick an order in under 15 minutes".
3. **Turn vague notes into testable sentences.** "Users like it" becomes "At least 1 in 5 app users in the pilot town place a second order within a month".
4. **Place each note on the grid, one at a time.** First decide how important it is, then how much evidence exists. Evidence means data, research or experience, not someone's confidence.
5. **Pick three to five from the top-right corner** and write one experiment for each: what you will do, what you will measure, and what result would change your mind.

## What good looks like

The top-right corner holds a handful of sharp, testable statements, each with an experiment, an owner and a rough date. The other corners are not empty, because the exercise is as much about showing what is already well understood as what is not. The [riskiest assumptions](/outcomes/riskiest-assumptions) then shape the [MVP definition](/outcomes/mvp-definition), since the first release should be designed to prove or disprove them.

## Facilitation tips

- Ask "how do we know?" for every note on the evidence axis. If the answer is "the sponsor said so", it slides to the right.
- Feasibility notes tend to dominate when the room is full of engineers. Check that desirability and viability get equal attention.
- Keep experiments small. An interview round, a landing page or a fake-door button in the existing app often answers the question in days.

## Running it remotely

Draw the grid on a shared whiteboard with three colours of note ready. Let people write in parallel, then have the facilitator drag notes into place while the group calls out "higher", "lower" or "more to the right".

## Watch out for

- **Assumptions written as tasks.** "Build the payment integration" is work, while "customers will trust card payment in our app" is an assumption.
- **Everything ends up top right.** If it does, force a ranking within the corner and keep only the top five.
- **No follow-through.** An unrun experiment is just a list of worries, so give every test an owner before people leave the room.
