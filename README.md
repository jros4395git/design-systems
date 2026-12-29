# Design systems

Joe's library of looks. Pick one by name and any new project can start with it.

**See them all:** open `index.html` in a browser.

<!-- list -->
| Style | Look | Modes | From |
|---|---|---|---|
| [blush-and-navy](styles/blush-and-navy/DESIGN.md) | A calm blush page with floating white cards, deep navy for actions, coral circles and soft pastel tiles. | light | Life OS, commit 163616c, and its Claude design system page |
| [bright-stationery](styles/bright-stationery/DESIGN.md) | Office supplies drawn as a cartoon: thick ink outlines, solid offset shadows, and red, blue, green and yellow folders. | light | https://nickwdkelly.com/ |
| [electric-night-race](styles/electric-night-race/DESIGN.md) | Deep indigo night, frosted glass cards, one hot glowing orb and huge white numbers. | dark only | Race to 1K, commit 1d83597 |
| [old-terminal](styles/old-terminal/DESIGN.md) | A command line set in old-style serif: two green inks on warm paper, thin outlines, no colour. | light | Race to 1K (first design), design-old-terminal.md, commit 1d83597 |
| [violet-stage](styles/violet-stage/DESIGN.md) | One bold violet block that answers the question in big type, with everything around it pale and quiet. | light and dark | Tallee, commit d5b67cb |
<!-- /list -->

## Use it (say this to Claude, in any folder)
- "Show me my design systems"
- "Add this to my design systems: [website link]"
- "Add the look of [project] to my design systems"
- "Build this using [style name]"

## What's in a style
| File | What it holds |
|---|---|
| `DESIGN.md` | The idea, the rules, and what to avoid |
| `tokens.css` | Exact colours, fonts, corners and shadows |
| `preview.html` | A sample page in that style |

This repo is the master. A copy inside a project, or a published Claude design system page, never overrides it.

After any change, run `node scripts/build.mjs`. It checks every style and rebuilds the gallery.
