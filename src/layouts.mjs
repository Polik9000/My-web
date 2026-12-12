import { projects, github } from './content.mjs'
import { icon, link, bio, experience, sport, experiments, cover, workLink } from './ui.mjs'

function podpis(ctx) {
  return `<div class="hello wrap">
    <div class="hello-text">
      <h1>Tobiáš Otta<span>.</span></h1>
      <p>Studuju ve Frýdku-Místku, běhám orienťák a pomáhám pořádat festival Čtu ve městě. Pro běžce i čtenáře vyvíjím aplikace.</p>
      <div class="links">${link('#projekty','Moje projekty','down','btn')}${link('#o-mne','Více o mně','arrow')}</div>
    </div>
    ${ctx.img('tobias','Tobiáš Otta před regálem s knihami.', 'portrait', true)}
  </div>
  <section class="workshop wrap" id="projekty"><div class="section-title"><h2>Vybrané projekty</h2>${link(github,'GitHub')}</div>
    <div class="work-pair">${workLink(ctx,'kudy')}${workLink(ctx,'ctu')}</div>
    <a class="strip" href="${projects.nebe.slug}/">
      <div><h3>Nebe Peklo Ráj</h3><p>${projects.nebe.short}</p><span class="text-link">Jak výzva vzniká ${icon('arrow')}</span></div>
      ${cover(ctx,'nebe')}
    </a>
  </section>${bio(ctx)}${experience()}${sport(ctx)}${experiments(ctx)}`
}

function hrebeny(ctx) {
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
  </section>${sport(ctx)}${bio(ctx)}${experience()}${experiments(ctx)}`
}

export const layouts = {podpis,hrebeny}
