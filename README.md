# Design systems

Joe's library of looks. Pick one by name and any new project can start with it.

**See them all:** open `index.html` in a browser.

<!-- list -->
| Style | Look | Modes | From |
|---|---|---|---|
| [aurora-panels](styles/aurora-panels/DESIGN.md) | Calm white panels with huge rounded corners on pale grey, broken up by glowing blue, cyan and lilac light. | light | https://land-book.com/websites/105029-lighter-webflow-html-website-template |
| [blush-and-navy](styles/blush-and-navy/DESIGN.md) | A calm blush page with floating white cards, deep navy for actions, coral circles and soft pastel tiles. | light | Life OS, commit 163616c, and its Claude design system page |
| [bright-stationery](styles/bright-stationery/DESIGN.md) | Office supplies drawn as a cartoon: thick ink outlines, solid offset shadows, and red, blue, green and yellow folders. | light | https://nickwdkelly.com/ |
| [colour-columns](styles/colour-columns/DESIGN.md) | Tall blocks of peach, forest, lavender, orange and straw beside a big serif headline on warm cream. | light | https://www.rask.com.au/ |
| [electric-night-race](styles/electric-night-race/DESIGN.md) | Deep indigo night, frosted glass cards, one hot glowing orb and huge white numbers. | dark only | Race to 1K, commit 1d83597 |
| [old-terminal](styles/old-terminal/DESIGN.md) | A command line set in old-style serif: two green inks on warm paper, thin outlines, no colour. | light | Race to 1K (first design), design-old-terminal.md, commit 1d83597 |
| [sunrise-sky](styles/sunrise-sky/DESIGN.md) | The page is a sky. Blue fades to peach to white, then falls into night, with clean white cards floating in it. | light | https://land-book.com/websites/104449-minmin-ai-dictation-and-meeting-notes-for-mac-and-windows |
| [violet-stage](styles/violet-stage/DESIGN.md) | One bold violet block that answers the question in big type, with everything around it pale and quiet. | light and dark | Tallee, commit d5b67cb |
<!-- /list -->

## Use it (say this to Claude, in any folder)
- "Show me my design systems"
- "Add this to my design systems: [website link]"
- "Add the look of [project] to my design systems"
- "Build this using [style name]"

## Use it from another Claude account
`skill/design-systems/` is a skill that reads this repo live, so new styles appear without reinstalling it. Zip that folder and upload it in the other account's skill settings. That account needs to be able to read this repo.

## What's in a style
| File | What it holds |
|---|---|
| `DESIGN.md` | The idea, the rules, and what to avoid |
| `tokens.css` | Exact colours, fonts, corners and shadows |
| `preview.html` | A sample page in that style |

This repo is the master. A copy inside a project, or a published Claude design system page, never overrides it.

After any change, run `node scripts/build.mjs`. It checks every style and rebuilds the gallery.
