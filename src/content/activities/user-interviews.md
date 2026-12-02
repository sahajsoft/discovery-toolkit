---
title: User interviews
group: users
summary: Talk one to one with the people who will use the product, about what they actually did recently, so the workshop argues from evidence instead of opinion.
sequence: 3
duration: 60
difficulty: medium
people: [ux, product, users]
produces: [research-insights]
needs: []
prework: true
alternatives:
  - activity: stakeholder-interviews
    when: You need the view of the people who fund, run or sell the product rather than the people who use it day to day.
  - activity: empathy-map
    when: There is no time to recruit users before the workshop, so the team pools what it already knows and clearly flags the guesses.
use_when:
  - Nobody on the team has spoken to a real user in the last few months.
  - The team's picture of its users comes second-hand, from sales, managers or analytics alone.
  - You are building for a new kind of user or a new market.
  - Personas and journeys later in the workshop need evidence behind them.
skip_when:
  - Recent research (from the last six months) already answers the questions you have.
  - It is an internal tool and its handful of users can simply join the workshop.
materials:
  - An interview guide of six to eight open, story-based questions
  - A consent form or script, and a recorder if people agree
  - A recruitment list and a small thank-you (a voucher works)
  - One snapshot sheet per interview, using the template below
origin: "Rob Fitzpatrick's The Mom Test (2013) for asking about past behaviour, not opinions; Teresa Torres' Continuous Discovery Habits (2021) for story-based interviews and the interview snapshot; contextual inquiry from Hugh Beyer and Karen Holtzblatt's Contextual Design (1998)."
also_known_as: [Customer interviews, User research, Contextual inquiry, Discovery interviews]
template:
  kind: board
  columns: 3
  caption: One snapshot per interview, filled in within the hour while memory is fresh.
  cells:
    - title: Name and photo
      hint: Who they are, with a photo or a quick sketch
      rows: 2
    - title: Memorable quote
      hint: The sentence that brings their story back
      span: 2
    - title: Insights
      hint: Things worth remembering, even if not actionable yet
      rows: 2
    - title: Opportunities
      hint: Needs, pains and wishes, in their own words
      rows: 2
    - title: Quick facts
      hint: Context such as how often they shop, and where
    - title: Experience map
      hint: Draw the story they told, one moment per sticky
      span: 3
      rows: 2
  source:
    name: Interview snapshot
    author: Teresa Torres, Product Talk
    url: https://www.producttalk.org/interview-snapshot/
  downloads:
    - label: Interview snapshot by Product Talk
      url: https://miro.com/templates/interview-snapshot-template/
      tool: miro
    - label: Interview snapshot in PowerPoint, from Product Talk
      url: https://www.producttalk.org/content/files/2025/08/interview_snapshot_template.pptx
      tool: web
---

User interviews are one-to-one conversations with the people who will use the product, held before the workshop so the room can argue from evidence rather than opinion. They work because people are poor at predicting what they would do but good at describing what they did last time. Ask a shopper whether they would use a grocery app and they will say yes to be polite. Ask them to walk you through their last big shop and you hear about the forgotten list, the substituted milk and the forty-minute queue, which is material you can actually design from.

## How to run it

1. **Decide what you need to learn.** Write three to five questions the team cannot answer today, such as "How do families decide when to do the big shop?" These are your learning goals, not the questions you will ask.
2. **Recruit five to eight people** across the user types you suspect matter. For FreshCart that might be weekly family shoppers, older customers who phone the store, and the staff who pick orders. Five per type usually shows the main patterns.
3. **Write a short guide built on stories.** Open with "Tell me about the last time you…" and follow with "What happened next?", "What was hard about that?" and "What did you do about it?". Leave out questions about the future and about your idea.
4. **Interview in pairs.** One person asks, the other writes notes, word for word where possible. Record only with permission.
5. **Fill in a snapshot straight after**, using the template below. Ten minutes now saves an hour of rereading notes later.
6. **Synthesise across interviews.** Put every opportunity and insight from the snapshots on a sticky, cluster them on a wall and name each cluster. Something you heard from three or more people is a finding; one vivid story is a lead worth checking.

## What good looks like

You arrive at the workshop with a page of findings, each backed by named interviews and a quote, and at least one surprise that changed somebody's mind. These become the [research insights](/outcomes/research-insights) that feed [personas](/activities/personas) and the [as-is journey](/activities/as-is-journey).

## Facilitation tips

- Follow the Mom Test rule: talk about their life, not your idea, and ask for specific past events rather than generalities or hypotheticals.
- Silence is a tool. Count to five before filling a pause; the useful detail often arrives then.
- When someone says "I always" or "I never", ask about the last time it happened.
- Invite developers and stakeholders to take notes. Hearing one user struggle does more than any slide.

## Running it remotely

Video calls work well. Ask the person to share their screen and show you how they shop online today, which gets you close to the contextual inquiry ideal of watching people in their own setting. Keep one shared document per interview for the note-taker, and synthesise on a digital whiteboard.

## Watch out for

- **Pitching.** The moment you describe your solution, you get compliments instead of facts.
- **Only friendly users.** Interviewing your most loyal customers hides why others left.
- **Leading questions.** "Wouldn't it be easier if…" always gets a yes.
- **Findings that stay in a drawer.** Book the synthesis session before the first interview.
