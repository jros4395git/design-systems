---
name: colour-columns
title: Colour columns
summary: Tall blocks of peach, forest, lavender, orange and straw beside a big serif headline on warm cream.
good-for: finance, education, media and anything with four to six clear topics
modes: light
source: https://www.rask.com.au/
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Source+Sans+3:wght@400;600;700&display=swap
---

# Colour columns

## The idea
A serious subject made friendly. Each topic gets its own tall column of flat colour, standing side by side like book spines, next to a big black serif headline on cream.

- **One colour, one topic.** The colour follows the topic everywhere it appears.
- **One round corner.** Each column is square except for a large curve at the top left. That curve is the signature.
- **Black does the work.** Text and main buttons are black, so the colours never compete with them.

## Colour
- **Page:** warm cream #FFFAF0. Cards are pure white.
- **Columns:** peach #F5C1A3, forest #2D5303, lavender #C3AAF5, orange #F65D1A, straw #EADE8A. Cream text on forest, black on the rest.
- **Large panels:** pale peach #FFD5BC, sand #F3E1BA, pale lavender #D2C5F5, navy #023057, wine #410016. One per section.
- **Main button:** black with white text. On a coloured block, cream with black text.
- **Quiet text:** #5F5F5F, on white or cream only. On colour, use black.

## Type
- **DM Serif Display** for headlines, column names, card titles and big numbers. It has one weight (400): never fake a bold.
- **Source Sans 3** for everything else. (The site uses Source Sans Pro, the older name of the same font.)
- Headline 72px on 83px lines, 52px on phones. Section titles 58px. Column names 38px. Body 18px on 28px lines.
- Button text has slight spacing (0.8px). Sentence case.

## Shape and depth
- **Columns:** `50px 0 0`, touching each other with no gaps.
- **Buttons:** `5px 20px`, so two opposite corners are round and two are nearly square.
- **Cards:** 10px. **Big panels:** 50px all round. **Inputs:** fully rounded.
- White cards have a very soft, even shadow (10px blur, 7% black). Coloured blocks have none.

## Layout
- **Opening:** headline on the left half, columns on the right half, running off the right edge of the screen.
- **On phones** the columns turn into full-width rows: name on the left, shape in the middle, arrow on the right. The curve stays top left.
- Lots of empty cream between sections.
- Big numbers sit centred in a full-width sand band.

## Components
- **Column:** arrow at the top, name turned on its side, one simple shape at the bottom. The whole column is the link.
- **Shapes:** flat, one colour, built from circles, half circles, triangles and squares. Draw new ones that suit the topic.
- **Topic tile:** a small 10px-corner square in the topic's colour with its shape inside, at the top of a white card.
- **Links in text:** black and underlined.

## Motion
- Colours change over 0.3s on hover. Headlines fade in as they arrive.
- With reduced motion, everything is simply there.

## Avoid
- Gradients, outlines on cards, or tints of the column colours.
- Rounding all four corners of a button.
- More than six columns, or columns that aren't links.
- Quiet grey text on a coloured block.

## Where the values came from
- **Measured** on the live home page: page, column and panel colours, black buttons, text sizes, corners, card shadow, input border and the 0.3s change. The Rask Invest and Philosophy pages were checked by eye.
- **Judged:** the strong blue #4646EE (read off a picture), faint line colour, error red, focus ring, which colours to use in charts.
- **Not seen:** error messages, a dark version, signed-in screens.
- The logo, photos, hand-drawn circle and the site's own topic shapes were left out. The preview's shapes are new.
