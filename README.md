# Discovery Toolkit

A field guide for planning and running discovery (inception) workshops: which
activity gets you which outcome, what order to run them in, and what the team
should walk out with. It includes a plan builder that turns three questions
into a day-by-day agenda you can share, print or paste into a doc.

Built on Paulo Caroli's *Lean Inception* and the wider practice of discovery
workshops, with a library of verified books, talks and articles.

## Changing the content

Every page is generated from plain text files. You do not need to write code:

- **With Claude:** open this folder in Claude Code and describe the change,
  for example "add an activity called Lightning Decision Jam to the prioritise
  group". `CLAUDE.md` teaches Claude how the content fits together and how to
  check its work.
- **By hand:** see `CONTENT_GUIDE.md` for where things live and what each field
  means. Run `npm run build` to check your change.

## Running locally

Requires Node 22.23 or newer (Node 24 recommended).

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # check everything and produce the site in dist/
```

## Publishing

The site deploys to GitHub Pages automatically when changes reach `main`.
One-time setup: in the GitHub repository, go to **Settings → Pages** and set
**Source** to **GitHub Actions**. The workflow sets the base path from the
repository name, so the site works at `https://<owner>.github.io/<repo>/`.

## Built with

[Astro](https://astro.build) (static site generator),
[Lucide](https://lucide.dev) icons, and the Fraunces, Atkinson Hyperlegible
Next and Kalam typefaces from Google Fonts.
