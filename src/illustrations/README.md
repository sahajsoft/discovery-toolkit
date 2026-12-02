# Card illustrations

Every activity has a small drawing on its card, and outcomes reuse the drawing
of the activity that makes them (or have their own in `outcomes/`). A drawing
shows **what the activity produces or what it is about**, so someone can tell
at a glance what the card means: a newspaper front page for the future press
release, a 2×2 of ticks and crosses for is / is not, a backbone of notes sliced
into releases for the story map. A drawing that would fit any card is wrong.

Files are plain SVG, one per id: `activities/<activity-id>.svg` or
`outcomes/<outcome-id>.svg`. The site inlines them at build time.

Outcomes are drawn as ink on plain paper: `outcomeArt()` in
`src/lib/illustrations.ts` turns filled shapes white and the highlighter into a
thin line, so colour always means "activity group" and white paper means
"outcome". Draw outcome files with the same classes and let it do that.

`guide/<name>.svg` holds the larger drawings in the guide (for example
`diverge-converge.svg`), placed by a `[[name]]` marker paragraph that
`src/layouts/Prose.astro` replaces. These use a wider canvas
(`viewBox="0 0 640 290"`) and have no badge corner; everything else below
applies.

## Canvas

- `viewBox="0 0 300 128"`, no `width` or `height`.
- Keep the drawing roughly within x 20–280 and y 6–122. Centre it.
- The bottom-right corner (x > 250, y > 100) sits under the group icon badge;
  keep it free of anything important.
- 10 to 40 shapes. Simple, bold, readable at 260 px wide.

## Colours: use classes, never colours

Never write `fill="#..."` or `stroke="..."`. Use these classes, so one drawing
works on every group colour and in dark mode:

| Class | What it draws |
|---|---|
| `i-ink` | Main outline, 2.5 px, no fill. Arrows, ground lines, frames. |
| `i-thin` | Detail line, 1.5 px, softer. Text lines, rays, hatching. |
| `i-paper` | White shape with an ink outline. Paper, cards, plain notes. |
| `i-note` | Shape filled with the card's group colour, ink outline. The main sticky notes. |
| `i-soft` | A paler group colour, ink outline. Backgrounds, hills, big areas. |
| `i-hl` | Highlighter yellow, no outline. Sun, emphasis, a winning item. |
| `i-pos` / `i-neg` | Green / coral fill with outline. Yes and no, good and bad, keep and drop. |
| `i-dot` | Solid ink fill, no outline. Voting dots, bullet points, eyes. |
| `i-hand` | Handwriting text (Kalam). Use sparingly: 1 to 3 short words, font-size 11–16. |
| `i-dash` | Add to a line to make it dashed: `class="i-ink i-dash"`. |

Combine with `transform="rotate(...)"` to tilt notes a few degrees. A small
`style="stroke-width:2"` is fine for tiny marks such as ticks.

## Style

Flat, friendly, editorial line drawing: thick rounded ink outlines, flat fills,
no gradients, no shadows, no filters, no photos, no faces beyond a simple
circle-and-dots head. Prefer the real object of the activity (the canvas, the
map, the grid, the newspaper) over metaphor, and use a metaphor only when the
activity has no object (a vision as a flag on a hill). Text is only for words
that carry the meaning, like "R1" on a release line or "FreshCart is live!".

Look at `activities/press-release.svg`, `is-is-not.svg`, `product-vision.svg`
and `user-story-map.svg` before drawing a new one.

## Checking

Run `npm run build` and look at `/activities` in `npm run dev`. The build
works without a drawing (the card falls back to a plain pattern), but every
activity should have one.
