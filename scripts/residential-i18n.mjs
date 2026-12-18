// Residential in seven languages.
//
// The English pages in public/residential/**/index.html are the source. For every other
// language this script writes a translated copy to public/residential/<lang>/**/index.html,
// using the tables in i18n/residential/*.json (rows: English text, then its six translations).
// A text with no translation stays in English, so an edit to an English page never breaks a
// translated one — it only shows up untranslated until the dictionary gets the new line.
//
// It also keeps three generated blocks in the English pages themselves (between I18N markers):
// hreflang links + language detection in <head>, the language list in the header, and the
// language row in the phone menu.
//
// Runs before every build (see package.json). The translated pages are build output: they are
// not committed (see .gitignore).
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.join(process.cwd(), 'public', 'residential')
const DICTS = path.join(process.cwd(), 'i18n', 'residential')
const SITE = 'https://www.belenko.design'
export const LANGS = {
  en: { flag: '🇬🇧', name: 'English', og: 'en_GB' },
  ru: { flag: '🇷🇺', name: 'Русский', og: 'ru_RU' },
  tr: { flag: '🇹🇷', name: 'Türkçe', og: 'tr_TR' },
  es: { flag: '🇪🇸', name: 'Español', og: 'es_ES' },
  hy: { flag: '🇦🇲', name: 'Հայերեն', og: 'hy_AM' },
  kk: { flag: '🇰🇿', name: 'Қазақша', og: 'kk_KZ' },
  uk: { flag: '🇺🇦', name: 'Українська', og: 'uk_UA' },
}
const OTHER = Object.keys(LANGS).filter((l) => l !== 'en')
// Pages written by hand in a language the site is not translated into (public/residential/az:
// the Azerbaijani Baku page). They are committed as they are and never processed here.
const HANDWRITTEN = ['az']
// order in the language menus: by number of speakers worldwide
const MENU = ['en', 'es', 'ru', 'tr', 'uk', 'kk', 'hy'].map((l) => [l, LANGS[l]])

const unescape = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ /g, '&nbsp;')
const escAttr = (s) => escText(s).replace(/"/g, '&quot;')
const norm = (s) => unescape(s).replace(/\s+/g, ' ').trim()
const urlOf = (lang, rel) => '/residential' + (lang === 'en' ? '' : '/' + lang) + (rel ? '/' + rel : '')

// ---- the generated blocks -------------------------------------------------------------
const headBlock = (lang, rel) => {
  const alt = Object.keys(LANGS).map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${urlOf(l, rel)}">`).join('\n')
  // First visit: a visitor whose browser is set to one of our languages is taken to that
  // version. A language picked in the menu is remembered and wins over the browser setting.
  const detect = lang === 'en'
    ? `<script>(function(){try{var L=${JSON.stringify(OTHER)},s=localStorage.getItem('bkLang'),w=s;if(!w){var n=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase().slice(0,2);if(L.indexOf(n)>-1)w=n}if(w&&w!=='en'&&L.indexOf(w)>-1)location.replace('/residential/'+w+location.pathname.replace(/^\\/residential/,'')+location.search+location.hash)}catch(e){}})();</script>\n`
    : ''
  return `<!--I18N-HEAD-->
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}${urlOf('en', rel)}">
${detect}<style>
.bk-lang{position:relative;font-family:Oswald,sans-serif;font-size:15px;letter-spacing:.08em;text-transform:uppercase}
.bk-lang summary{list-style:none;cursor:pointer;min-height:44px;display:flex;align-items:center;padding:0 4px}
.bk-lang summary::-webkit-details-marker{display:none}
.bk-lang summary::after{content:"";width:6px;height:6px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:translateY(-3px) rotate(45deg);margin-left:9px}
.bk-lang-list{position:absolute;top:100%;right:0;min-width:176px;padding:8px 20px;background:rgba(0,0,0,.88);display:flex;flex-direction:column;z-index:5}
.bk-lang-list a,.bk-menu-lang a{text-transform:none;letter-spacing:.04em;white-space:nowrap}
.bk-lang-list a{display:flex;align-items:center;min-height:42px;border-bottom:1px solid rgba(255,255,255,.14)}
.bk-lang-list a:last-child{border-bottom:0}
.bk-lang-list a[aria-current]{opacity:.45}
@media (max-width:899px){.bk-lang{display:none}}
.bk-menu-lang{display:flex;flex-wrap:nowrap;justify-content:space-between;gap:0;padding-top:64px}
.bk-menu .bk-menu-lang a{min-height:48px;min-width:40px;display:inline-flex;align-items:center;justify-content:center;border-bottom:2px solid transparent;font-size:28px;line-height:1;letter-spacing:0}
.bk-menu .bk-menu-lang a[aria-current]{border-bottom-color:currentColor}
${lang === 'en' ? '' : 'body{overflow-wrap:break-word}h1,h2,h3{overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto;white-space:normal !important}\n'}</style>
<script>document.addEventListener('click',function(e){var t=e.target,a=t.closest&&t.closest('a[data-lang]');if(a){try{localStorage.setItem('bkLang',a.getAttribute('data-lang'))}catch(_){}return}var d=document.querySelector('details.bk-lang[open]');if(d&&!(t.closest&&t.closest('details.bk-lang')))d.removeAttribute('open')});</script>
<!--/I18N-HEAD-->`
}
const links = (lang, rel) => MENU.map(([l, v]) =>
  `<a href="${urlOf(l, rel)}" data-lang="${l}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''}>${v.name}</a>`).join('')
const barBlock = (lang, rel) => `<!--I18N-LANG--><details class="bk-lang"><summary aria-label="Language">${lang.toUpperCase()}</summary><div class="bk-lang-list">${links(lang, rel)}</div></details><!--/I18N-LANG-->`
// phone menu: a row of flags under the menu items
const flags = (lang, rel) => MENU.map(([l, v]) =>
  `<a href="${urlOf(l, rel)}" data-lang="${l}" hreflang="${l}" aria-label="${v.name}" title="${v.name}"${l === lang ? ' aria-current="true"' : ''}>${v.flag}</a>`).join('')
const menuBlock = (lang, rel) => `<!--I18N-MLANG--><div class="bk-menu-lang">${flags(lang, rel)}</div><!--/I18N-MLANG-->`

const setBlock = (html, name, block, insert) => {
  const re = new RegExp(`<!--I18N-${name}-->[\\s\\S]*?<!--/I18N-${name}-->`)
  if (re.test(html)) return html.replace(re, () => block)
  return insert(html, block)
}
const withBlocks = (html, lang, rel) => {
  html = setBlock(html, 'HEAD', headBlock(lang, rel), (h, b) => h.replace('</head>', () => b + '\n</head>'))
  html = setBlock(html, 'LANG', barBlock(lang, rel), (h, b) => h.replace('<button type="button" class="bk-tip bk-burger"', () => b + '\n<button type="button" class="bk-tip bk-burger"'))
  html = setBlock(html, 'MLANG', menuBlock(lang, rel), (h, b) => h.replace(/(<div class="bk-menu" id="bkMenu" hidden>[\s\S]*?)(<\/div>)/, (m, a, c) => a + b + '\n' + c))
  return html
}

// ---- translation ----------------------------------------------------------------------
const ATTRS = ['alt', 'aria-label', 'placeholder', 'data-tip', 'title']
const META = /^(description|twitter:title|twitter:description|og:title|og:description|og:image:alt)$/
function translate(html, lang, dict, rel) {
  let total = 0, done = 0
  const t = (s) => {
    const k = norm(s)
    if (dict[k] != null) return dict[k]
    const m = k.match(/^Open photo (\d+) full screen$/)
    if (m && dict['Open photo {n} full screen']) return dict['Open photo {n} full screen'].replace('{n}', m[1])
    return null
  }
  const parts = html.split(/(<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<[^>]+>)/)
  // A paragraph that carries its own lang attribute (the search-phrase lines on the Locations
  // pages: Spanish, Russian, English …) is written in that language on purpose: it stays as it
  // is in every version and is not counted as untranslated text.
  let ownLang = false
  const out = parts.map((p, i) => {
    if (i % 2 === 0) {                                   // text between tags
      if (ownLang) return p
      if (!/[A-Za-z]/.test(p)) return p
      const lead = p.match(/^\s*/)[0], trail = p.match(/\s*$/)[0]
      const tr = t(p)
      total += norm(p).length
      if (tr == null) return p
      done += norm(p).length
      return lead + escText(tr) + trail
    }
    if (p.startsWith('<script')) {
      if (/application\/ld\+json/.test(p)) return p.replace(/"inLanguage": ?"en"/g, `"inLanguage": "${lang}"`)
      // interface strings written from the page's scripts: 'Sending…', 'Play', …
      return p.replace(/'((?:[^'\\\n]|\\.)*)'/g, (m, s) => {
        const tr = dict[s.replace(/\\'/g, "'")]
        return tr != null && /[A-Za-z]/.test(s) && !/^[a-z0-9_.:#\-\/ ]+$/.test(s) ? "'" + tr.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'" : m
      })
    }
    if (p === '</p>') ownLang = false
    else if (/^<p\b[^>]*\slang="/.test(p)) ownLang = true
    if (p.startsWith('<!--') || p.startsWith('<style') || p.startsWith('<svg') || p.startsWith('</')) return p
    // an opening tag: translate its texts
    let tag = p
    if (/^<meta\b/.test(tag)) {
      const key = (tag.match(/\b(?:name|property)="([^"]*)"/) || [])[1] || ''
      if (META.test(key)) tag = tag.replace(/\bcontent="([^"]*)"/, (m, v) => { const tr = t(v); return tr == null ? m : `content="${escAttr(tr)}"` })
      if (key === 'og:locale') tag = tag.replace(/\bcontent="[^"]*"/, `content="${LANGS[lang].og}"`)
      if (key === 'og:url') tag = tag.replace(/\bcontent="[^"]*"/, `content="${SITE}${urlOf(lang, rel)}"`)
      return tag
    }
    if (/^<html\b/.test(tag)) return tag.replace(/\blang="[^"]*"/, `lang="${lang}"`)
    if (/^<link\b/.test(tag) && /rel="canonical"/.test(tag)) return tag.replace(/\bhref="[^"]*"/, `href="${SITE}${urlOf(lang, rel)}"`)
    for (const a of ATTRS) {
      tag = tag.replace(new RegExp(`(\\s${a}=")([^"]*)(")`), (m, a1, v, a3) => { const tr = t(v); return tr == null ? m : a1 + escAttr(tr) + a3 })
    }
    // links inside Residential stay in the same language (files — pictures, films — do not move)
    if (!/data-lang=/.test(tag)) {
      tag = tag.replace(/(\s(?:href|action)=")\/residential((?:\/[^"#?.]*)?)((?:[#?][^"]*)?")/g, (m, a1, pth, rest) => `${a1}/residential/${lang}${pth}${rest}`)
    }
    return tag
  }).join('')
  return { html: out, cover: total ? done / total : 1 }
}

// ---- run ------------------------------------------------------------------------------
const pages = []
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (e.name !== 'mail' && !(dir === ROOT && (OTHER.includes(e.name) || HANDWRITTEN.includes(e.name)))) walk(p) }
    else if (e.name === 'index.html') pages.push(p)
  }
}
walk(ROOT)

// i18n/residential/*.json — arrays of rows [en, ru, tr, es, hy, kk, uk]; an empty cell = not translated yet
const ORDER = ['en', 'ru', 'tr', 'es', 'hy', 'kk', 'uk']
const dicts = Object.fromEntries(OTHER.map((l) => [l, {}]))
for (const f of fs.readdirSync(DICTS).filter((f) => f.endsWith('.json')).sort()) {
  for (const row of JSON.parse(fs.readFileSync(path.join(DICTS, f), 'utf8'))) {
    if (row.length !== ORDER.length) throw new Error(`${f}: a row needs ${ORDER.length} cells: ${row[0]}`)
    ORDER.forEach((l, i) => { if (i && row[i]) dicts[l][row[0]] = row[i] })
  }
}
const report = {}
for (const lang of OTHER) fs.rmSync(path.join(ROOT, lang), { recursive: true, force: true })
for (const file of pages) {
  const rel = path.relative(ROOT, path.dirname(file)).split(path.sep).join('/')
  const src = fs.readFileSync(file, 'utf8')
  const en = withBlocks(src, 'en', rel)
  if (en !== src) fs.writeFileSync(file, en)
  for (const lang of OTHER) {
    const dict = dicts[lang]
    let { html, cover } = translate(withBlocks(en, lang, rel), lang, dict, rel)
    if (lang === 'hy') {
      // Oswald and Inter have no Armenian letters: Noto Sans Armenian stands in for them
      html = html.replace(/Oswald, ?sans-serif/g, "Oswald, 'Noto Sans Armenian', sans-serif").replace(/Inter, ?sans-serif/g, "Inter, 'Noto Sans Armenian', sans-serif")
        .replace('<!--I18N-HEAD-->', '<!--I18N-HEAD-->\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@300;400&display=swap">')
    }
    // a page that is still mostly English is kept out of search in this language
    if (cover < 0.6) {
      html = /<meta name="robots"/.test(html)
        ? html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">')
        : html.replace('<!--I18N-HEAD-->', '<meta name="robots" content="noindex, follow">\n<!--I18N-HEAD-->')
    }
    const dest = path.join(ROOT, lang, rel, 'index.html')
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.writeFileSync(dest, html)
    ;(report[lang] ||= []).push([rel || '(home)', Math.round(cover * 100)])
  }
}
for (const [lang, rows] of Object.entries(report)) {
  const low = rows.filter((r) => r[1] < 60).map((r) => `${r[0]} ${r[1]}%`)
  console.log(`residential i18n: ${lang} — ${rows.length} pages` + (low.length ? `; mostly English (kept out of search): ${low.join(', ')}` : ''))
}
