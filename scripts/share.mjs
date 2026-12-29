// Builds the shareable gallery in dist/gallery, with a picture of every style.
// Run after build.mjs: node scripts/share.mjs. Needs Google Chrome on this Mac.
// Publish everything in dist/gallery to the Claude page, and use shots/<name>.png for the Notion covers.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, mkdtempSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"
import { tmpdir } from "node:os"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const out = join(root, "dist", "gallery")
const read = (...p) => readFileSync(join(root, ...p), "utf8")
rmSync(out, { recursive: true, force: true })
mkdirSync(join(out, "shots"), { recursive: true })
cpSync(join(root, "shared"), join(out, "shared"), { recursive: true })

// Claude pages can't load Fontshare, so its free fonts go inside the stylesheet.
async function fontshare(url) {
  let css = await (await fetch(url.replaceAll("&amp;", "&"))).text()
  const blocks = await Promise.all(css.match(/@font-face\s*{[^}]*}/g).map(async (block) => {
    const src = block.match(/url\(['"]?([^'")]+\.woff2)['"]?\)/)[1]
    const file = Buffer.from(await (await fetch(src.startsWith("//") ? "https:" + src : src)).arrayBuffer())
    return block.replace(/src:[^;]*;/, `src: url(data:font/woff2;base64,${file.toString("base64")}) format("woff2");`)
  }))
  return blocks.join("\n")
}

const names = readdirSync(join(root, "styles"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
const styles = []
for (const name of names) {
  const meta = Object.fromEntries(read("styles", name, "DESIGN.md").match(/^---\n([\s\S]*?)\n---/)[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]))
  const css = read("styles", name, "tokens.css")
  const light = css.split(/^\.dark/m)[0]
  const token = (t, depth = 0) => {
    const v = light.match(new RegExp(`^\\s*--${t}:\\s*([^;]+);`, "m"))?.[1].trim()
    const ref = v?.match(/^var\(--([\w-]+)\)$/)
    return ref && depth < 5 ? token(ref[1], depth + 1) : v
  }
  const colours = []
  for (const t of ["background", "card", "foreground", "primary", "accent", "chart-1", "chart-2", "chart-3", "chart-4", "chart-5"]) {
    const value = token(t)
    if (value && value !== "transparent" && !colours.some((c) => c.toLowerCase() === value.toLowerCase())) colours.push(value)
  }
  const face = (t) => token(t)?.split(",")[0].replace(/["']/g, "").trim()
  const dir = join(out, "styles", name)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, "tokens.css"), css)
  let html = read("styles", name, "preview.html")
  const link = html.match(/<link rel="stylesheet" href="(https:\/\/api\.fontshare\.com[^"]+)">/)
  if (link) {
    writeFileSync(join(dir, "fonts.css"), await fontshare(link[1]))
    html = html.replace(link[0], '<link rel="stylesheet" href="fonts.css">')
  }
  writeFileSync(join(dir, "preview.html"), html)
  const dark = /^\.dark\s*{/m.test(css)
  if (dark) writeFileSync(join(dir, "preview-dark.html"), html.replace('<html lang="en">', '<html lang="en" class="dark">'))
  styles.push({ name, title: meta.title, summary: meta.summary, goodFor: meta["good-for"], source: meta.source, fonts: [...new Set([face("font-display"), face("font-body")])].join(" and "), colours, dark })
}
writeFileSync(join(out, "index.html"), read("scripts", "gallery.html").replace("/*STYLES*/[]", () => JSON.stringify(styles, null, 1).replaceAll("<", "\\u003c")))

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const profile = mkdtempSync(join(tmpdir(), "gallery-"))
for (const { name } of styles) {
  const png = join(out, "shots", `${name}.png`)
  try { execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--user-data-dir=${profile}`, "--window-size=1200,900", "--virtual-time-budget=6000", `--screenshot=${png}`, `file://${join(out, "styles", name, "preview.html")}`], { stdio: "ignore", timeout: 60000 }) }
  catch (e) { console.error(`ERROR  no picture of ${name}: ${e.message}`); process.exitCode = 1 }
}
rmSync(profile, { recursive: true, force: true })
writeFileSync(join(root, "dist", "styles.json"), JSON.stringify(styles, null, 2))
console.log(`OK     ${styles.length} styles in dist/gallery`)
