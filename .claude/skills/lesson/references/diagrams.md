# Figure rules

In Academy lessons, mechanisms are taught mainly through figures: Sampling contrasts two options with two sequence diagrams of the same layout, Roots uses a scenario figure of a chat interface plus a file tree to let the reader “see” the problem, the API course draws the same round-trip figure first as an abstract version and then as the concrete weather version, and the Claude Code course first explains the agent loop in numbered steps and then restates it with a loop figure. 1–4 figures per lesson, concentrated in the few sections that explain the problem and the mechanism.

## What Academy figures look like

- **Canvas 768 wide, 432 high (16:9) or 480 (8:5)** (when using diagram-design; academy-diagram-design's canvas is 1920 wide, and that skill's rules apply). On the page, figures scale to the body column width: on a 1280-wide screen the left sidebar and the TOC are both shown, the body column is about 702px, and text shrinks to about 0.91×, so the smallest text in a figure is 12px, never smaller.
- **Figure frame as Academy has it.** `Diagram` and `MessageFlow` are both drawn on a light paper canvas (`--th-dg-canvas`), with no border, filling the column width; the name (`t-name`) and participant names use a serif font. The components handle this; the SVG only handles the content.
- **Few elements, lots of whitespace.** At least 40px of margin all around, no more than eight main elements, and no label in a figure longer than ten characters (exact words in a bubble are not labels, at most two lines); explanations go in the body.
- **One focus.** The whole figure has only one place with the accent color: in an option-contrast figure it is the `n-option` option label at the bottom (solid terracotta background, ink-colored serif text, like Academy's “Option #1” box); in a scenario figure it is one `s-leader` curve plus the `s-hl` boxes at its two ends; in a structure figure it is one `n-focal` conclusion box. Other connecting lines use the plain `arrow`.
- **Draw real content.** Cards, panels and bubbles hold real things: product names and prices, file names, lines of code, a customer's exact words, taken from the code and the data. Do not draw placeholders such as gray blocks or thumbnails; in Academy's Roots figure the file tree has real file names.
- **Scenario first, then structure.** The “问题” (problem) section prefers a scenario figure, letting the reader see what the customer said and what the system side looks like; the “原理” (how it works) section then draws a structure figure or a sequence diagram.

## Common figures

| Figure | Where it is used | How to draw it |
| ---- | ---- | ---- |
| Option contrast (Sampling) | Two options laid out in “X 解决的问题” (the problem X solves) | Two variants (`名字Option1`, `名字Option2`; the registry accepts only alphanumeric camelCase names), with exactly the same layout and participant positions, changing only the one place that differs; at the bottom one `n-option` label says “选项 1：……” (Option 1: …). Each figure is followed by a paragraph “**选项 N：**” (Option N:). |
| Scenario figure (Roots) | Letting the reader see where the problem happens | On the left the interface (`s-window` plus bubbles), on the right the system side (product catalog, backend, an `s-panel` terminal); one `s-leader` connects the key word in the conversation to that thing on the right. Start from [`assets/scene-template.svg`](../assets/scene-template.svg). |
| Progressive figure sequence (State and StreamableHTTP) | A structure growing more complex step by step | Several variants (`名字1`, `名字2` …), each adding only one element to the one before; in the body, each one is preceded by a sentence ending in a colon and followed by a sentence saying what was added. |
| Sequence diagram (StreamableHTTP in depth) | Messages going back and forth between several parties | When only the round trips matter, use `MessageFlow`; when it must be drawn together with structure, draw the sequence diagram with the chosen figure skill (diagram-design's sequence type, or academy's sequence-diagram parts). |
| Code annotation figure (the MCP state lesson, API《工具模式》 (Tool schemas)) | Only two or three lines in a piece of code matter | Put a few lines of code (`t-panel`) in an `s-panel`, frame the key line with `s-hl`, and connect the explanation beside it with an `s-leader`. |
| Abstract first, then concrete (API《工具使用简介》 (Introduction to tool use)) | A mechanism shown first in its general shape, then in this lesson's scenario | Two variants with exactly the same layout; the second only swaps the labels for the concrete scenario; each figure is followed by the same set of numbered steps. |
| With / without (API《智能体与工具》 (Agents and tools)) | Explaining a design principle | Left and right columns with the same cells, one listing the things “有” (with), the other the things “没有” (without), and the unwanted column faded with `s-dim`. When the consequences matter, draw two scenario figures with the same layout, with the condition in the `n-option` label at the bottom (“只写类型” (type only), “写明用法” (usage spelled out)), not “选项 N” (Option N). |
| Skeleton figure (Claude Code《工作原理》 (How it works)) | How a system works as a whole | The main axis runs left to right, human intervention joins the container from below, and loops are drawn as polylines below the main axis (in diagram-design, the flow or loop type). |

## Drawing

- **Which skill draws follows what the user says each time.** When the user names academy-diagram-design (“像 Academy / MCP 课幻灯片那样”, like Academy / like the MCP course slides), draw by that skill and output WebP, skipping the three steps of “Into the blog” below; when the user names diagram-design, or says the figure should change color with the dark/light theme, follow the process here. When the user has not said, ask first; do not decide yourself: the two kinds of figure look very different on the page, and the user wants something different each time.
- **Structure figures, flowcharts, sequence diagrams**, when drawn with diagram-design: choosing the type, layout, connections, spacing, complexity limits and self-checks all follow that skill. First generate its standalone HTML draft, run the skill's own `skills/diagram-design/scripts/self_check.py` and `scripts/verify-geometry.py` of the diagram-design repository (on this machine the git clone `~/home/vendor/diagram-design/`), and continue only when both pass. Use the 768 width above.
- **Scenario figures and code annotation figures** are not drawn by diagram-design; start from `assets/scene-template.svg` and write the SVG by hand: coordinates on a 4px grid, at least 16px padding inside bubbles and cards, and Chinese width estimated at 1em per character (14px in bubbles, 12px elsewhere).
- **Look at every figure when done.** `python3 .claude/skills/lesson/scripts/preview_diagrams.py <variant> ... --shot` renders dark and light versions with the blog tokens; with enough memory it takes PNG screenshots (look at them with Read), otherwise it gives HTML. Lint also checks whether each piece of text overflows its box.
- diagram-design's `verify-geometry.py` only recognizes a `<rect>` written in the order `x y width height`; one in a different order is silently skipped, so use this order when writing by hand.

## Into the blog

Below are the steps for bringing in figures drawn with diagram-design. Academy figures are saved as WebP by that skill's own step 4, and embedded in the lesson with `![一句话](image/<课文名>/<figure name>.webp)`.

1. **Into the repository.** Put the `<svg>` in `src/data/diagrams/<name>.js` (`export default` a template string) and register it in `index.js` in the same directory. The SVG has only class names, no colors, font sizes or fonts; the list of class names (structure figures' `n-*` and `t-*`, scenario parts `s-*`) is in the “Diagram 的类名” (Diagram class names) section of `src/components/README.md`, and the color mapping is in `src/components/Diagram/styles.module.css`; dark and light colors switch with the blog tokens.
2. **Accessibility.** The `<svg>` carries `role="img"` and `aria-labelledby`, and every id is prefixed with this figure's file name; `<desc>` is one whole sentence “这张图说明……” (this figure shows …).
3. **Embedding.** In the lesson, write `<Diagram variant="名字" />`. `npm run test:diagrams` checks items 1 and 2.

## Figures and body text

- Before a figure, one lead-in sentence ending in a colon; every element in the figure has a matching sentence in the body.
- No caption under the figure; what needs explaining goes in the one or two sentences after it.
