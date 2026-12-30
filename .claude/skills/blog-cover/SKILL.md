---
name: blog-cover
description: Generates a cover for an article under blog/ (a transparent SVG of paper cut-outs + brush lines + a brand background color). Use when an article has no cover or is about to go live (the user may only say “还差张图”), and to redo or unify existing covers.
argument-hint: "[文章 slug]"
---

# Blog covers

Target article: $ARGUMENTS (when empty, take the article with the newest date in `blog/`, and tell the user which one you picked).

One cover = one visual metaphor sentence + one background color + one recipe file. `npm run cover` renders it in Node; no browser is needed.
The parameters of primitives and motifs follow `tools/covers/README.md`; read it before you start. To see what the motifs look like, run `npm run cover -- --motifs`, then look at `tools/covers/.preview/motifs.png`.

## What this style looks like

The user wants covers that **cannot be told apart** from the claude.com/blog covers. Each of those covers has only two layers: one layer of paper-white cut-out shapes and one layer of ink-black brush lines. Each point below was counted from a dozen or so covers on the reference site; departing from any one of them gives the imitation away:

- **Paper shapes have no outline; ink lines draw something else.** Ink lines draw polylines, connecting lines, arrows, frames and cursors, laid on top of the paper shapes; a paper shape itself is only a silhouette. The only “outline” use is two objects of the same kind stacked offset: one is only an ink outline, the other a paper-white silhouette (`m.bubble`).
- **Paper shapes are cut with scissors.** A few straight edges, corners slightly askew; circles are eight- to eleven-sided polygons with visible facets (`d.cut` / `d.disc`). No torn paper edges.
- **Ink lines are about 20 thick, smooth, with round caps.** Connecting lines, arrows, frames, cursors and similar lines have one thickness across the whole image; the heavy strokes that are part of an object in a motif (a lock shackle, a magnifier handle, a terminal prompt) are one step thicker by design and do not count as inconsistent. Line width is given in canvas pixels, and the scaling of `d.at` does not change it, so you do not need to compensate by hand.
- **Actions are shown by objects and ink lines; never draw hands** (hands assembled by a program look stiff and creepy, and the user has said clearly they do not want them): “click” uses an ink-line cursor (drawn as an outline on the paper, so it does not blur into the paper white), “hand over / release” uses an arrow or a hopping ink line, and “hold / carry” lets the object fill the frame, or stacks a `d.tint` object of the same kind.
- **Connections use black dots.** The nodes of polylines, flows and networks are solid ink dots (`d.link`) or paper-white cut circles (`m.network`), and polylines have hard corners at nodes; arrows are an open `<` (`d.arrow`). Leave space between ink lines: arrow starts, dashed-line starts and cursor tips stay at least one line width from an ink dot; touching, they blur into one blob of ink.
- **No starbursts, no text, no interface details.** Do not draw window dots, code symbols, text lines or numbers; concepts are expressed by geometric shapes and ink-line actions.
- **One large object holds the frame.** Every cover on the reference site has one main object (a projection screen, a book, stairs, a network, bubbles), with a longest side of 650 or more, reaching almost to the canvas edge; other things surround it or lie on it, and do not stand alone across a stretch of empty space. Several small objects scattered across the frame with space between them leave only a pile of fragments when shrunk to card size.
- **The frame is full, but nothing leaves it.** The long side of the main group takes 85–95% of the canvas; lines and paper shapes all end inside the canvas, 10–60 from the edge. On the reference site no line is cut by the canvas edge. In a list card the canvas is surrounded by the background color, and a cut line looks like a rendering error.
- **Leave gaps between paper shapes.** Two paper-white shapes that touch blur into one; leave at least 30 of background color between neighboring paper shapes, or switch one of them to `d.tint` (objects that are joined by nature, such as stairs or a podium, should be drawn as one whole `d.cut` or alternate paper white and tint); an ink-line object laid on a paper shape should not carry its own paper-white base (such as `m.magnifier(d, { lens: false })`).

## Steps

1. **Read the article, find the metaphor.** Read all of `blog/<slug>/index.md`, find the article's core action or tension, then pick one of the compositions below to carry it, and write it as one sentence:
   - Object + ink-line action: a large paper shape (a subscription card, a book, a module) with an ink cursor or arrow on it, or a tint object of the same kind stacked offset
   - Board + ink-line content: a projection screen, an easel or a window with a polyline, a tangle of lines or a prompt drawn on it
   - Geometric shapes + connecting lines / arrows: triangles, squares and cut circles strung together with black-dot lines or arrows (flows, orchestration, migration)
   - Network / chart: paper-white connecting lines + cut-circle nodes, or axes + a polyline
   - Silhouette + action: paper-white stairs + an ink line hopping upward; two bubbles, one solid and one outline, offset
   One image has at most two groups of things (usually “one large object + ink lines on top of it”; a polyline drawn on a board counts as part of the board's group). First be clear what a reader can recognize at a glance in the list, then think about whether it fits the article: a metaphor nobody can recognize is useless however apt it is.
   For an object the motif library does not have, first assemble it in the recipe with `d.cut` / `d.brush` / `d.link`; the second time the same object is needed, promote it to a motif and add it to `lib/motifs.js` (local coordinates centered at (0,0), nominal size 600–750).
   Done when: the one-sentence metaphor and the chosen composition are written down.
2. **Pick the background color.** If the article already has a `swatch` registered in `src/data/posts.js` (redoing a cover), keep it, unless the user asks for a change; a color change also changes the dark/light alternation in the list. A new article goes at the top of the list: all 11 background colors (`src/data/swatches.json`) have already been used, so among the ones whose shade is opposite to the article right next to it, pick the one that appears least often in `src/data/posts.js` and differs from both neighbors. The dark ones are clay / plum / mineral / olive / fig / sky; the light ones are peach / oat / heather / cactus / coral. When the choice is wrong, the rendering in step 4 prints ⚠.
   Done when: one background color is chosen, and you can say why.
3. **Write the recipe.** Copy `tools/covers/recipes/example.js` to `tools/covers/recipes/<slug>.js`, and fill in `swatch`, `seed`, `draw(d, m)`. Draw paper shapes first, ink lines after (what is drawn later lies on top). Place things with `d.at({ x, y, s, rot, flip }, () => ...)`; motifs can be rotated, scaled and mirrored; bring parts that leave the frame back with position and scale, and long lines near the edge can get `trim` on `d.brush`.
4. **Render and look at the image.** Run `npm run cover -- <slug> --preview`: the terminal prints the shape bounds and the number of out-of-bounds points; `tools/covers/.preview/<slug>.png` is the 1000² canvas, and `<slug>-card.png` is how it looks in a list card. Read the canvas image, then run `npm run cover -- --sheet` to see whether it is consistent with the other covers. Check item by item:
   - The object is recognizable at a glance and matches the article's topic
   - The main object's longest side is 650 or more, and no quadrant of the frame is largely empty
   - No hands
   - Paper shapes have no outlines, and there are no starbursts, text or interface details
   - Ink lines all lie on top of paper shapes, and the lines you drew have one thickness
   - The terminal shows “无越界” (no out-of-bounds), and there is no ⚠ at all. Out of bounds, touching the edge, a long side outside 85–95%, two paper shapes less than 25 apart, and a background color that is the same color as its list neighbors or on the same dark/light side as them all print ⚠; the other items need your eyes
   - No paper shapes stick together into one

   If any item fails, change coordinates / scale / seed, render again and look again; go to the next step only when everything passes.
5. **Register.** In the matching entry of `src/data/posts.js`, add `swatch: '<名>'` and `cover: '/img/blog/cover-<slug>.svg'`; add a line to the cover list in `tools/covers/README.md` (slug, background color, file, recipe). When redoing a cover, both places are already registered; if the background color did not change, leave them.
   Done when: `npm run test:covers` passes (it checks that the SVG is the one the recipe renders, the size rules, and that the three registrations agree); for a new article `git status` shows exactly four changes: recipe, SVG, posts.js, README (if you added a motif, one more: `lib/motifs.js`; then rerender with `npm run cover -- --all`, and the test points out which covers changed); for a redone cover, only the recipe and the SVG.

Finally report to the user: the one-sentence metaphor, the composition used, the background color. The user cannot open the preview images on this machine: put `<slug>-card.png` and `sheet.png` with `scp` into the html folder in Windows Documents (`ssh windows`, `C:/Users/Administrator/Documents/html`), and write the file names in the report.

## Environment notes

- The repository's `node_modules` may be empty. When `@resvg/resvg-js` is missing, run `npm i @resvg/resvg-js` on its own in the scratchpad (leave the full dependencies to CI), then render with `NODE_PATH=<scratchpad>/node_modules node tools/covers/render.js <slug> --preview`.
