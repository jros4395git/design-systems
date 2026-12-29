---
name: blush-and-navy
title: Blush and navy
summary: A calm blush page with floating white cards, deep navy for actions, coral circles and soft pastel tiles.
good-for: everyday life, family, health and planning apps
modes: light
source: Life OS, commit 163616c, and its Claude design system page
captured: 2026-12-29
fonts: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap
---

# Blush and navy

## The idea
Calm, warm and quick. White cards float on a blush page, navy says "do this", and coral circles add warmth.

## Colour
- **Blush #F8ECEA:** the page. **White:** cards. **Soft blush #FCF1EF:** rows inside a card.
- **Navy #2D3E92:** the main action, the current tab, ticked, progress, and the hero. Nothing else.
- **Coral #EE9AA5:** decorative circles only. Never text or a button.
- **Six pastels** tell things apart. Each goes with its own darker ink: `tile-4` with `tile-4-ink`.
- Colour never works alone. Overdue is red and says "2 days ago".

## Type
- **Plus Jakarta Sans** for everything, 400 to 700.
- Page title 21.6px at 600, hero 24px at 700, card heading 18px at 700, body 16px, details 14px.
- Capitals only on one or two word labels. Nothing longer than a word below 12px.

## Shape and depth
- Corners get smaller as you go in: card 16px, row 10px, chip 8px. Inputs 8px. Anything you press is a full pill.
- No borders on cards. One soft, warm shadow.
- Navy buttons have a navy shadow, white ones a faint grey.

## Layout
- **Laptop:** floating white sidebar, 240px. Content up to 1152px, 32px margins.
- **Phone:** floating bottom tab bar, 16px margins.
- Rows sit 8px apart, cards 12 to 20px. Everything steps by 4px.
- The most useful thing comes first.

## Components
- **Main button:** navy pill, white 14px text at 600, 40px tall.
- **Quiet button:** white pill, faint shadow.
- **Headline tile:** pastel gradient, icon in a white circle, 24px number.
- **Hero:** navy block, coral circles, a white quick-action bar overlapping its bottom edge.
- **Tick box:** 24px circle, navy when ticked.
- **Icons:** Lucide, 2px stroke.

## Motion
- Colours fade in 150ms. Nothing bounces. It all stops with reduced motion.

## Avoid
- Navy or coral as decoration in new places.
- Borders on cards, a dark mode, or one pastel with another's ink.

## Where the values came from
Life OS's code and its Claude design system page. Grey text (#7B7590) is slightly faint on blush (3.8:1), so keep it to dates and details. Here `primary` is navy; in the Life OS code that colour is called `pop`.
