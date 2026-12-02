---
title: Future press release
group: vision
summary: Write the press release and customer questions for launch day before anything is built, so the group agrees what the product does for customers and why they would care.
sequence: 11
duration: 75
difficulty: medium
people: [sponsor, business, product, ux]
produces: [product-vision]
needs: []
alternatives:
  - activity: product-vision
    when: You need a short, agreed sentence quickly, or the group is too large to co-write a page of text.
  - activity: product-canvas
    when: You need a structured one-page summary of users, needs and business goals rather than a customer-facing story.
use_when:
  - The vision is vague, technical or written from the company's point of view rather than the customer's.
  - You want to test whether the product is exciting enough to be worth building.
  - Stakeholders need a concrete picture of the finished product to align around.
skip_when:
  - The product is an internal replacement with no change in what customers experience; a press release will feel forced.
  - Nobody in the room can write fluently and you have no time to help them.
materials:
  - The press release template printed or in a shared document
  - Laptops or large paper for each small group
  - A timer
  - A few real press releases from the industry as examples
origin: Amazon's Working Backwards practice, described by Colin Bryar and Bill Carr in Working Backwards (2021). Amazon writes a one-page press release plus FAQ (the PR/FAQ) before approving new products.
also_known_as: [Working backwards, PR/FAQ, Press release from the future]
template:
  kind: board
  columns: 3
  caption: Keep the release to one page. The FAQ can run longer and is where the hard questions live.
  cells:
    - title: Heading
      hint: Product name and what it does for whom, in one line
      span: 2
    - title: External FAQ
      hint: What customers and the press will ask, such as price and where it works
      rows: 3
    - title: Subheading
      hint: Who it is for and what they gain, in one sentence
      span: 2
    - title: Summary paragraph
      hint: Where, when, what it is and the main benefit
      span: 2
    - title: Problem paragraph
      hint: The customer's pain today, in their words
    - title: Solution paragraph
      hint: How the product makes that pain go away
    - title: Internal FAQ
      hint: Hard questions on costs, risks, dependencies and why it could fail
      rows: 3
    - title: Leader quote
      hint: Someone from the company on why they built it
    - title: Customer quote
      hint: A believable customer describing what changed for them
    - title: Getting started
      hint: How easy it is to start, and where
      span: 2
  source:
    name: Working Backwards PR/FAQ
    author: Colin Bryar and Bill Carr
    url: https://workingbackwards.com/resources/working-backwards-pr-faq/
  downloads:
    - label: Copy Colin Bryar's PR/FAQ template
      url: https://docs.superhuman.com/@colin-bryar/working-backwards-how-write-an-amazon-pr-faq
      tool: web
---

A future press release asks the group to imagine launch day and write the announcement. It sounds like a marketing exercise, but its real power is that it forces you to describe the product from the customer's side, in plain language, before anyone talks about architecture or features. If the release is dull, the product probably is too, and that is much cheaper to discover now. Amazon uses this as its standard way to approve new products: no press release, no project. For FreshCart, a headline might be "FreshCart brings your local store to your door in two hours, at shelf prices", and the internal FAQ would have to answer how stores will pick orders without slowing down the tills.

## How to run it

1. **Show an example.** Read a real short press release aloud and point out the parts: heading, subheading, summary, problem, solution, quotes and how to get started.
2. **Split into groups of three or four** and give each the template. Mixing roles helps; a developer will spot claims that are not credible.
3. **Write the release in 30 minutes.** Insist on customer language. "Order by 10am, get it by noon" beats "optimised fulfilment flow".
4. **Write the FAQ in 15 minutes.** The external FAQ covers what customers and the press will ask; the internal FAQ covers what your CFO, store managers and engineers will ask. Encourage uncomfortable questions.
5. **Read each release aloud** and ask the room: would a customer care? What is believable? What is missing?
6. **Merge the best parts** into one release and record the open questions from the FAQs as risks or assumptions.

## What good looks like

One page that a customer could understand, with a clear problem, a specific benefit and a believable quote. The FAQ names real tensions (cost, operations, what is out of scope) instead of hiding them. The sponsor reads it and says "yes, that is what we are building". It feeds the [product vision](/outcomes/product-vision) and often gives you the elevator pitch for free.

## Facilitation tips

- Ban internal jargon and feature lists from the release. They belong in the FAQ, if anywhere.
- Ask "So what?" after every claim until it reaches a real customer benefit.
- Carry the hardest internal FAQ questions into [assumption mapping](/activities/assumption-mapping).

## Running it remotely

Give each group a shared document with the template and a breakout room. Bring everyone back and let each group screen-share and read aloud. Use comments for reactions rather than interrupting.

## Watch out for

- **Hype.** "Revolutionary" and "game-changing" hide the absence of a real benefit.
- **Skipping the FAQ.** The release is the easy part; the FAQ is where the thinking happens.
- **Treating it as a commitment to market.** It is a thinking tool, not copy for the website.
