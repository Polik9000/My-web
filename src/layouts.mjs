import { projects } from './content.mjs'
import { icon, link, bio, experience, sport, experiments, cover } from './ui.mjs'

export function homePage(ctx) {
  const {img, base} = ctx
  return `<div class="ridge">
    <picture><source media="(max-width: 760px)" srcset="${base}assets/img/beskydy-s.webp">${img('beskydy','','',true)}</picture>
    <div class="wrap ridge-in">
      <div class="ridge-title"><span class="place">${icon('pin')} Frýdek-Místek</span>
        <h1>Tobiáš Otta</h1>
        <p>Studuju na gymplu, běhám s mapou a pomáhám pořádat Čtu ve městě. Ze závodů i z festivalu si nosím domů nápady na aplikace.</p>
      </div>
      <div class="ridge-bottom">${link('#projekty','Objevit projekty','down','btn')}<span>Výhled z Lysé hory <small>Foto Rostislav Souček</small></span></div>
    </div>
  </div>
  <section class="stories block wrap" id="projekty">
    <h2>Moje projekty</h2>
    ${['kudy','ctu','nebe'].map(key=>{
      const p=projects[key]
      return `<article class="story">${cover(ctx,key)}
        <div><span class="kind">${p.kind}</span><h3>${p.title}</h3>
        <p>${p.intro}</p>${link(p.slug+'/','Přečíst příběh','arrow')}</div></article>`
    }).join('')}
  </section>${sport()}${bio(ctx)}${experience()}${experiments(ctx)}`
}
