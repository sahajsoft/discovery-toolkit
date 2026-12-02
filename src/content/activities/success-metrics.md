---
title: Success metrics
group: goals
summary: Turn each product goal into numbers you can track, with a north star, early signals and a baseline and target for each, so the team knows whether the product is working.
sequence: 22
duration: 60
difficulty: medium
people: [sponsor, business, product, tech]
produces: [success-metrics]
needs: []
alternatives:
  - activity: product-goals
    when: There are no agreed goals yet; measuring before you know what you want leads to tracking whatever is easy.
  - activity: impact-mapping
    when: You know the target number but not which people's behaviour would move it, or which features would change that behaviour.
use_when:
  - Goals are agreed but sound like wishes ("delight customers") with no way to check them.
  - The sponsor will judge the MVP and needs to know in advance what success looks like.
  - You want to decide what data the product must capture from day one.
skip_when:
  - It is a short technical discovery where success is a working system rather than a change in behaviour.
materials:
  - The metrics template on a wall or whiteboard
  - The agreed product goals
  - Any current figures (sales, traffic, call volumes) to use as baselines
  - Sticky notes and markers
origin: Objectives and key results (OKRs), from Andy Grove at Intel and popularised by John Doerr's Measure What Matters (2018). The north star metric comes from growth practice associated with Sean Ellis and Amplitude's North Star Playbook. The leading and lagging distinction comes from performance management.
also_known_as: [OKRs, KPIs, North star metric, Measures of success]
template:
  kind: table
  caption: Write the north star metric above the table, then give each goal one lagging and one or two leading metrics.
  headers: [Goal, Signal, Metric, Leading or lagging, Baseline, Target and date]
  rows:
    - [Make online the easiest way to do the weekly shop, Families come back for their next shop, Second order within 14 days, Leading, "Unknown: track from launch", 40% within three months of launch]
    - ["", More of the weekly shop moves online, Online share of weekly baskets, Lagging, 8%, 15% by the following Christmas]
    - [Halve the phone orders stores pick by hand, Phone customers switch to the app, Phone orders per store per week, Lagging, "Find out: count for two weeks", Half the baseline within six months]
  source:
    name: Goals, Signals, Metrics (from the HEART framework)
    author: Kerry Rodden, Hilary Hutchinson and Xin Fu, Google
    url: https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/
---

Success metrics turn goals into numbers you can watch. Without them, a team can ship an MVP, see some activity and still not know whether it worked, so the decision about what to do next comes down to opinion. With them, everyone has agreed in advance what "working" means. The trick is to pick measures at two speeds. A lagging measure, such as FreshCart's share of weekly shops done online, proves the goal was met but takes months to move. A leading measure, such as the share of customers who place a second order within 14 days, moves within weeks and tells you early whether you are heading the right way.

## How to run it

1. **Put the goals down the left of the table,** from [product goals](/activities/product-goals).
2. **Ask "how would we know?" for each goal.** The answer is a signal, a change you could see. Write it, then candidate metrics, on stickies. Expect many, and expect some to be easy to count but meaningless.
3. **Pick one lagging and one or two leading measures per goal.** Lagging measures prove the outcome; leading ones predict it and are things the team can act on.
4. **Set a baseline and target.** Write today's figure if you know it, or an action to find it. Then a target and a date: "Repeat orders within 14 days, from unknown to 40 percent within three months of launch."
5. **Choose a north star.** Ask which single number best captures customers getting real value. For FreshCart it might be "weekly orders delivered on time and complete". Everything else should help explain it.
6. **Note what data you need** so the product captures it from the first release.

## What good looks like

Each goal has at most three measures, at least one of which the team can influence within weeks. Every measure has a baseline (or a plan to get one), a target and a date. The north star is understood by everyone and is not a vanity number. The result is the [success metrics](/outcomes/success-metrics) outcome, which the [MVP definition](/outcomes/mvp-definition) uses to say how the MVP will be judged.

## Facilitation tips

- Ban vanity metrics such as downloads or page views unless they truly predict the goal. Ask "if this doubled, would the business be better off?"
- If you write OKRs, keep the objective qualitative and put the numbers in the key results.
- Pair a growth measure with a guard measure, so speed does not come at the cost of quality ("orders up, but complaints stay below two percent").

## Running it remotely

Use a shared table with one row per goal. Ask people to add candidate measures silently for five minutes, then vote on the best leading and lagging measure for each row.

## Watch out for

- **Measuring output, not outcome.** "Features shipped" tells you nothing about whether customers care.
- **No baseline.** A target without a starting point cannot be judged.
- **Too many metrics.** If the dashboard has thirty numbers, nobody watches any of them.
