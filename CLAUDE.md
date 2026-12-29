# Design systems library

Joe's library of looks. Use the `design-systems` skill for adding, using or changing a style: it has the full steps.

- One folder per style in `styles/`. Start new ones from `templates/style/`.
- Keep every token name in `templates/style/tokens.css`. Extras go at the end.
- Don't edit `index.html` or the list in `README.md` by hand. Run `node scripts/build.mjs`.
- Capture the feel, never the brand: no logos, product photos, copied text or paid font files.
- Commit and push to `main` after each finished style.
