---
title: Pre-mortem
group: risks
summary: Imagine the project has already failed, ask everyone to write down why, and turn the most likely and damaging reasons into actions while there is still time to act.
sequence: 74
duration: 45
difficulty: easy
people: [everyone]
produces: [risk-register]
needs: []
alternatives:
  - activity: raid-log
    when: You already have a list of risks and now need a structured register with owners, dependencies and review dates to manage through delivery.
  - activity: assumption-mapping
    when: The bigger worry is whether the product idea works at all (whether users want it, whether it pays) rather than whether the project will deliver it.
  - activity: hopes-and-fears
    when: It is day one and you want a light way to hear people's personal worries and expectations, rather than a hard look at how the plan could fail.
use_when:
  - The plan is taking shape and people seem more confident than the facts justify.
  - Junior or quieter people may be holding back doubts they would not raise unprompted.
  - You need a risk list quickly and have no formal risk process yet.
skip_when:
  - The team is already anxious or demoralised, and dwelling on failure would make it worse without adding anything new.
  - There is no plan yet for anyone to imagine failing.
materials:
  - Sticky notes and pens for everyone
  - A wall area for clustering, with a headline at the top describing the failure
  - Dot-voting stickers, three per person
origin: Gary Klein, "Performing a Project Premortem", Harvard Business Review (September 2007). It builds on research into "prospective hindsight", which found that people explain an outcome more fully when they imagine it has already happened.
also_known_as: [Premortem, Failure pre-mortem, Prospective hindsight]
template:
  columns: 4
  caption: Read the headline aloud before anyone writes, and write in silence before anyone speaks.
  cells:
    - title: "The headline: it is a year from now, and the project has failed"
      hint: "It is next December. FreshCart launched late, customers left, the chain paused it."
      span: 4
    - title: Reasons it failed
      hint: One reason per note, written in the past tense
      rows: 2
    - title: Themes
      hint: Cluster similar reasons and name each group
      rows: 2
    - title: Top risks
      hint: After dot voting, the five most likely and damaging
      rows: 2
    - title: Actions to strengthen the plan
      hint: What we do now, with an owner and a date
      rows: 2
  source:
    name: Performing a Project Premortem (Harvard Business Review, 2007)
    author: Gary Klein
    url: https://hbr.org/2007/09/performing-a-project-premortem
  downloads:
    - label: Pre-mortem template
      url: https://www.mural.co/templates/pre-mortem
      tool: mural
    - label: Premortem (Tiremesu, method by Gary Klein)
      url: https://miro.com/templates/premortem-frames/
      tool: miro
    - label: Premortem template for Confluence
      url: https://www.atlassian.com/software/confluence/templates/premortem
      tool: web
---

Ask a team "what could go wrong?" and you get polite, general answers. Tell them "it is a year from now, and this project has failed badly; write down why" and you get specific, honest ones. That shift is the whole trick of a pre-mortem. Imagining that failure has already happened gives people permission to name the things they were nervous to say: the supplier who never delivers on time, the sponsor who will move on, the data migration nobody has sized. Gary Klein designed it to break the optimism that builds up as a plan comes together, and it takes less than an hour.

## How to run it

1. **Set the scene with a vivid headline.** For FreshCart: "It is next December. The app launched four months late, customers abandoned it after a fortnight, and the chain has paused the programme."
2. **Write silently for eight minutes.** Each person writes every reason they can think of, one per note, in the past tense: "Store staff refused to use the picking app", "We found out in month five that the stock system only updates overnight".
3. **Read the notes aloud in turn**, one per person per round, until all are on the wall. Going round the room stops the loudest voice from setting the agenda.
4. **Cluster and name the themes**, such as people, technology, suppliers, adoption or funding.
5. **Dot-vote on the reasons that are both likely and damaging**, then write an action for each of the top five: something to do now that makes that failure less likely or less painful.

## What good looks like

The wall holds surprising reasons as well as obvious ones, and at least one comes from someone who had said little all week. The top risks each have a concrete action and an owner, and they move straight into the [risk register](/outcomes/risk-register), usually a [RAID log](/activities/raid-log), so they are tracked rather than forgotten.

## Facilitation tips

- Model the tone yourself by writing the first uncomfortable note, perhaps about the facilitator's own process.
- Make it clear that blaming individuals is off limits. "The sponsor lost interest" is fine, while naming the sponsor in a cruel way is not.
- If the room is senior-heavy, collect notes anonymously before reading them out.

## Running it remotely

Share the headline on screen and let everyone write on a private board or in a form for the silent phase, then paste notes onto the shared board together. Anonymous voting works especially well remotely.

## Watch out for

- **Generic risks.** "Scope creep" helps nobody. Ask "what exactly crept in, and why did we let it?"
- **Stopping at the list.** A pre-mortem without actions is just a gloomy half hour.
- **Ignoring the uncomfortable clusters.** If several people write about the same leadership or funding problem, it needs a conversation with the sponsor, even if that conversation happens privately afterwards.
