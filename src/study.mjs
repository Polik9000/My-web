import { projects } from './content.mjs'
import { link, cover, icon } from './ui.mjs'

const captions = {
  tereny: 'Jak se mění tempo v různém terénu a sklonu. Snímek z Microsoft Store.',
  ztraty: 'Porovnání úseků závodu s osobním modelem. Snímek z Microsoft Store.',
  namesti: 'Čtenáři na náměstí Svobody ve Frýdku-Místku. Foto Jiří Bartek, 2026.',
  ctuapp: 'Knižní seznamka a mapa festivalových akcí. Snímky z webu Čtu ve městě.',
  atlas: 'Pohled na mapu z perspektivy latinské křesťanské Evropy v prototypu atlasu.',
  srovnani: 'Porovnání dvou pohledů ve stejném roce. Ukázka z prototypu atlasu.',
  trasa: 'Výškový profil připravované trasy z webu Nebe Peklo Ráj. Délka se ještě může změnit.',
}

function figure({ img, base }, name) {
  let media
  if (name==='ctuapp') media = `<div class="duo">${img('seznamka','Doporučené knihy a ovládání seznamky.') }${img('mapa','Mapa s místy konání festivalu.')}</div>`
  else if (name==='trasa') media = `<div class="profile-img">${img('profil','Od Orlických hor přes údolí Pekla do Českého ráje.')}<div><span>Nebe</span><span>Peklo</span><span>Ráj</span></div></div>`
  else media = `<a href="${base}assets/img/${name}.webp" aria-label="Otevřít v plné velikosti – ${captions[name]}">${img(name, captions[name].split('. ')[0])}${icon('out')}</a>`
  return `<figure>${media}<figcaption>${captions[name]}</figcaption></figure>`
}

export function study(ctx) {
  const {key,home} = ctx
  const p = projects[key]
  const order = Object.keys(projects)
  const next = projects[order[(order.indexOf(key)+1)%order.length]]
  const links = p.links.map(([label,href],i)=>link(href,label,'out',!i?'btn':'text-link')).join('')
  return `<article class="study wrap">
    ${link(home+'#projekty', 'Zpět na projekty','back','back')}
    <div class="study-head"><div class="study-text">
      <span class="kind">${p.kind}</span><h1>${p.title}</h1>
      <p class="lead">${p.intro}</p>
      <div class="links">${links}</div></div>${cover(ctx,key,true)}
    </div>
    <div class="study-body">
      ${p.sections.map(([title,text,name])=>`<section><div class="prose"><h2>${title}</h2><p>${text}</p></div>${name ? figure(ctx,name) : ''}</section>`).join('')}
      <div class="prose links">${links}</div>
    </div>
    <a class="next" href="${home}${next.slug}/"><div><small>Další projekt</small>${next.title}</div>${icon('arrow')}</a>
  </article>`
}
