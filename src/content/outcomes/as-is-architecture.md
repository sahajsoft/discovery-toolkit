---
title: As-is architecture
area: how
summary: A diagram and short description of the systems that exist today, how they connect, who owns them and where they cause problems.
recommended_activity: as-is-architecture
used_by: The tech lead and architects, to design a target architecture that is realistic about what must be integrated, replaced or left alone.
also_known_as: [Current-state architecture, System landscape, Context diagram]
---

The as-is architecture is a picture of the technology the new product will have to live alongside: the existing applications, databases, third-party services and the connections between them. It is drawn in the [as-is architecture](/activities/as-is-architecture) session, usually with the people who run those systems day to day, because the documentation is rarely current. Simon Brown's C4 model gives a useful starting point: a **context diagram**, the highest of C4's four zoom levels, shows the system as one box surrounded by the people and other systems it talks to, and a **container diagram** zooms in to the separate applications and data stores inside it.

## Why it matters

New products almost never start on a blank page. They need customer data from the loyalty system, prices from the merchandising system and stock from the warehouse, and each of those connections carries constraints: a nightly batch, a rate limit, a team with a six-month backlog. Teams that skip this step design a clean target architecture and then discover in delivery that the system it depends on cannot do what they assumed. Drawing today's landscape also feeds the [technology health assessment](/outcomes/tech-health-assessment), which judges how fit each part is for what comes next.

## What good looks like

- [ ] A context diagram showing users, the system and every external dependency.
- [ ] A container view of the parts the new product will touch.
- [ ] Each box names its owning team and its technology.
- [ ] Each line says how data moves (API, file, batch, database link) and how often.
- [ ] Known pain points and single points of failure are marked in red.

## Example

FreshCart's current landscape as a C4 container view. Grey boxes are FreshCart's own systems, dashed boxes belong to someone else, and coral marks the red flags:

```mermaid
flowchart TB
  accTitle: FreshCart's systems today
  accDescr: Shoppers use a mobile app that calls a Java monolith. The monolith reads an Oracle product database refreshed nightly from the merchandising system, calls a payment gateway, and sends stores a nightly CSV of orders to pick from paper lists.
  shopper(["<b>Shopper</b><br/>Orders groceries on their phone"]):::person
  subgraph fc["FreshCart today"]
    app["<b>Mobile app</b><br/>[React Native, agency-built, 2019]"]:::existing
    oms["<b>Online order system</b><br/>[Java monolith, on-premise]<br/>Orders, slots and payment"]:::pain
    db[("<b>Product and price DB</b><br/>[Oracle]")]:::db
    picking["<b>Store picking</b><br/>[Paper lists]"]:::pain
  end
  merch["<b>Merchandising system</b><br/>[Vendor package, Buying team]"]:::external
  pay["<b>Payment gateway</b><br/>[Third party]"]:::external
  shopper --> app
  app -->|REST| oms
  oms -->|direct DB link| db
  merch -->|"nightly batch, 02:00"| db
  oms -->|SOAP| pay
  oms -->|"nightly CSV, printed at 6am"| picking
  linkStyle 3,5 stroke:#e0603a,stroke-width:3px
```

Red flags noted on the wall: stock is only refreshed nightly, so the app sells items that sold out that morning; the monolith has one engineer who understands slot allocation; and the picking hand-off is a CSV file printed at 6am.

## Common mistakes

- **Drawing the documented architecture.** Ask the people who support it; reality usually differs.
- **Too much detail.** You need enough to see constraints, not every class or table.
- **Leaving out ownership.** Knowing which team owns a system tells you how fast it can change.
