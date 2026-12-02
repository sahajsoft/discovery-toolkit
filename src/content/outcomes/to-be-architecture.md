---
title: To-be (target) architecture
area: how
summary: A set of simple diagrams and notes describing how the new product will be built, which systems it will talk to and which technologies it will use.
recommended_activity: to-be-architecture
used_by: The tech lead and developers, to start building with a shared picture of the system, and the sponsor, to understand the cost and risk of the technical approach.
also_known_as: [Target architecture, Solution architecture, Technical vision, Tech stack]
---

The to-be architecture is the team's best current answer to "how will we build this?" It is drawn in the [to-be architecture](/activities/to-be-architecture) session and works best using Simon Brown's C4 model, which describes software at four zoom levels: **context** (the system and its neighbours), **containers** (the separately running apps and data stores), **components** (the main parts inside a container) and **code**. In a discovery you rarely go beyond the first two. The diagrams draw on almost everything that came before: the [as-is architecture](/outcomes/as-is-architecture) for what must be integrated, the [domain model](/outcomes/domain-model) for where to draw boundaries, and the [cross-functional requirements](/outcomes/cross-functional-requirements) for what the system must withstand.

## Why it matters

Without a shared target, each developer carries a slightly different picture in their head, and those differences surface as integration problems months later. A target architecture also makes the estimates and cost model credible: a sponsor can see why the plan includes a new slot service or a cloud migration. Equally important, it records what was deliberately left out, so the team does not over-build. The significant choices behind it are written up separately as [architecture decisions](/outcomes/architecture-decisions).

## What good looks like

- [ ] A context diagram and a container diagram, readable by a non-specialist.
- [ ] Each container names its technology and owning team.
- [ ] Integrations with existing systems are explicit, including what changes in them.
- [ ] The path from today's architecture to the target is sketched, not just the end state.
- [ ] Open questions and planned spikes (short time-boxed experiments) are listed.

## Example

FreshCart's target as a C4 container view. Blue boxes are new, grey ones are kept from today, and dashed boxes belong to someone else:

```mermaid
flowchart TB
  accTitle: FreshCart's target architecture
  accDescr: Shoppers and store pickers use their own apps, which call an API gateway. The gateway routes to a new slot service with its own Postgres database, the slimmed existing order service, and a new catalogue service fed by merchandising events. Services publish events on a managed Kafka bus. Everything runs on AWS across two availability zones.
  shopper(["<b>Shopper</b>"]):::person
  picker(["<b>Store picker</b>"]):::person
  subgraph aws["FreshCart on AWS, two availability zones"]
    sapp["<b>Shopper app</b><br/>[React Native]"]:::system
    papp["<b>Picker app</b><br/>[Android handset]"]:::system
    gw["<b>API gateway</b>"]:::system
    slot["<b>Slot service</b><br/>[Kotlin, new]<br/>Capacity per store per hour"]:::system
    slotdb[("<b>Slot DB</b><br/>[Postgres]")]:::db
    order["<b>Order service</b><br/>[Existing monolith, slimmed]<br/>Payment and order history"]:::existing
    cat["<b>Catalogue service</b><br/>[New]<br/>Stock updated every 5 minutes"]:::system
    bus{{"<b>Event bus</b><br/>[Managed Kafka]<br/>Order placed, Item substituted"}}:::system
  end
  merch["<b>Merchandising system</b><br/>[Prices and products]"]:::external
  pay["<b>Payment provider</b>"]:::external
  courier["<b>Courier API</b>"]:::external
  shopper --> sapp
  picker --> papp
  sapp --> gw
  papp --> gw
  gw --> slot
  gw --> order
  gw --> cat
  slot --> slotdb
  merch -->|product and price events| cat
  order --> pay
  order -->|publishes| bus
  slot -->|publishes| bus
  bus -->|delivery requests| courier
```

The team chose to strangle the monolith gradually, moving slot allocation out first, rather than rewrite it: the [technology health assessment](/outcomes/tech-health-assessment) showed the payment code was stable and well understood.

## Common mistakes

- **Boxes with no labels on the lines.** An arrow that does not say what flows and how is a guess.
- **Designing the end state only.** Show the steps from here to there.
- **Treating it as final.** It is a starting hypothesis; revisit it after the first spikes.
