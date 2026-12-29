---
name: violet-stage
title: Violet stage
summary: One bold violet block that answers the question in big type, with everything around it pale and quiet.
good-for: money, planning and data apps that lead with one clear answer
modes: light and dark
source: Tallee, commit d5b67cb
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Gabarito:wght@500;600;700&display=swap
---

# Violet stage

## The idea
One bold violet stage answers the question in big type, with warm colour stacked beneath it. Everything around the stage stays pale and quiet.

- **Answer first.** The headline is a sentence ("You could retire at 60"), not a label and a number.
- **Everything moves.** Change an input and the headline and chart follow it live.
- **One bold place.** The stage carries the colour.

## Colour
- **Stage #3514AD:** one per screen, the same in light and dark. White text, #CFC4F7 for quiet text.
- **Page:** pale lilac #F1EEF6, or #120630 in dark.
- **Main button:** violet in light, wattle yellow #FFB224 in dark.
- **Layers:** coral #FF6B57, wattle #FFB224, sky #5CC8FF, peach #FFDCD0. Text on them is always dark ink #1E0A4D.
- A colour belongs to one thing and never changes with order or filters.
- Sliders are always coral.

## Type
- **Gabarito** for the wordmark, headline and group names. **Figtree** for everything else.
- The headline scales with the stage's width.
- Numbers use `tabular-nums` so digits don't jump.
- Sentence case everywhere. No all-caps labels.

## Shape and depth
- Stage about 31px corners, cards about 20px, inputs 14px. Buttons and tabs are full pills.
- No shadows. Depth comes from colour.

## Layout
- The stage comes first and takes the full width. Details sit below it.
- The words sit top left on the stage, where a growing chart leaves space.

## Components
- **Buttons:** pills. On the stage: white with dark ink, or a clear outline.
- **Group icons:** rounded squares filled with the group's colour.
- **Charts:** stacked layers, a thin stage-coloured line between them, names written on the layers. Never two scales on one chart.
- **Choices:** two options sit side by side as pills.

## Motion
- Values glide to their target. Don't use a chart library's own animation.
- With reduced motion, values jump straight there.

## Avoid
- Extra gradients, shadows or tinted cards around the stage.
- A second bold block on the same screen.

## Where the values came from
Tallee's code and its own design notes on GitHub. The older indigo Tallee look isn't included.
