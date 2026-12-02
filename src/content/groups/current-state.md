---
title: Understand today's systems
question: What exists today, and what holds it back?
order: 5
color: iris
icon: scan-search
---

Very few products start from nothing. Even a new app like FreshCart has to work with the supermarket's stock, loyalty and payment systems, and with the people and pipelines that keep them running. These activities show what you are inheriting and how healthy it is, so the plan, the estimates and the risk list rest on facts rather than hope. They are also how you find the constraints that truly cannot move, such as a vendor contract or a nightly batch job, before those constraints find you in the middle of delivery.

## How to choose

Start with the [as-is architecture](/activities/as-is-architecture) whenever the product touches existing systems. It gives everyone the same picture of what exists and what connects to what, and the other two activities build on it. You do not need an architect to run it, only the people who build and support the systems.

Follow it with a [tech landscape review](/activities/tech-landscape-review) when you will be taking on existing code, infrastructure or a team's way of working. The diagram shows what exists but not whether it can be changed safely or quickly, and that difference is what makes estimates realistic.

Reach for [EventStorming](/activities/event-storming) when the hard part is the business process itself: many departments, many handovers and rules nobody has written down. It explains why the systems look the way they do, and it is the best preparation for drawing new service boundaries in the [to-be architecture](/activities/to-be-architecture). If the pain is mainly in what the customer experiences, the [as-is journey](/activities/as-is-journey) is the better fit.

For a genuinely greenfield product with nothing to inherit, you can skip this group and spend the time on the technical direction instead.

## If you only have an hour

Spend 30 minutes drawing the system context with the tech lead and someone from operations, and mark the pain points in red. Use the remaining time on three questions: how does a one-line change reach production, when did it last break and how did you find out, and who would be missed most if they left tomorrow?
