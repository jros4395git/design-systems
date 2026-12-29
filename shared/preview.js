// Fills in the colour swatches, and lets ?theme=dark show a style's dark mode.
if (new URLSearchParams(location.search).get("theme") === "dark") document.documentElement.classList.add("dark")
const base = ["background","card","foreground","muted-foreground","primary","secondary","accent","border","destructive","chart-1","chart-2","chart-3","chart-4","chart-5"]
const box = document.querySelector(".swatches")
const css = getComputedStyle(document.documentElement)
for (const name of [...base, ...(box.dataset.extra || "").split(" ").filter(Boolean)]) {
  const el = document.createElement("div")
  el.className = "swatch"
  const chip = document.createElement("i")
  chip.style.background = `var(--${name})`
  const value = document.createElement("code")
  value.textContent = css.getPropertyValue(`--${name}`).trim()
  el.append(chip, name, document.createElement("br"), value)
  box.append(el)
}
