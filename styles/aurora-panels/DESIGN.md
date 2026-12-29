---
name: aurora-panels
title: Aurora panels
summary: Calm white panels with huge rounded corners on pale grey, broken up by glowing blue, cyan and lilac light.
good-for: AI tools, software landing pages, dashboards and agency sites
modes: light
source: https://land-book.com/websites/105029-lighter-webflow-html-website-template
captured: 2026-12-29
fonts: https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap
---

# Aurora panels

## The idea
The page is a stack of big, soft tiles with a thin grey gap between them. Most tiles are plain white and quiet. Every few tiles, one glows like the northern lights. The quiet makes the glow feel special.

- **Everything lives in a panel.** Each section is its own rounded tile, almost the full width of the screen.
- **Colour is light, not paint.** Buttons, text and outlines stay black, white and grey. Colour comes from the glow.

## Colour
- **Pale grey #F4F4F5** shows between panels. **White** is the panel. **Near-black #09090B** is text and the main button.
- **Greys:** #52525C for body copy, #E4E4E7 for outlines, #D4D4D8 for input outlines.
- **Blue #2559ED** is the one flat accent: focus rings, a thin progress line, a key chart line. Never a big fill.
- **Aurora:** `--aurora` runs through lilac, cyan, deep blue, indigo and night. Use it on about one panel in four, with white text over the dark parts only.
- **Small bright pills** (violet to blue) for a discount or a change in a number.

## Type
- **Satoshi** for everything. Free from Fontshare, not on Google Fonts.
- **Weight 500 for headings.** Size does the work, not boldness.
- **Hero:** 96px, line height 1, tracking -3.2px, with a black to grey fade from top to bottom. Phones: 44px.
- **Section heading:** 64px, line height 1.25, tracking -3.2px. Phones: 38px.
- **Card title:** 24px, tracking -0.72px. **Price or number:** 32px.
- **Body:** 16px, line height 1.25, in #52525C. Small text 14px.
- Bold (700) only for questions, tabs and small labels.

## Shape and depth
- **Panels:** 48px corners. 20px on phones.
- **Cards:** 24px corners, 1px #E4E4E7 outline, no shadow. A tile inside a card: 16px.
- **Buttons, menus, rows and tags for prices:** fully round.
- **Section tags:** 8px corners with a soft shadow, so they float.
- **The black button is the only heavy object.** It has a lighter top, a solid 3px base and a soft shadow, like a real key.
- **Glass:** white at 60% with a strong blur, only over the aurora.

## Layout
- Panels sit 8px from the screen edges, with a 24px gap between them. Widest panel 1424px, content 1200px.
- Panel padding: 100px top and bottom. Phones: 60px.
- Hero is centred. Later sections put the heading left and the detail right.
- White panels can carry a very faint dot grid. The hero adds pale rings behind the tag.
- **Phones:** same panels, one column, menu behind an icon.

## Components
- **Header:** logo left, links in a white pill in the middle, black button right. It sits on the grey, not in a panel.
- **Section tag:** white, small black dot, two or three words, above every heading.
- **Picture in the headline:** one or two small rounded pictures sitting inside the hero line, like a word.
- **Main button:** black key, white 500 text, 14px 24px padding, about 52px tall.
- **Second button:** white, 1px outline, no shadow.
- **Row list:** each service or question is its own full-round outlined row. The outline turns black on hover.
- **Stacked glass:** a main card with one or two paler copies peeking out behind it. Only on an aurora panel.
- **Price card:** outlined card, grey tile on top with the plan and price, ticks below, button at the bottom. The best plan gets an aurora tile.
- **Closing panel:** aurora with a centred white heading and a white button, then a near-black footer panel.

## Motion
- 400ms, plain ease, for outlines and colour changes.
- One gentle movement at a time. With reduced motion, nothing moves.

## Avoid
- Two aurora panels in a row, or aurora behind long text.
- White text over the cyan or lilac parts.
- Shadows on ordinary cards.
- Coloured buttons.
- Bold headings.
- Square corners.

## Using the font
Satoshi isn't in `next/font/google`. Add the Fontshare link above to the page head, or download it from fontshare.com and load it with `next/font/local`. Plus Jakarta Sans on Google Fonts is a fair swap.

## Where the values came from
- **Measured:** greys, blue, type sizes, spacing, corners, button and tag shadows and the row hover, from the live demo at 1440px and 375px and its own style guide page. Land-book itself only shows a picture of the site.
- **Judged by eye:** the aurora colours (the original uses image files, so this one is drawn in code), the button's lighter top, the dot grid, and the violet, pink and cyan chart colours.
- **Not seen:** text inputs, error messages or a dark mode. The input and the red are my choices.
