---
title: Domain model (event storm)
area: how
summary: A timeline of the business events in the domain, grouped into areas of responsibility, that gives business and tech people a shared language and suggests where system boundaries belong.
recommended_activity: event-storming
used_by: Architects and developers, to split the system into sensible services and to name things the way the business does.
also_known_as: [Event storm, Big-picture EventStorming, Bounded contexts]
---

A domain model, in the discovery sense, is the shared picture of how the business actually works, built from **domain events**: things that happen which the business cares about, written in the past tense, such as "Order placed" or "Delivery slot reserved". In [event storming](/activities/event-storming), Alberto Brandolini's workshop format, the group sticks orange notes for every event along a long wall in time order, then adds the commands that trigger them, the people involved, the systems that react, and the hot spots where nobody agrees. Clusters of closely related events then suggest **bounded contexts**: areas where a word has one clear meaning and one team can own the logic.

## Why it matters

Business people and developers often use the same words to mean different things. In a grocery business "order" can mean the customer's basket, the pick list in the store or the purchase from a supplier. When that confusion makes it into code, systems become tangled and every change breaks something unexpected. Event storming gets the people who know the business and the people who build the software to agree on a language and a sequence, and the resulting boundaries are a strong input to the [to-be architecture](/outcomes/to-be-architecture).

## What good looks like

- [ ] Events cover the full flow end to end, written in the past tense.
- [ ] Hot spots (disagreements, unknowns, pain) are marked rather than resolved by force.
- [ ] Candidate bounded contexts are drawn and named.
- [ ] A short glossary pins down words that meant different things to different people.
- [ ] Photos of the raw wall are kept alongside the cleaned-up version.

## Example

Part of FreshCart's event storm, grouped into contexts. Orange notes are domain events in time order; the pink note is a hot spot:

```mermaid
flowchart TB
  accTitle: Part of FreshCart's event storm
  accDescr: Domain events grouped into five contexts, slots, ordering, payment, fulfilment and delivery, each read left to right in time order. A hot spot on item substituted asks when a substitution is approved.
  subgraph slots["Slots"]
    direction LR
    s1[Delivery slot viewed]:::event --> s2[Delivery slot reserved]:::event --> s3[Slot reservation expired]:::event
  end
  subgraph ordering["Ordering"]
    direction LR
    o1[Basket created]:::event --> o2[Item added]:::event --> o3[Order placed]:::event --> o4[Order amended]:::event --> o5[Order cancelled]:::event
  end
  subgraph payment["Payment"]
    direction LR
    p1[Payment authorised]:::event --> p2[Payment captured]:::event --> p3[Refund issued]:::event
  end
  subgraph fulfilment["Fulfilment"]
    direction LR
    f1[Pick list generated]:::event --> f2[Item picked]:::event --> f3[Item substituted]:::event --> f4[Order packed]:::event
    f3 -.- hs["<b>Hot spot</b><br/>When is a substitution approved?<br/>Stores say at picking, shoppers expect before"]:::hotspot
  end
  subgraph delivery["Delivery"]
    direction LR
    d1[Van loaded]:::event --> d2[Order out for delivery]:::event --> d3[Order delivered]:::event
    d2 --> d4[Delivery failed]:::pain
  end
  slots ~~~ ordering ~~~ payment ~~~ fulfilment ~~~ delivery
```

Glossary agreed on the wall: an **order** is what the shopper placed; a **pick list** is what the store works from.

The hot spot on substitutions became a key product decision and an early experiment.

## Common mistakes

- **Starting with technical events.** "Database updated" tells you nothing. Stick to what the business would notice.
- **Leaving out the domain experts.** Without store staff and operations people in the room, you only map what developers assume.
- **Polishing too early.** The value is in the messy conversation; tidy it afterwards.
