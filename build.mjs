import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { projects, github, linkedIn } from './src/content.mjs'
import { nav, footer } from './src/ui.mjs'
import { study } from './src/study.mjs'
import { homePage } from './src/layouts.mjs'

const dist = new URL('./_site/', import.meta.url)
const site = (process.env.SITE_URL || 'https://tobiasotta.cz').replace(/\/+$/, '') + '/'
const dimensions = {
  'tobias.jpg':[800,800], 'namesti.webp':[1480,874],
  'ztraty.webp':[1480,771], 'tereny.webp':[1480,786], 'buzola.webp':[1100,733],
  'mapa.webp':[300,617], 'seznamka.webp':[300,617], 'ctu.png':[550,569],
  'nebe.svg':[120,120], 'profil.svg':[1000,260], 'trasa.svg':[1000,494],
  'atlas.webp':[1440,900], 'srovnani.webp':[1440,900], 'desk.webp':[1000,582],
  'beskydy.webp':[2400,1350],
}
function image(base, name, alt, cls = '', high = false) {
  const file=Object.keys(dimensions).find(f=>f.startsWith(name+'.'))
  const [w,h]=dimensions[file]
  return `<img src="${base}assets/img/${file}" alt="${alt}" width="${w}" height="${h}" class="${cls}" ${high?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
}

const weight = {'dm-sans':'100 1000','barlow-condensed':'800'}
function faces(name) {
  return ['latin','latin-ext'].map(lang =>
    `@font-face{font-family:"${name}";font-weight:${weight[name]};font-display:swap;src:url("fonts/${name}-${lang}.woff2") format("woff2");${lang==='latin-ext'?'unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C4,U+20C6-20FF,U+2113,U+2C60-2C7F,U+A720-A7FF;':''}}`).join('\n')
}

function page(key = '') {
  const project = projects[key]
  const path = project ? project.slug + '/' : ''
  const base = project ? '../' : './'
  const home = project ? '../' : ''
  const ctx = { key, home, base, img:image.bind(null,base) }
  const title = project ? project.title+' – Tobiáš Otta' : 'Tobiáš Otta – student z Frýdku-Místku'
  const description = project?.short || 'Běhám orienťák, pomáhám pořádat Čtu ve městě a vyvíjím aplikace. Přečtěte si, jak moje projekty vznikají, nebo si zkuste matematický experiment.'
  const json = {'@context':'https://schema.org','@type':'ProfilePage',url:site,mainEntity:{
    '@type':'Person',name:'Tobiáš Otta',url:site,image:site+'assets/img/tobias.jpg',sameAs:[github,linkedIn]}}
  const html = `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#10201e">
  <link rel="canonical" href="${site}${path}">
  <meta property="og:locale" content="cs_CZ">
  <meta property="og:type" content="${key?'article':'website'}">
  <meta property="og:site_name" content="Tobiáš Otta">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${site}${path}">
  <meta property="og:image" content="${site}assets/img/${key||'hrebeny'}-share.jpg">
  <meta property="og:image:alt" content="${title}">
  <meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="data:,">
  ${!key ? `<script type="application/ld+json">${JSON.stringify(json)}</script>` : ''}
  <link rel="stylesheet" href="${base}assets/hrebeny.css?v=${revision}">
  <script src="${base}assets/app.js?v=${revision}" defer></script>
</head>
<body class="${key?'case':'home'}" id="top">
  <a class="skip" href="#main">Přeskočit na obsah</a>
  ${nav(ctx)}
  <main id="main">${key?study(ctx):homePage(ctx)}</main>
  ${footer()}
</body></html>`
  mkdirSync(new URL(path,dist),{recursive:true})
  emit(path+'index.html',html)
  redirectOldLink(path, title)
}

// Keep already shared links to the former /hrebeny/ preview working on Pages
// and on a custom domain. The destination is fixed at build time.
function redirectOldLink(path, title) {
  const from = 'hrebeny/' + path
  const to = path ? '../../' + path : '../'
  mkdirSync(new URL(from,dist),{recursive:true})
  emit(from+'index.html',`<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="canonical" href="${site}${path}">
  <meta name="robots" content="noindex,follow">
  <script>location.replace('${to}' + location.search + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript>
</head>
<body><main><a href="${to}">${title}</a></main></body>
</html>`)
}

function emit(file,data) {writeFileSync(new URL(file,dist),data)}
rmSync(dist,{recursive:true,force:true})
cpSync(new URL('./assets/',import.meta.url),new URL('assets/',dist),{recursive:true})
const css = name => readFileSync(new URL('./src/'+name+'.css', import.meta.url),'utf8')
const styles = [faces('dm-sans'), faces('barlow-condensed'), css('base'), css('hrebeny')].join('\n')
const revision = createHash('sha256').update(styles).update(readFileSync(new URL('assets/app.js',dist))).digest('hex').slice(0,10)
emit('assets/hrebeny.css',styles)
page()
for (const key of Object.keys(projects)) page(key)
emit('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...Object.values(projects).map(p=>p.slug+'/')].map(path=>`  <url><loc>${site}${path}</loc></url>`).join('\n')}
</urlset>`)
emit('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`)
emit('.nojekyll','')
console.log('Built portfolio for',site)
