---
name: bright-stationery
title: Bright stationery
summary: Office supplies drawn as a cartoon: thick ink outlines, solid offset shadows, and red, blue, green and yellow folders.
good-for: portfolios, personal sites, playful tools and anything with things to sort into groups
modes: light
source: https://nickwdkelly.com/
captured: 2026-12-29
fonts: https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,700,800,900&display=swap
---

# Bright stationery

## The idea
A tidy desk drawn by a cartoonist. Folders, labels, sticky notes and graph paper, each with a thick ink outline and a solid shadow, like it was cut out and stuck down. Very big, very tight black type keeps it confident rather than cute.

- **Interface parts are objects.** Tabs are folder tabs, a list is a contents page, a status is a sticky note.
- **Four colours file things.** Each group owns one colour and its pale tint.

## Colour
- **Paper #F3F5F7** for the page, **white** for sheets, **desk grey #DFE5EA** behind stacked folders.
- **Ink #151918** for text, outlines and shadows. It's also the background of the closing section.
- **Yellow #F2C735** is the main action. One yellow button per area.
- **Red #F05D4F, blue #5B7DF0, green #42A875, yellow #F2C735** each belong to one group. Full colour on the tab or heading bar, the matching `-tint` on the rows beneath.
- Text on all four colours is ink, never white.
- **Blue with a faint grid** is the big accent panel. Once per page.

## Type
- **Cabinet Grotesk** for nearly everything. Free from Fontshare, not on Google Fonts.
- **Hero:** 900, up to 115px, line height 0.86, tracking -0.055em. Phones: 60px.
- **Big intro line:** 400, up to 50px, line height 1.02, tracking -0.035em. The jump from 900 to 400 is part of the look.
- **Page title** 58px at 900, **section heading** 35px at 800, **row title** 19px at 900. All tracked tight.
- **Body** 18px, line height 1.55. Row details 15px in #3A4443.
- **IBM Plex Mono** (stand-in for iA Writer Mono): file numbers, counts and labels. 10 to 13px, capitals, spaced out.
- **Nanum Pen Script** (stand-in for Personality): sticky notes and whiteboards only. Never for instructions or buttons.

## Shape and depth
- 2px ink outlines. 3px on one heavy object.
- Shadows are solid and go down and right with no blur: 3px on small things, 4px on notes, 6px on buttons and cards.
- Buttons and inputs 8px corners, folder tabs 12px on top only, sheets square.
- Full-width 2px ink rules separate the big sections.

## Layout
- **Hero:** split 55/45. Words on the left, blue grid panel with one drawn object on the right. A 2px rule between.
- Side padding `clamp(20px, 4.2vw, 64px)`. Header 72px, 64px on phones.
- Text sections: heading in the left third, copy in the middle, about 65 characters wide.
- **Phones (720px and under):** the hero stacks, words first. Folder tabs become a stacked list in their pale tints with a thick coloured left edge.

## Components
- **Main button:** yellow, ink text at 800, 2px outline, 8px corners, `6px 6px 0` ink shadow, arrow on the right.
- **Second button:** the same in paper grey, with a thin line before its icon.
- **Hover:** the button moves up-left 2px and its shadow grows to 8px. **Press:** it moves down-right 5px and the shadow shrinks to 1px, so it feels pushed in.
- **Links:** ink with a 2px underline sitting below the text.
- **Folder tabs:** one per group, in its colour, with a name, a count and an icon. The open one stands taller.
- **Contents list:** 2px outline, a mono header row, a coloured bar per group, then tinted rows split by 1px #C9D4DC lines. Each row has a mono number, a title, one line of detail and an arrow. Rows turn white on hover.
- **Label tape:** small ink strip, mono capitals, slightly tilted.
- **Sticky note:** full colour, 2px outline, 4px shadow, tilted 1 to 3 degrees, handwriting.
- **Focus:** 4px solid ink outline, 4px away. Paper-coloured on dark sections.

## Motion
- Quick: 160ms. Moves: 320ms. A drawer or big scene: 700ms.
- Things slide with `--ease` and bounce lightly with `--ease-spring`.
- With reduced motion, nothing shifts or tilts on hover.

## Avoid
- Blurred shadows, gradients and see-through layers.
- Thin grey outlines on main objects.
- More than one tilted cluster on a screen, or tilting anything people need to read closely.
- A fifth bright colour.
- Rebuilding the source site's filing cabinet. Draw an object that suits the new project.

## Using the main font
Cabinet Grotesk isn't in `next/font/google`. Either add the Fontshare link above to the page head, or download it from fontshare.com and load it with `next/font/local`. Bricolage Grotesque on Google Fonts is the closest swap.

## Where the values came from
- **Measured:** colours, sizes, outlines, corners, shadows, hover and press movements, timings and breakpoints, from the live site at 1440px and 375px.
- **Judged:** the two stand-in fonts, white as `card`, blue tint as `accent`, and a slightly darker error red (#C93A29, the site uses #D8412F).
- **Not seen:** the site has no form, so inputs and error messages follow the button style. No dark mode for the main site was seen.
