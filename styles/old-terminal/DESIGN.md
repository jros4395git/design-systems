---
name: old-terminal
title: Old terminal
summary: A command line set in old-style serif: two green inks on warm paper, thin outlines, no colour.
good-for: writing, simple tools, personal sites and side projects with personality
modes: light
source: Race to 1K (first design), design-old-terminal.md, commit 1d83597
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&display=swap
---

# Old terminal

## The idea
A command line typed on good paper. Terminal habits (prompts, brackets, dashed rules) set in an old-style serif. Two inks carry everything.

## Colour
- Paper #F1EFE9, main ink #193D38, quiet ink #52736D. No other hues.
- Lines around controls are near-black #151515.
- No red. An error is a sentence starting with "! ".
- Charts: tell series apart with solid, dashed and hatched, since there are only two inks.

## Type
- Garamond throughout. Headings 500, body 400.
- Set body at 17 to 18px: Garamond looks small.

## Shape and depth
- 8px corners on everything.
- Outline only: 1px solid #151515, clear fill, no shadows.

## Layout
- Dashed rules divide the header, footer and table rows.
- One breakpoint at 700px: everything stacks.

## Components
- **Site name:** starts with "> ".
- **Headline:** ends in a blinking "_".
- **Nav links:** in [square brackets]. The current one takes the main ink.
- **Section headings:** start with "## ".
- **Buttons:** start with "$ ". The main one uses main ink, the second quiet ink.
- **Tags:** lowercase, outlined.
- Add the symbols with CSS, so screen readers and copied text stay clean.

## Motion
- Things fade in: 180ms. The cursor blinks once a second.
- Reduced motion stops the blink.

## Avoid
- A monospace font. The serif is the joke, and it's what makes it yours.
- Fills, shadows, gradients or a third colour.

## Where the values came from
The written spec in Race to 1K. Two judgement calls: EB Garamond (free) is loaded so it looks the same on every device, and body text is 18px.
