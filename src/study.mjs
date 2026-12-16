import { routes } from './links.mjs'
import { counts } from './research.mjs'
import { link, cover, icon } from './ui.mjs'

const captions = {
  tereny: ['Jak se mění tempo v různém terénu a sklonu. Snímek z Microsoft Store.', 'Pace on different surfaces and gradients. Screenshot from Microsoft Store.'],
  ztraty: ['Porovnání úseků závodu s osobním modelem. Snímek z Microsoft Store.', 'Race legs compared with a personal pace model. Screenshot from Microsoft Store.'],
  namesti: ['Čtenáři na náměstí Svobody ve Frýdku-Místku. Foto Jiří Bartek, 2026.', 'Readers in náměstí Svobody in Frýdek-Místek. Photo by Jiří Bartek, 2026.'],
  ctuapp: ['Knižní seznamka a mapa festivalových akcí. Snímky z webu Čtu ve městě.', 'Book recommendations and a map of festival events. Screenshots from Čtu ve městě.'],
  atlas: ['Řím v roce 100 n. l. Pohled obchodníka s oddělenými doklady a odhady.', 'Rome in 100 CE. A merchant’s view with documented evidence and estimates shown separately.'],
  srovnani: ['Řím a Čína za dynastie Chan v roce 100 n. l.', 'Rome and Han China in 100 CE.'],
  trasa: ['Výškový profil připravované trasy z webu Nebe Peklo Ráj. Délka se ještě může změnit.', 'Elevation profile from the Nebe Peklo Ráj website. The distance may still change.'],
}

function bounds({ t }) {
  return `<table class="bounds">
    <caption>${t('Zápisy čísel 2<sup>k</sup> − 1 a stav ověření','Expressions for 2<sup>k</sup> − 1 and supporting evidence')}</caption>
    <thead><tr><th scope="col">k</th><th scope="col">${t('Jedniček','Ones')}</th><th scope="col">${t('Ověřené meze','Bounds checked')}</th></tr></thead>
    <tbody>${counts.map(([k,n,cert])=>`<tr><th scope="row">${k}</th><td>${n}</td><td>${cert?t('Obě, dolní s certifikátem','Both, with a lower-bound certificate'):t('Jen horní mez','Upper bound only')}</td></tr>`).join('')}</tbody>
  </table>`
}

function figure({ img, base, lang, t }, name) {
  const caption = t(...captions[name])
  let media
  if (name==='ctuapp') media = `<div class="duo">${img('seznamka',t('Doporučené knihy a ovládání seznamky.','Book suggestions and swipe controls.'))}${img('mapa',t('Mapa s místy konání festivalu.','Map of festival venues.'))}</div>`
  else if (name==='trasa') media = `<div class="profile-img">${img('profil',t('Od Orlických hor přes údolí Pekla do Českého ráje.','From the Orlické Mountains through the Peklo valley to the Bohemian Paradise.'))}<div><span>Nebe</span><span>Peklo</span><span>Ráj</span></div></div>`
  else {
    const file = lang === 'en' && ['atlas','srovnani'].includes(name) ? name+'-en' : name
    media = `<a href="${base}assets/img/${file}.webp" aria-label="${t('Otevřít v plné velikosti','View full size')} – ${caption}">${img(name,caption)}${icon('out')}</a>`
  }
  return `<figure>${media}<figcaption>${caption}</figcaption></figure>`
}

export function study(ctx) {
  const {key, home, projects, t} = ctx
  const p = projects[key]
  const order = Object.keys(routes)
  const next = order[(order.indexOf(key)+1)%order.length]
  const links = routes[key][1].map((href,i)=>link(href,p.actions[i],href.startsWith('https:')?'out':'arrow',!i?'btn':'text-link')).join('')
  const maths = key === 'collatz' || key === 'complexity'
  const back = maths ? ['experimenty', t('Zpět k matematice','Back to maths')] : ['projekty',t('Zpět na projekty','Back to projects')]
  return `<article class="study wrap">
    ${link(home+'#'+back[0],back[1],'back','back')}
    <div class="study-head"><div class="study-text">
      <span class="kind">${p.kind}</span><h1>${p.title}</h1>
      <p class="lead">${p.intro}</p>
      <div class="links">${links}</div></div>${cover(ctx,key,true)}
    </div>
    <div class="study-body">
      ${p.sections.map(([title,text,name])=>`<section><div class="prose"><h2>${title}</h2><p>${text}</p>${name==='bounds'?bounds(ctx):''}</div>${name && name!=='bounds' ? figure(ctx,name) : ''}</section>`).join('')}
      <div class="prose links">${links}</div>
    </div>
    <a class="next" href="${home}${routes[next][0]}/"><div><small>${t('Další projekt','Next project')}</small>${projects[next].title}</div>${icon('arrow')}</a>
  </article>`
}
