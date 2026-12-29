// Checks every style, then rebuilds the gallery page and the list in README.md.
// Run: node scripts/build.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const read = (...p) => readFileSync(join(root, ...p), "utf8")
const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
const errors = []
const notes = []

const required = [...read("templates/style/tokens.css").matchAll(/^\s*(--[\w-]+):/gm)].map((m) => m[1])
const fields = ["name", "title", "summary", "good-for", "modes", "source", "captured", "fonts"]

function frontmatter(text) {
  const block = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ""
  return Object.fromEntries(block.split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]))
}

function tokens(css, selector) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const body = [...clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter((m) => m[1].trim() === selector).map((m) => m[2]).join(";")
  return Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)].map((m) => [m[1], m[2].trim()]).filter(([, v]) => v))
}

// Colour text -> [r, g, b, alpha], each 0 to 1. Returns null for anything it can't read.
function colour(value, all, depth = 0) {
  if (!value || depth > 8) return null
  const ref = value.match(/^var\((--[\w-]+)\)$/)
  if (ref) return colour(all[ref[1]], all, depth + 1)
  let m = value.match(/^#([0-9a-f]{3,8})$/i)
  if (m) {
    const h = m[1].length < 6 ? [...m[1]].map((c) => c + c).join("") : m[1]
    const n = h.match(/../g).map((x) => parseInt(x, 16) / 255)
    return [n[0], n[1], n[2], n[3] ?? 1]
  }
  const num = (s, scale = 1) => (s.endsWith("%") ? parseFloat(s) / 100 : parseFloat(s) / scale)
  m = value.match(/^(rgba?|oklch|hsla?)\(([^()]+)\)$/i)
  if (!m) return null
  const p = m[2].split(/[\s,/]+/).filter(Boolean)
  const alpha = p[3] ? num(p[3]) : 1
  if (/^rgb/i.test(m[1])) return [num(p[0], 255), num(p[1], 255), num(p[2], 255), alpha]
  if (/^hsl/i.test(m[1])) {
    const [h, s, l] = [parseFloat(p[0]), num(p[1]), num(p[2])]
    const f = (n) => { const k = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)) }
    return [f(0), f(8), f(4), alpha]
  }
  const [L, C, H] = [num(p[0]), parseFloat(p[1]), (parseFloat(p[2] ?? "0") * Math.PI) / 180]
  const [a, b] = [C * Math.cos(H), C * Math.sin(H)]
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const gamma = (x) => Math.min(1, Math.max(0, x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055))
  return [gamma(4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s), gamma(-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s), gamma(-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s), alpha]
}
const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1)
const light = (c) => { const [r, g, b] = c.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

const pairs = [["foreground", "background"], ["muted-foreground", "background"], ["card-foreground", "card"], ["muted-foreground", "card"], ["primary-foreground", "primary"], ["secondary-foreground", "secondary"], ["accent-foreground", "accent"], ["destructive", "card"]]

function checkContrast(name, mode, all) {
  const page = colour(all["--background"], all)
  if (!page) return errors.push(`${name}: can't read --background`)
  for (const [front, back] of pairs) {
    const [f, b] = [colour(all[`--${front}`], all), colour(all[`--${back}`], all)]
    if (!f || !b) { if (all[`--${back}`] !== "transparent") notes.push(`${name} (${mode}): couldn't measure ${front} on ${back}`); continue }
    const ground = over(b, over(page, [1, 1, 1, 1]))
    const r = ratio(over(f, ground), ground)
    if (r < 3) errors.push(`${name} (${mode}): ${front} on ${back} is ${r.toFixed(1)}:1, too faint to read`)
    else if (r < 4.5) notes.push(`${name} (${mode}): ${front} on ${back} is ${r.toFixed(1)}:1, under the 4.5:1 guideline`)
  }
}

const styles = readdirSync(join(root, "styles"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort().map((name) => {
  const missing = ["DESIGN.md", "tokens.css", "preview.html"].filter((f) => !existsSync(join(root, "styles", name, f)))
  if (missing.length) { errors.push(`${name}: missing ${missing.join(", ")}`); return null }
  const meta = frontmatter(read("styles", name, "DESIGN.md"))
  for (const f of fields) if (!meta[f]) errors.push(`${name}: DESIGN.md has no "${f}"`)
  if (meta.name !== name) errors.push(`${name}: DESIGN.md name is "${meta.name}", should match the folder`)
  const css = read("styles", name, "tokens.css")
  const main = tokens(css, ":root")
  for (const t of required) if (!main[t]) errors.push(`${name}: tokens.css has no value for ${t}`)
  checkContrast(name, "main", main)
  const dark = tokens(css, ".dark")
  if (Object.keys(dark).length) checkContrast(name, "dark", { ...main, ...dark })
  if (/STYLE TITLE|<!-- FONTS -->/.test(read("styles", name, "preview.html"))) errors.push(`${name}: preview.html still has template text`)
  return { ...meta, name, hasDark: Object.keys(dark).length > 0 }
}).filter(Boolean)

for (const n of notes) console.log(`note   ${n}`)
if (errors.length) { for (const e of errors) console.error(`ERROR  ${e}`); console.error("Gallery not rebuilt."); process.exit(1) }

const cards = styles.map((s) => `
  <article>
    <a class="shot" href="styles/${s.name}/preview.html" aria-label="Open ${escape(s.title)}"><iframe src="styles/${s.name}/preview.html" title="${escape(s.title)} preview" tabindex="-1" loading="lazy"></iframe></a>
    <h2>${escape(s.title)}</h2>
    <p>${escape(s.summary)}</p>
    <p class="meta">Good for ${escape(s["good-for"])}.</p>
    <p class="links"><code>${s.name}</code><a href="styles/${s.name}/preview.html">Preview</a>${s.hasDark ? `<a href="styles/${s.name}/preview.html?theme=dark">Dark mode</a>` : ""}</p>
  </article>`).join("")

writeFileSync(join(root, "index.html"), `<!doctype html>
<!-- Made by scripts/build.mjs. Don't edit by hand. -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Design systems</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#e9eaec;color:#16181c;font:16px/1.5 system-ui,sans-serif}
main{max-width:1240px;margin:0 auto;padding:40px clamp(16px,4vw,40px) 72px}
h1{font-size:28px;margin:0 0 4px}header p{margin:0 0 32px;color:#50555e}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,480px),1fr));gap:40px 28px}
.shot{display:block;position:relative;aspect-ratio:4/3;overflow:hidden;border-radius:6px;background:#fff}
.shot:focus-visible{outline:3px solid #16181c;outline-offset:3px}
iframe{position:absolute;inset:0;width:1200px;height:900px;border:0;transform-origin:0 0;pointer-events:none}
h2{font-size:18px;margin:14px 0 2px}article p{margin:0;max-width:60ch}.meta{color:#50555e;font-size:14px}
.links{display:flex;gap:16px;margin-top:6px;font-size:14px}.links a{color:inherit}
</style></head><body><main>
<header><h1>Design systems</h1><p>${styles.length} styles. To use one, tell Claude its name.</p></header>
<div class="grid">${cards}
</div></main>
<script>
const fit = new ResizeObserver((all) => all.forEach((e) => { e.target.firstElementChild.style.transform = "scale(" + e.contentRect.width / 1200 + ")" }))
document.querySelectorAll(".shot").forEach((el) => fit.observe(el))
</script></body></html>
`)

const list = styles.map((s) => `| [${s.name}](styles/${s.name}/DESIGN.md) | ${s.summary} | ${s.modes} | ${s.source} |`).join("\n")
writeFileSync(join(root, "README.md"), read("README.md").replace(/<!-- list -->[\s\S]*<!-- \/list -->/, `<!-- list -->\n| Style | Look | Modes | From |\n|---|---|---|---|\n${list}\n<!-- /list -->`))
console.log(`OK     ${styles.length} styles checked, gallery rebuilt`)
