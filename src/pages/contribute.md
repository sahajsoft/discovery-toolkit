---
layout: ../layouts/Prose.astro
title: Suggest or edit content
description: How to add an activity, fix a mistake or suggest an improvement to Discovery Toolkit.
lede: This site is maintained by the people who run discoveries. If something is missing, unclear or wrong, you can fix it, usually without writing any code.
---

Every page on this site is generated from plain text files in the project's [repository on GitHub](https://github.com/sahajsoft/discovery-toolkit): one Markdown file per activity, one per outcome, one per sample plan, and a few YAML lists for the glossary, learning resources and plan-builder presets. Changing the site means changing those files, and the build checks your work so a typo cannot break a page.

## The easiest way: ask Claude

Open the repository in Claude Code (or any Claude with access to the files) and describe what you want in plain words. The repository includes instructions that teach Claude how the content fits together, so requests like these work as written:

- "Add an activity called Lightning Decision Jam to the prioritise group."
- "The trade-off sliders page should mention that budget is often the hidden fixed slider."
- "Add Marty Cagan's *Transformed* to the learning resources."
- "Create a sample plan for a three-day data platform discovery."

Claude will edit the right files, run the build to check nothing is broken, and show you the changes before you publish them.

## Doing it by hand

If you prefer to edit files yourself, the content guide in the repository (`CONTENT_GUIDE.md`) describes every field and the sections each page needs. You can edit directly on GitHub: open the file, click the pencil icon, make your change and propose it as a pull request. The site rebuilds and publishes automatically when the change is merged.

## Suggesting without editing

Not ready to edit? [Open an issue](https://github.com/sahajsoft/discovery-toolkit/issues) on the [repository](https://github.com/sahajsoft/discovery-toolkit) describing what is missing or wrong. A short note like "the estimation page should cover #NoEstimates" is enough to get it on someone's list.
