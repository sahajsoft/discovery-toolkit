---
title: Stakeholder interviews
group: kick-off
summary: Talk one to one with the people who sponsor, fund, run or depend on the product before the workshop, so you arrive knowing what each of them wants, fears and will not say in a group.
sequence: 2
duration: 45
difficulty: medium
people: [sponsor, business, product]
produces: [research-insights, stakeholder-map]
needs: []
alternatives:
  - activity: user-interviews
    when: You need to understand how end customers behave today, rather than what the organisation expects from the product.
  - activity: hopes-and-fears
    when: You cannot get one-to-one time before the workshop and need expectations on the table in the first hour instead.
  - activity: stakeholder-map
    when: You already know what people want and the open question is who has the power to help or block the work.
use_when:
  - You are new to the client or the domain and do not yet know who really decides.
  - You suspect stakeholders want different things but will not say so in front of each other.
  - The workshop agenda depends on knowing where the real disagreements are.
skip_when:
  - You already work closely with every key stakeholder and know their positions well.
  - The workshop is next week and nobody is free; run hopes and fears on day one instead.
materials:
  - A one-page interview guide with six to eight open questions
  - A notes template so every interview is captured the same way
  - A second person to take notes, or permission to record
  - A shared folder where notes are stored and later synthesised
origin: Long-standing consulting and product practice. The questioning style borrows from Rob Fitzpatrick's The Mom Test (2013), which teaches asking about past behaviour rather than opinions, and from Steve Portigal's Interviewing Users (2013).
also_known_as: [Stakeholder discovery interviews, Pre-inception interviews]
prework: true
template:
  kind: table
  caption: Ask from the first two columns, then fill in the third the same day, keeping direct quotes. Always finish with "Who else should I talk to?"
  headers: ["Topic", "Question to ask", "What we heard (Tom Reyes, store ops lead)"]
  rows:
    - ["Role and stake", "What do you look after, and what changes for you if this works?", "Runs picking and staffing across all 42 stores"]
    - ["Success", "A year from now, what would tell you this worked?", "\"Online orders picked without slowing the tills on a Saturday\""]
    - ["History and constraints", "What has been tried before, and what stopped it?", "Click-and-collect pilot ended because stores were never asked"]
    - ["Worries", "What worries you most about it?", "Changing how stores pick just before the Christmas peak"]
  source:
    name: Stakeholder Interviews 101
    author: Nielsen Norman Group
    url: https://www.nngroup.com/articles/stakeholder-interviews/
---

A stakeholder interview is a 30 to 45 minute private conversation with someone who has a stake in the product: the sponsor, a head of operations, the person who runs the call centre, the architect who will have to support it. You hold these before the workshop because people say different things alone than they do in a room with their boss. A store manager at FreshCart might happily tell you that last year's click-and-collect pilot failed because nobody asked the stores, but they will never say it in front of the director who launched it. Hearing that in advance lets you design the workshop around the real tensions instead of discovering them on day three.

## How to run it

1. **List who to talk to.** Start with the sponsor and ask them for five to eight names across business, operations, technology and anyone who will be affected. Ask each interviewee who else you should meet.
2. **Write a short guide.** Six to eight open questions are plenty. Good ones: "What would make this a success for you a year from now?", "What has been tried before?", "What worries you about it?", "Who could stop this?"
3. **Ask about the past, not the hypothetical.** "Tell me about the last time an order went wrong" gets you facts. "Would customers like same-day delivery?" gets you polite guesses.
4. **Listen more than you talk.** Aim for them speaking 80 percent of the time. Silence after an answer often brings the most useful sentence.
5. **Write up each interview the same day** on the notes template, keeping direct quotes.
6. **Synthesise across interviews.** Group what you heard into themes, agreements and conflicts, and note who has power over which decisions. That becomes the first draft of the [stakeholder map](/outcomes/stakeholder-map) and the agenda for the [kickoff](/activities/kickoff).

## What good looks like

You can name each stakeholder's definition of success, their biggest worry and where they disagree with each other. You have a short list of themes to raise in the workshop, a draft stakeholder map, and nobody in the room says something on day one that surprises you completely.

## Facilitation tips

- Promise confidentiality for who said what, and keep the promise. Report themes, not names.
- Interview in pairs where you can: one asks, one writes.
- End every interview with "Is there anything I should have asked but didn't?"

## Running it remotely

Video calls work well for these, often better than in person because people talk from their own desk. Keep cameras on, share nothing on screen, and ask before recording.

## Watch out for

- **Selling instead of listening.** If you are explaining your ideas, you are not learning theirs.
- **Only talking to senior people.** The people who do the work day to day often know why things fail.
- **Treating opinions as facts.** One loud stakeholder's view is a hypothesis until others back it up.
