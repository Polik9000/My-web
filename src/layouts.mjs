import { projects, github } from './content.mjs'
import { icon, link, bio, experience, sport, experiments, cover, workLink } from './ui.mjs'

const cutout = ctx => `<div class="portrait">
  <svg viewBox="0 0 640 560" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tobiáš Otta">
    <defs>
      <clipPath id="portrait-edge"><path d="M104 768 78 800H650L636 739 705 709Q683 628 660 568C642 523 598 506 583 499L540 480 517 452 506 451Q505 400 524 346L534 309Q548 307 545 275L544 246 550 226 544 213 545 170 539 138 533 135 531 115 520 103 512 87 492 77 487 69 451 58 432 58 415 48 386 45 365 49 351 58 345 70 324 81 321 91 308 92 305 114 299 125 302 133 293 153 295 167 291 177 298 202 301 246 311 271Q317 326 339 321L356 366 359 408 352 442 330 455 325 465 295 473 254 492 244 504Q222 505 194 536L183 551 104 768Z"/></clipPath>
      <clipPath id="portrait-base"><path d="M44 0H602V315A267 229 0 0 1 68 315Z"/></clipPath>
    </defs>
    <path d="M71 326C48 205 152 114 289 90C424 66 532 101 565 231C603 383 495 520 352 538C203 558 96 455 71 326Z" fill="currentColor"/>
    <g clip-path="url(#portrait-base)">
      <g transform="translate(40 -10) scale(.695)"><image href="${ctx.base}assets/img/tobias.jpg" width="800" height="800" clip-path="url(#portrait-edge)"/></g>
    </g>
    <g class="sketch" fill="none" stroke="currentColor" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M147 94 118 68m49 10-13-41m33 34 4-23"/>
      <path d="M473 53q55-23 84 1c28 23-25 34-28 9-5-26 56-23 78 23m-24-9 25 11 2-23" stroke-width="4" transform="translate(-19 1)"/>
      <path d="M53 364q-34 51-16 66c19 15 38 1 54-22m-6 28 7-30-30 6" stroke-width="4"/>
      <g transform="translate(499 389) rotate(13)">
        <path fill="white" d="M5 10Q32 5 54 19Q76 1 104 5L102 72Q76 66 54 84Q39 70 5 75Z"/>
        <path d="M54 19 54 81M18 27l20 3m-20 11 16 2m34-15 22-6M68 41l18-5" stroke-width="4"/>
      </g>
    </g>
  </svg>
</div>`

function podpis(ctx) {
  return `<div class="hello wrap">
    <div class="hello-text"><span class="hand">Ahoj, já jsem</span>
      <h1>Tobiáš Otta<span>.</span></h1>
      <p>Jsem student z Frýdku-Místku. Běhám orienťák, pomáhám pořádat festival Čtu ve městě a ve volnu vyvíjím aplikace pro běžce i čtenáře.</p>
      <div class="links">${link('#projekty','Moje projekty','down','btn')}${link('#o-mne','Více o mně','arrow')}</div>
    </div>${cutout(ctx)}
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

const noteLine = `<svg aria-hidden="true" viewBox="0 0 306 23" preserveAspectRatio="none"><path fill="currentColor" d="M4 13Q127-6 277 6C291 7 315 13 300 15Q240 10 151 15Q31 23 9 22Q-3 22 4 13Z"/></svg>`

function zapisnik(ctx) {
  const {img} = ctx
  const entries = [
    ['kudy', 'Po závodě', 'Jak to počítám'],
    ['ctu', 'Mezi knížkami', 'O festivalu i aplikaci'],
    ['nebe', 'Na cestě', 'Kam vede trasa'],
    ['atlas', 'Nad mapou', 'Nahlédnout do atlasu'],
  ]
  return `<div class="desk-intro wrap">
    <a href="#o-mne" class="print taped" aria-label="To jsem já! Více o mně">${img('tobias','Tobiáš Otta mezi knihami.', '', true)}<span class="hand">To jsem já! ${icon('up')}</span></a>
    <div class="book-title"><h1>Co dělám<br><span>po škole?${noteLine}</span></h1>
    <p>Běhám <a href="#sport">orienťák</a>, hraju v kapele a pomáhám pořádat <a href="${projects.ctu.slug}/">Čtu ve městě</a>. Ze závodů i z festivalu si nosím nápady na aplikace.</p>
    ${link('#projekty','Listovat zápisníkem','down','btn')}</div>
    <a href="${projects.kudy.slug}/" class="fold">
      ${img('buzola','', '',true)}<span class="hand">Kudy jsem měl běžet?</span>
      <svg viewBox="0 0 110 76" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 71C63 67 19 15 40 22C59 28 32 64 74 42Q92 33 104 6M82 15 105 5 106 26"/></svg>
    </a>
  </div>
  <section class="pages wrap" id="projekty"><h2>Na čem pracuju</h2>
    ${entries.map(([key,note,cta])=>{
      const p=projects[key]
      return `<a class="paper ${key}" href="${p.slug}/">
        <div class="taped sample">${cover(ctx,key)}</div>
        <div><span class="hand">${note}</span><h3>${p.title}</h3><p>${p.short}</p><span class="text-link">${cta} ${icon('arrow')}</span></div></a>`
    }).join('')}
  </section>${experiments(ctx,false)}${bio(ctx)}${sport(ctx)}${experience()}`
}

function galerie(ctx) {
  const order = ['ctu','kudy','atlas','nebe']
  return `<section class="gallery wrap" id="projekty">
    <div class="gallery-title"><h1>Vybrané projekty</h1><div class="controls" hidden>
      <button class="round" data-step="-1" aria-label="Předchozí projekt">${icon('back')}</button>
      <button class="round" data-step="1" aria-label="Následující projekt">${icon('arrow')}</button>
    </div></div>
    <div class="slides">
    ${order.map((key,i)=>{
      const p=projects[key]
      return `<article class="slide ${key}" id="slide-${key}">
        <a href="${p.slug}/" class="poster">${cover(ctx,key,!i)}
          <div class="legend"><div><h2>${p.title}</h2><p class="caption">${p.kind}</p><p class="synopsis">${p.short}</p></div>
          <span class="btn"><span>O projektu</span>${icon('arrow')}</span></div>
        </a>
      </article>`
    }).join('')}</div>
    <div class="reel" role="group" aria-label="Vybrat projekt" hidden>${order.map(key=>`<button aria-controls="slide-${key}" type="button">${ctx.img(({ctu:'namesti',kudy:'buzola',atlas:'atlas',nebe:'nebe'})[key],'')}<span>${projects[key].title}</span></button>`).join('')}</div>
  </section>
  ${experiments(ctx,false)}${bio(ctx)}${experience()}${sport(ctx)}`
}

export const layouts = {podpis,hrebeny,zapisnik,galerie}
