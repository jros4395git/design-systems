// Run inside a web page (browser JavaScript tool). Measures how the page looks and returns JSON.
// It only reads. Areas are in px, so bigger means more of the page.
(() => {
  const round = (n) => Math.round(n)
  const counts = {}
  const add = (group, key, weight, example) => {
    if (!key) return
    const g = (counts[group] ??= {})
    const e = (g[key] ??= { weight: 0, uses: 0, example })
    e.weight += weight; e.uses++
  }
  const top = (group, n) => Object.entries(counts[group] ?? {}).sort((a, b) => b[1].weight - a[1].weight).slice(0, n).map(([value, e]) => ({ value, weight: round(e.weight), uses: e.uses, example: e.example }))
  const clear = (c) => !c || c === "transparent" || /[,/]\s*0\)$/.test(c)
  const label = (el) => `${el.tagName.toLowerCase()} "${(el.innerText || "").trim().replace(/\s+/g, " ").slice(0, 24)}"`
  const look = (el) => {
    const s = getComputedStyle(el), r = el.getBoundingClientRect()
    return { what: label(el), font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, line: s.lineHeight, tracking: s.letterSpacing, case: s.textTransform, colour: s.color, background: s.backgroundColor, image: s.backgroundImage === "none" ? undefined : s.backgroundImage.slice(0, 200), border: s.borderTopWidth === "0px" ? undefined : `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`, radius: s.borderRadius, shadow: s.boxShadow === "none" ? undefined : s.boxShadow, padding: s.padding, box: `${round(r.width)}x${round(r.height)}`, transition: /^all 0s|^all$/.test(s.transition) ? undefined : s.transition.slice(0, 120) }
  }
  const visible = [...document.body.querySelectorAll("*")].slice(0, 6000).filter((el) => {
    const r = el.getBoundingClientRect(); const s = getComputedStyle(el)
    return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.opacity !== "0"
  })
  for (const el of visible) {
    const s = getComputedStyle(el), r = el.getBoundingClientRect(), area = r.width * r.height, eg = label(el)
    if (!clear(s.backgroundColor)) add("backgrounds", s.backgroundColor, area, eg)
    if (s.backgroundImage.includes("gradient")) add("gradients", s.backgroundImage.slice(0, 300), area, eg)
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join("")
    if (text) {
      add("textColours", s.color, text.length, eg)
      add("fonts", s.fontFamily, text.length, eg)
      add("textStyles", `${s.fontSize} / ${s.lineHeight} / ${s.fontWeight} / ${s.letterSpacing}`, text.length, eg)
    }
    if (s.borderTopWidth !== "0px" && s.borderTopStyle !== "none") add("borders", `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`, 1, eg)
    if (s.borderRadius !== "0px") add("radii", s.borderRadius, 1, eg)
    if (s.boxShadow !== "none") add("shadows", s.boxShadow, 1, eg)
    if (s.backdropFilter && s.backdropFilter !== "none") add("glass", s.backdropFilter, 1, eg)
    if (s.animationName !== "none") add("animations", `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction}`, 1, eg)
    if (/flex|grid/.test(s.display) && s.gap !== "normal") add("gaps", s.gap, 1, eg)
  }
  const variables = {}, breakpoints = new Set(); let blockedSheets = 0
  const walk = (rules) => { for (const rule of rules) {
    if (rule.media) breakpoints.add(rule.media.mediaText)
    if (/(^|,)\s*(:root|html|body|\.dark|\[data-theme[^\]]*\])/.test(rule.selectorText || "")) for (const p of rule.style) if (p.startsWith("--")) (variables[rule.selectorText.slice(0, 40)] ??= {})[p] = rule.style.getPropertyValue(p).trim().slice(0, 120)
    if (rule.cssRules?.length) walk(rule.cssRules)
  } }
  for (const sheet of document.styleSheets) { try { walk(sheet.cssRules) } catch { blockedSheets++ } }
  for (const k in variables) variables[k] = Object.fromEntries(Object.entries(variables[k]).filter(([n]) => !n.startsWith("--tw-")).slice(0, 120))
  const pick = (q, n) => visible.filter((el) => el.matches(q)).slice(0, n).map(look)
  const first = (q) => { const el = visible.find((e) => e.matches(q)); return el && look(el) }
  const cards = visible.filter((el) => { const s = getComputedStyle(el), r = el.getBoundingClientRect(); return !el.matches("a,button,input,body,html,main") && r.width > 160 && r.width < innerWidth * 0.8 && r.height > 80 && (s.borderRadius !== "0px" || s.boxShadow !== "none") && (!clear(s.backgroundColor) || s.borderTopWidth !== "0px" || s.boxShadow !== "none") })
  return JSON.stringify({
    url: location.origin + location.pathname, viewport: `${innerWidth}x${innerHeight}`, pageHeight: document.documentElement.scrollHeight,
    scheme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    body: look(document.body), nav: first("nav,header"),
    headings: pick("h1,h2,h3", 8), buttons: pick("button,[role=button],a[class*=btn i],a[class*=button i],input[type=submit]", 10),
    inputs: pick("input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea", 3), cards: cards.slice(0, 6).map(look), links: pick("p a", 3),
    backgrounds: top("backgrounds", 14), gradients: top("gradients", 6), textColours: top("textColours", 10), fonts: top("fonts", 6), textStyles: top("textStyles", 14),
    borders: top("borders", 6), radii: top("radii", 8), shadows: top("shadows", 6), glass: top("glass", 3), animations: top("animations", 6), gaps: top("gaps", 8),
    loadedFonts: [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`))],
    variables, breakpoints: [...breakpoints].slice(0, 16), blockedSheets,
  })
})()
