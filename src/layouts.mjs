import { routes, email } from './links.mjs'
import { icon, link, bio, experience, sport, experiments, cover } from './ui.mjs'

export function homePage(ctx) {
  const {img, base, projects, t} = ctx
  return `<div class="ridge">
    <picture><source media="(max-width: 760px)" srcset="${base}assets/img/beskydy-s.webp">${img('beskydy','','',true)}</picture>
    <div class="wrap ridge-in">
      <div class="ridge-title"><span class="place">${icon('pin')} Frýdek-Místek</span>
        <h1>Tobiáš Otta</h1>
        <p>${t('Studuju na gymplu, běhám s mapou a pomáhám pořádat Čtu ve městě. Ze závodů i z festivalu si nosím domů nápady na aplikace.',
          'I’m a secondary school student in Czechia. I run orienteering races and help organise a reading festival called Čtu ve městě. Both give me ideas for apps.')}</p>
      </div>
      <div class="ridge-bottom">${link('#projekty',t('Objevit projekty','See my projects'),'down','btn')}<span>${t('Výhled z Lysé hory','View from Lysá hora')} <small>${t('Foto','Photo by')} Rostislav Souček</small></span></div>
    </div>
  </div>
  <section class="hire wrap" aria-labelledby="hire-title">
    <h2 id="hire-title">${t('Hledám brigádu na DPP','Looking for a part-time job')}</h2>
    <p>${t('Weby, grafika a správa obsahu, z domova nebo na Frýdecko-Místecku. Zhruba 5–8 hodin týdně.',
      'Websites, graphics and content management, remotely or around Frýdek-Místek, about 5–8 hours a week (Czech DPP contract).')}</p>
    ${link('mailto:'+email,t('Napište mi','Email me'),'out')}
  </section>
  <section class="stories block wrap" id="projekty">
    <h2>${t('Moje projekty','My projects')}</h2>
    ${['kudy','ctu','nebe'].map(key=>{
      const p=projects[key]
      return `<article class="story">${cover(ctx,key)}
        <div><span class="kind">${p.kind}</span><h3>${p.title}</h3>
        <p>${p.intro}</p>${link(routes[key][0]+'/',t('Přečíst příběh','Read the story'),'arrow')}</div></article>`
    }).join('')}
  </section>${sport(ctx)}${bio(ctx)}${experience(ctx)}${experiments(ctx)}`
}
