---
title: Path to production
area: how
summary: A plan for how code will travel from a developer's laptop to real users, covering environments, automated checks, approvals, release approach and monitoring.
recommended_activity: path-to-production
used_by: The delivery team and operations, to set up the pipeline in the first weeks and to release safely and often from then on.
also_known_as: [Deployment pipeline, CI/CD plan, Release and environments plan, Route to live]
---

The path to production describes every step a change goes through before it reaches users: where it is built, which automated tests run, which environments it passes through, who (if anyone) must approve it, how it is released and how the team will know if something breaks. It is drawn in the [path to production](/activities/path-to-production) session as a left-to-right flow. Much of it is CI/CD, short for continuous integration (every change is merged and tested automatically, many times a day) and continuous delivery (every change that passes is ready to release at the push of a button). The [technology health assessment](/outcomes/tech-health-assessment) tells you how far today's process is from that.

## Why it matters

The first release is usually late not because features are unfinished but because getting them live is harder than anyone planned: environments are not ready, a security review takes three weeks, nobody owns the production accounts. Planning the path early lets the team build it in the first sprint, then use it hundreds of times, rather than inventing it in a rush before launch. A good path also makes small, frequent releases possible, which is exactly what the DORA research links to both speed and stability.

## What good looks like

- [ ] Every stage from commit to production is drawn, with how long each takes.
- [ ] Automated checks are named: unit, integration, security, performance, accessibility.
- [ ] Manual approvals are few, justified and owned.
- [ ] A release approach that limits the blast radius, such as feature flags or a phased rollout.
- [ ] Monitoring, alerting and a rollback route are defined before the first release.

## Example

FreshCart's planned path, from a developer's commit to all 42 stores:

```mermaid
flowchart TB
  accTitle: FreshCart's path to production
  accDescr: Every commit is built and unit tested in five minutes, scanned for security and dependency issues, and deployed to a test environment for integration and accessibility tests. Towards release, it goes to staging with anonymised data and a nightly load test, gets product owner approval for release 1 only, and reaches production behind feature flags, rolling out to 2, then 10, then all 42 stores. Monitoring pages on-call if checkout, search latency or error rate breach their targets, and the previous version can be redeployed in under 10 minutes.
  subgraph ci["On every commit"]
    direction LR
    c1["<b>Commit</b>"]:::step --> c2["<b>Build and unit tests</b><br/>5 min"]:::step --> c3["<b>Security and<br/>dependency scan</b>"]:::step --> c4["<b>Deploy to TEST</b><br/>Integration and accessibility<br/>tests, 15 min"]:::step
  end
  subgraph rel["Towards release"]
    direction LR
    r1["<b>Deploy to STAGING</b><br/>Anonymised data, nightly<br/>load test against CFRs"]:::step --> r2{"<b>Product owner<br/>approval</b><br/>release 1 only"}:::goal --> r3["<b>Production</b><br/>Feature flags on<br/>2, then 10, then 42 stores"]:::system --> r4["<b>Monitor</b><br/>Checkout, search latency,<br/>error rate"]:::step
    r4 -.->|target breached| rb["<b>Roll back</b><br/>Redeploy previous version<br/>in under 10 minutes"]:::pain
  end
  ci --> rel
```

The aim agreed with the sponsor was to move from monthly releases to several a week within three months, which the team will track using deployment frequency and lead time.

## Common mistakes

- **Leaving it until the end.** The pipeline should exist before the first feature is finished.
- **Too many manual gates.** Each approval adds days. Replace them with automated checks where you can.
- **Forgetting the data.** Test environments need realistic but safe data; plan how you get it.
- **No plan for failure.** If you cannot roll back quickly, every release becomes a high-stakes event.
