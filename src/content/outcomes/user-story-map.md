---
title: User story map
area: what
summary: "A wall-sized map of the user's journey through the product: the main steps across the top, the details stacked beneath each step, and horizontal lines slicing it into releases."
recommended_activity: user-story-map
used_by: The product owner and team use it to plan releases and build the backlog, and to explain to anyone joining later how all the stories fit together.
also_known_as: [Story map, Journey-based backlog]
---

A user story map lays out the product as the story of a user getting something done. Jeff Patton, who popularised the technique, puts the big steps of that story left to right across the top: this row is called the **backbone**. Under each step the team stacks the smaller things a user might do there, most essential at the top. Horizontal lines then **slice** the map into releases, so the first slice is the thinnest set of stories that still lets someone travel the whole journey end to end. The map is built in the [user story map](/activities/user-story-map) session, usually drawing on the [to-be journey](/outcomes/to-be-journey) and the [feature list](/outcomes/feature-list).

## Why it matters

A flat backlog is a list of hundreds of cards with no shape, which makes it easy to build lots of detail for checkout while nobody can yet find a product. The map keeps the whole journey in view, so each release works for a real person from start to finish. It also changes the prioritisation conversation from "is this feature important?" to "do we need this to get through the journey yet?", which is much easier to answer and argue about.

## What good looks like

- [ ] The backbone reads as a sentence about the user, left to right, without gaps.
- [ ] Every step has at least one story in the first slice, so release one is usable end to end.
- [ ] Stories under each step are ordered by necessity, not by who suggested them.
- [ ] Each slice has a name and a goal ("staff can place a real order"), not just a number.
- [ ] Personas are visible on the map, so it is clear whose journey it is.

## Example

FreshCart's map for the busy parent, simplified. The backbone runs across the top in the order she experiences it; each row below is a release slice:

| | Find food | Fill basket | Book slot | Pay | Receive order |
|---|---|---|---|---|---|
| **Release 1** "First shop" | Browse my store's range; search | Add and remove items; reorder last basket | Pick a one-hour slot | Pay by card, saved for next time | Courier hands over; approve substitutions |
| **Release 2** "Regular" | Favourites; offers | Saved weekly list | See cheapest slots | Pay with loyalty points | Live courier tracking |
| **Later** | Recipes | Shared family basket | Recurring slot | Split payment | Rate the order |

The first slice is what Patton calls a walking skeleton: crude in places, but a real person can get from an empty screen to groceries on the doorstep.

## Common mistakes

- **A backbone of system components.** "Database, API, app" describes the build, not the user's story.
- **Slices that stop mid-journey.** A release with a brilliant search and no way to pay helps nobody.
- **Mapping alone.** The value comes from business, UX and developers arguing over the same wall; a map one person draws is just a backlog in a different layout.
