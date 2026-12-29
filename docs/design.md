# How this library is designed

Approved by Joe on 2026-12-29.

**Why:** Joe collects looks he likes and wants to say "build it in this style" on any new project.

**Goals**
- One place for every style, backed up and with history.
- Add a style from a website or one of Joe's own projects.
- Use a style in any project with one sentence.

**Not goals:** cloning brands, a component library, keeping old apps in step with later library edits.

**Approaches considered**
1. Private GitHub repo plus a copy on the Mac. **Picked:** backed up, has history, works in every project.
2. Mac only. No backup.
3. Claude design system pages only. Nice to browse, harder to reuse in code. Still available as an optional copy; this repo wins if they differ.

**Shape**
- `styles/<name>/` holds `DESIGN.md` (rules), `tokens.css` (values), `preview.html` (sample page).
- Every `tokens.css` uses the same names (the shadcn/ui ones Joe's apps already use), so any style fits any app.
- Every preview shows the same made-up app, so styles compare fairly.
- `scripts/build.mjs` checks every style, then rebuilds the gallery (`index.html`).
- The `design-systems` skill lives in `~/Documents/BRAIN/Skills/` and drives all of it.
- Using a style copies it into the project. Later library edits never change old apps.
