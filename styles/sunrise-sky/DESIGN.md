---
name: sunrise-sky
title: Sunrise sky
summary: The page is a sky. Blue fades to peach to white, then falls into night, with clean white cards floating in it.
good-for: friendly apps, wellbeing and family products, launch pages, anything that should feel light and calm
modes: light
source: https://land-book.com/websites/104449-minmin-ai-dictation-and-meeting-notes-for-mac-and-windows
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap
---

# Sunrise sky

## The idea
Scrolling feels like a day passing. The page opens on a morning sky, clears to plain white, drops into deep night for one section, then comes back to morning at the end. Everything else stays simple so the sky does the talking.

- **The background is the decoration.** Full-width skies that always melt into white at the edges, so no section has a hard line.
- **Things float.** White cards and pill buttons with soft blue shadows underneath.

## Colour
- **Ink #1D1D1F** for text. Softer text is the same ink, lighter (#616163).
- **Sunrise** (`--sunrise`): sky blue, pale blue, peach, cream, white. For the top of the page.
- **Nightfall** (`--nightfall`): white, sky, strong blue, navy, near-black. One section per page, white text on the darker half only.
- **Daybreak** (`--daybreak`): a softer sunrise that starts and ends in white. For pricing or a closing section.
- **Tile** (`--tile`): soft blue to cream. For picture tiles.
- **Blue** is for the main button, links and small labels. Labels are #2459D6 on #EAF2FD.
- **Black pill** for the header button and repeated calls to action, so blue stays special.

## Type
- **Inter** for everything. Free on Google Fonts.
- **Weight 500 for headings.** Never bold.
- **Hero:** 80px, line height 1.02, tracking -3.6px. Phones: 41px.
- **Section heading:** 46px, line height 1.08, tracking -1.6px. Phones: 32px.
- **Two-tone heading:** the first half in soft grey, the point in ink. "More than typing. **Built for your whole day.**"
- **Intro line:** 18px, line height 1.5. **Card title:** 15.5px at 500. **Body:** 15 to 16px. **Small print:** 13px.
- Big numbers: 500, about 56px, tracked tight.

## Shape and depth
- Buttons, menus and labels are fully round.
- Picture tiles 24px, cards 20px, question rows 18px, price table 28px, small parts 8 to 12px.
- Outlines are a 1px ring of ink at 6 to 8%, drawn as a shadow, not a border.
- Shadows are blue-tinted, long, soft and tucked under the card: `0 24px 48px -24px`.
- **Night section:** 40px rounded bottom corners. Its cards are white at 6% with a faint white ring.

## Layout
- Content 1296px wide, 72px side padding. 24px on phones.
- Hero is centred: label, heading, one line, two buttons, small print, then the product picture rising out of the sky.
- 150 to 200px of sky above and below content, so the colours have room to fade.
- **Phones:** one column. The sky stays.

## Components
- **Header:** sits straight on the sky. Once you scroll it shrinks into a floating white pill in the middle.
- **Main button:** blue gradient, white text, 48px tall, a thin light line along its top edge and a blue glow below.
- **Second button:** white pill with a soft shadow, same size.
- **Label:** small white or pale blue pill, blue text, sometimes with a dot.
- **Picture tile:** `--tile` background with small white cards floating in it. A grey number and a short title sit below, outside the tile.
- **Stat (night):** centred number with one line under it, in a faint glass card.
- **Price table:** one frosted glass sheet split by thin lines, not separate cards.
- **Question rows:** white, 1px ring, 18px corners, with a round pale blue plus button that turns solid blue when open.
- **Clouds:** two or three thin white outlines, very quiet, with faint dotted wind lines. Never filled in.

## Motion
- Buttons and small things: 150ms.
- Clouds may drift very slowly. The header changes shape softly over 700ms.
- With reduced motion, the clouds and header stay still.

## Avoid
- A sky that stops with a hard edge.
- Two skies in a row without white between them.
- White text over the pale half of the sky, or grey text over strong blue.
- Heavy headings, square corners or grey shadows.
- Copying the source's cloud character. If a project needs a mascot, give it its own.

## Where the values came from
- **Measured:** the sky gradients, tile, ink, button, shadows, corners, type sizes and timings, from the live site at 1440px and 375px. Land-book only shows a picture of it.
- **Judged:** soft text as one flat grey (the site uses see-through ink at 55 to 75%), a slightly deeper flat blue so white text is readable, the chart colours, and the cloud drawings, which are my own.
- **Not seen:** a text input, an error message, or a dark version of the website. The input and the red are my choices.
