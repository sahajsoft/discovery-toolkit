---
title: Personas
group: users
summary: Describe the main types of user as named, believable people with a profile, behaviour and needs, so the team designs features for someone real.
sequence: 30
duration: 90
difficulty: medium
people: [product, ux, business, tech]
produces: [personas]
needs: []
alternatives:
  - activity: empathy-map
    when: You have 45 minutes rather than 90, or you already have personas and want to go deeper into how one of them thinks and feels in a specific moment.
  - activity: user-interviews
    when: Nobody in the room really knows the users, so any persona you write would be fiction. Interview first, then write personas from what you heard.
use_when:
  - People keep saying "the user" as if there were only one.
  - The product serves several kinds of people with different needs, such as shoppers, store staff and drivers.
  - You are running a Lean Inception and need personas for the feature brainstorming grid.
skip_when:
  - Nobody present knows the users and there is no research to draw on; run user interviews first.
  - The product has one narrow, well-understood user type, such as an internal tool for five named people.
materials:
  - One printed persona template (A3) per pair
  - Markers and sticky notes
  - Research insights, interview snapshots or support data to draw on
  - Stock photos or a willingness to sketch faces
origin: "Alan Cooper introduced personas in The Inmates Are Running the Asylum (1999) and developed them in About Face. The card layout here follows Paulo Caroli's Lean Inception (2018), activity 05."
also_known_as: [User personas, User profiles, Proto-personas]
lean_inception: 5
template:
  kind: board
  columns: 2
  caption: One card per persona, drafted in pairs and presented to the group.
  cells:
    - title: Nickname and drawing
      hint: A name, a quick sketch and a quote in their voice
    - title: Profile
      hint: Who they are, their situation and background
    - title: Behaviour
      hint: What they do today, their habits and tools
    - title: Needs
      hint: What they need from the product
  source:
    name: Lean Inception, persona template
    author: Paulo Caroli
    url: https://martinfowler.com/articles/lean-inception/describe-personas.html
  downloads:
    - label: Lean Inception workshop board, with a personas frame
      url: https://miro.com/templates/lean-inception-workshop/
      tool: miro
---

A persona is a short, vivid description of a type of user: a name, a face, how they live and what they need. Alan Cooper introduced them because teams who design for "the user" end up designing for themselves, or for everyone at once, which pleases nobody. Giving a user type a name and a face makes trade-offs concrete, since "Would Maria bother with this?" settles arguments that "Would users want this?" never does. In a Lean Inception, personas become the rows of the [feature brainstorming](/activities/feature-brainstorming) grid, so the features that follow are only as good as the personas you write here.

## How to run it

1. **Bring the evidence.** Put [research insights](/outcomes/research-insights) from [user interviews](/activities/user-interviews), support tickets and analytics on the wall before you start. Without them, personas turn into a list of the team's assumptions.
2. **List candidate user types** as a group, then pick the three or four that matter most to the product goals. For FreshCart that might be a busy working parent, an older customer who currently phones the store, and the store picker who fulfils orders. Not every persona has to be a customer.
3. **Split into pairs, and have each pair draft one persona** on the template: name or nickname, a sketch, profile, behaviour and needs. Twenty minutes is plenty.
4. **Present each persona to the group** in two minutes, while everyone else asks: "What have we seen that makes us believe this?"
5. **Merge or drop personas that overlap.** If two personas would want the same features, they are one persona.
6. **Mark the primary persona**, the one whose needs win when personas conflict.

## What good looks like

You end with a small set of personas, each different enough to change what you build. Every card says something you can design for, such as "Maria orders on her phone on Sunday evening, needs a slot she can trust and hates surprise substitutions", rather than demographics like "female, 35–44". By the end of the day the team uses the names in conversation. The cards become the [personas](/outcomes/personas) outcome.

## Facilitation tips

- Push for behaviour and needs over age, gender and hobbies. A favourite colour has never changed a feature.
- Ask each pair to write one quote in the persona's voice; it brings the card to life quickly.
- Mark anything that is a guess with a question mark, and carry those guesses into [assumption mapping](/activities/assumption-mapping).

## Running it remotely

Give each pair a copy of the template on the whiteboard and a breakout room for twenty minutes, with a stock photo or a doodle for the face. Bring everyone back and present one persona at a time with its card full screen.

## Watch out for

- **Too many personas.** Beyond five, nobody remembers any of them.
- **Invented precision.** Made-up detail feels like insight. If you cannot trace a line to evidence, mark it as an assumption.
- **The elastic user.** Cooper's warning: a persona that stretches to fit whatever the speaker wants is no persona at all.
- **Personas that never come back.** Keep them on the wall for the rest of the week and refer to them by name.
