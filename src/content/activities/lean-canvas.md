---
title: Lean canvas
group: vision
summary: Sketch the whole business model on one page (problem, customers, solution, value, channels, costs and revenue) to see quickly whether it hangs together and where the biggest guesses are.
sequence: 15
duration: 90
difficulty: medium
people: [sponsor, business, product]
produces: [lean-canvas]
needs: []
alternatives:
  - activity: product-canvas
    when: The business model is already settled, for example an internal product or a replacement, and you need to describe the product rather than test the business.
  - activity: assumption-mapping
    when: You already have a canvas or business case and need to rank which of its guesses are riskiest and plan how to test them.
  - activity: press-release
    when: You want to test whether customers would care before working through costs and revenue.
use_when:
  - You are launching a new product, entering a new market or adding a new revenue stream.
  - The sponsor has a solution in mind but the problem and customer are still vague.
  - You need to show investors or a board the business logic in one page.
skip_when:
  - The product is internal or replaces an existing system with no change to how money is made.
materials:
  - The lean canvas template printed at A1 or larger
  - Sticky notes in two colours (one for evidence, one for assumptions)
  - Any market data, sales figures or interview notes you have
origin: Ash Maurya's Lean Canvas (2010), described in his book Running Lean (2012, third edition 2022). It adapts Alexander Osterwalder's Business Model Canvas to focus on problems, customers and risk for new ventures.
also_known_as: [Lean business model canvas, One-page business plan]
template:
  kind: board
  columns: 10
  caption: Fill it in the circled order, not left to right. Existing alternatives, high-level concept and early adopters go in the lower half of their tall boxes.
  cells:
    - title: Problem
      order: 1
      hint: Top one to three problems. Below, how people solve them today
      span: 2
      rows: 2
    - title: Solution
      order: 4
      hint: Top three features, one per problem
      span: 2
    - title: Unique value proposition
      order: 3
      hint: One clear line on why you are different. Below, a high-level concept
      span: 2
      rows: 2
    - title: Unfair advantage
      order: 9
      hint: What could not easily be copied or bought?
      span: 2
    - title: Customer segments
      order: 2
      hint: Who has the problem? Below, who will try it first
      span: 2
      rows: 2
    - title: Key metrics
      order: 8
      hint: The few numbers that show it is working
      span: 2
    - title: Channels
      order: 5
      hint: How will customers find you?
      span: 2
    - title: Cost structure
      order: 7
      hint: What it costs to build, launch and run
      span: 5
    - title: Revenue streams
      order: 6
      hint: How it makes money, and roughly how much
      span: 5
  source:
    name: Lean Canvas
    author: Ash Maurya (LEANSTACK)
    url: https://leanspark.ai/learn/why-lean-canvas-versus-business-model-canvas/
  downloads:
    - label: Copy Ash Maurya's canvas in Miro
      url: https://miro.com/templates/lean-canvas-tool-template/
      tool: miro
    - label: Use in Confluence
      url: https://www.atlassian.com/software/confluence/templates/lean-canvas
      tool: web
---

A lean canvas is a one-page business plan. Its nine boxes cover who the customer is, what problem they have, how you will solve it, why you are different and how the numbers add up. It is designed for new ventures, where the biggest risk is building something nobody will pay for, so it puts the problem and the customer first and the solution later. Filling it in quickly exposes the weakest box. For FreshCart, the problem and customer boxes may fill easily, while cost structure stalls as soon as someone asks what each delivery van costs per order compared with the average basket.

## How to run it

1. **Start with customer segments and problem.** Who has the problem, and what are their top three problems? Note the existing alternatives: for FreshCart, driving to the store or using a national delivery app.
2. **Name early adopters.** Which slice of customers feels the pain most and will try something new first?
3. **Write the unique value proposition.** One sentence a customer would understand. Add a high-level concept if it helps, such as "the local corner shop, delivered".
4. **Sketch the solution.** Three features at most, one per problem.
5. **Add channels, revenue and costs.** How will customers hear about it, how will it make money (delivery fees, bigger baskets, subscription), and what will it cost to build and run?
6. **Add key metrics and unfair advantage.** Metrics should show whether the business works; the advantage may be blank, and that is honest.
7. **Mark the riskiest boxes.** Use the assumption colour and circle the two or three guesses that would sink the business if wrong.

## What good looks like

Every box has a short, specific entry, guesses are clearly marked, and the group agrees on the two or three assumptions to test first. The canvas is a draft you expect to change, dated so you can compare versions. It is the [lean canvas](/outcomes/lean-canvas) outcome and feeds straight into [assumption mapping](/activities/assumption-mapping).

## Facilitation tips

- Timebox each box to five or ten minutes. The first version should take under an hour.
- Push for numbers in revenue and costs, even rough ones. "About £4 profit per order before delivery" is more useful than "margin".
- Let people leave unfair advantage empty rather than invent one.

## Running it remotely

Put the canvas on a shared whiteboard and work box by box with the whole group, using the step order. Give one minute of silent writing per box before discussing.

## Watch out for

- **Solution first.** If the solution box fills before the problem box, start again from the customer.
- **Treating it as a plan.** It is a set of guesses to test, not a promise.
- **Using it for an internal tool.** If nobody pays and nothing is sold, a [product vision board](/activities/product-canvas) fits better.
