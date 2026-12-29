---
name: electric-night-race
title: Electric night race
summary: Deep indigo night, frosted glass cards, one hot glowing orb and huge white numbers.
good-for: games, challenges, trackers and anything with a scoreboard
modes: dark only
source: Race to 1K, commit 1d83597
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800;900&family=DM+Sans:wght@400;500;700&display=swap
---

# Electric night race

## The idea
A fitness app celebrating you at night. Deep indigo ground, frosted glass, one hot glowing orb, big bold white numbers. Playful and rewarding.

## Colour
- **Ground:** indigo gradient, #3B2FC9 to #2A1F8F, with a lighter #5143E0 glow at the top centre.
- **Text:** white. Secondary text is white at 80 to 86%. Never below 70%.
- **Dark ink (#1E1670):** text on white or yellow.
- **Sunset (#FFD25A to #FF8A3D):** first highlight: badges, leader, progress.
- **Magenta (#FF7AC0 to #C13CFF):** the second person or series.
- **Title gradient:** sunset into #FF4FA3, on one word of the hero only.
- **Orb:** once per screen, behind the most important thing.

## Type
- **Unbounded** for the title, names and every big number (800 to 900).
- **DM Sans** for everything else (400, 500, 700).
- Hero title: uppercase, 900, `clamp(48px, 11vw, 124px)`, line height 0.95.
- Card numbers: 900, about 44px. Numbers are the hero of every card.
- Labels: 12 to 14px, 700, uppercase, spaced 0.08 to 0.14em.

## Shape and depth
- Cards 20px, big panels 28px, everything you press or type in is a full pill.
- Glass: white at 11 to 13%, 1px white border at 22%, 14px background blur.
- Shadows are indigo, never grey.

## Layout
- One page, 1120px wide, centred. 32px between sections. Padding `40px clamp(16px, 4vw, 48px) 64px`.
- One breakpoint at 700px: everything stacks.

## Components
- **Main button:** white pill, dark ink text, 700, 44px tall. Lifts 1px on hover, shrinks to 97% on press.
- **Second button:** clear pill, white border at 40%.
- **Input:** pill, `rgba(20,10,80,0.35)` fill, white border at 40%.
- **Badge:** sunset pill, dark ink, 12px uppercase.
- **Progress:** 14px rounded bar, white at 14%, gradient fill with a warm glow.
- **Focus:** 3px solid #FFC94A, 2 to 3px away.

## Motion
- Orb pulses slowly: 2.4s, scale 1 to 1.08.
- Progress glides to its new place in 600ms.
- Characters can bob: 7 degrees each way, about 1.1s.
- Reduced motion turns all of it off.

## Avoid
- A second orb, or gradients on ordinary text.
- Grey shadows, white page backgrounds, emoji. Icons are Lucide, stroke style.

## Where the values came from
Measured from the app's code and its approved design file. One change: error text is a lighter red, because the app's #FF4F4F is hard to read on glass.
