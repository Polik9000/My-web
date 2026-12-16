import { routes, email, github, linkedIn, oris, athletics, raceLinks } from './links.mjs'
import { ones, orbit } from './diagrams.mjs'

const paths = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
}
export const icon = key => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`
export const link = (href, label, name = 'out', style = 'text-link') =>
  `<a class="${style}" href="${href}">${label}${icon(name)}</a>`

export function nav({ home, key, lang, t, alternate }) {
  const items = [
    ['projekty', t('Projekty','Projects')], ['sport', 'Sport'], ['o-mne', t('O mně','About me')],
    ['zkusenosti', t('Zkušenosti','Experience')], ['experimenty', t('Matematika','Maths')],
  ]
  const language = (code, name) => lang === code
    ? `<span lang="${code}" aria-current="true">${code.toUpperCase()}</span>`
    : `<a lang="${code}" hreflang="${code}" href="${alternate}" aria-label="${name}">${code.toUpperCase()}</a>`
  return `<header class="mast"><div class="wrap mast-in">
    <a class="brand" href="${key ? home : '#top'}" aria-label="Tobiáš Otta – ${t('úvod','home')}">Tobiáš Otta</a>
    <nav class="languages" aria-label="${t('Jazyk','Language')}">
      ${language('cs','CS – Čeština')}<span aria-hidden="true">/</span>${language('en','EN – English')}
    </nav>
    <button class="toggle" type="button" aria-controls="menu" aria-expanded="false" hidden><span>Menu</span>${icon('menu')}${icon('close')}</button>
    <nav id="menu" aria-label="${t('Hlavní navigace','Main navigation')}">
      ${items.map(([id,label])=>`<a href="${home}#${id}">${label}</a>`).join('')}
      ${link('#kontakt',t('Kontakt','Contact'),'out','contact-nav')}
    </nav>
  </div></header>`
}

export function cover(ctx, key, high = false) {
  if (key === 'collatz') return orbit(ctx)
  if (key === 'complexity') return ones(ctx)
  const {img} = ctx
  const decor = (name,cls) => img(name, '', cls, high)
  const contents = {
    kudy: () => `${decor('buzola','compass')}${ctx.key ? decor('ztraty','stats') : ''}`,
    ctu: () => `${decor('namesti','square') }${decor('ctu','ctulogo')}<div class="phones">${decor('mapa','phone2')}${decor('seznamka','phone1')}</div>`,
    nebe: () => `${decor('nebe','seal')}${decor('trasa','line-map')}${decor('profil','slope')}`,
    atlas: () => `${decor('atlas','atlas-shot')}`,
  }
  return `<div class="art art-${key}" aria-hidden="true">${contents[key]()}</div>`
}

export function bio({ img, t }) {
  return `<section class="about block wrap" id="o-mne">
    <h2>${t('O mně','About me')}</h2>
    <figure>${img('tobias',t('Tobiáš Otta před regálem s knihami.','Tobiáš Otta in front of a bookshelf.'))}
    <figcaption>Tobiáš Otta · Čtu ve městě</figcaption></figure>
    <div>
      <p class="lead">${t('Studuju na Gymnáziu Petra Bezruče ve Frýdku-Místku. Když zrovna neběhám s mapou, rád čtu a hraju ve studentské kapele.',
        'I study at Gymnázium Petra Bezruče in Frýdek-Místek. When I’m not out running with a map, I like to read and play in a student band.')}</p>
      <p>${t('Nejradši zkouším věci, které pak sám používám. Třeba když jsem chtěl o přestávce zjistit, do které učebny mám jít, udělal jsem si rozvrh přímo na hodinky.',
        'I like making things I’ll use myself. Between lessons I kept having to check which classroom to go to, so I put my timetable on my watch.')}</p>
      <h3>${t('Jak pracuju s AI','How I use AI')}</h3>
      <p>${t('U řady projektů píše velkou část kódu AI. Já vymýšlím, co má aplikace umět, navrhuju obrazovky, rozděluju práci na jednotlivé úkoly a testuju, jak to celé funguje. U matematiky si hlídám, co zatím vychází jen ve výpočtech a co už má důkaz.',
        'AI writes much of the code for several of my projects. I decide what the app should do, design the screens, break the work into tasks and test how the pieces fit together. In maths, I keep track of which ideas have numerical support and which ones have a proof.')}</p>
      ${link(github,t('Moje práce na GitHubu','My work on GitHub'))}
    </div></section>`
}

export function experience({ experiences, t }) {
  return `<section class="experience block wrap" id="zkusenosti"><h2>${t('Zkušenosti','Experience')}</h2>
    <div class="events">${experiences.map(([title,when,body])=>`<article>
      <span class="when">${when}</span><div><h3>${title}</h3><p>${body}</p></div>
    </article>`).join('')}</div></section>`
}

export function sport({ results, t }) {
  return `<section class="sport" id="sport"><div class="block wrap">
    <div class="sport-left"><h2>Sport</h2>
    <p>${t('Od dětství běhám orienťák za SKOB Frýdek-Místek. Na jaře 2025 jsem začal i s atletikou. Na dráze vím, kudy poběžím. V lese si cestu vybírám sám.',
      'I’ve been orienteering with SKOB Frýdek-Místek since I was a kid. In spring 2025 I took up athletics too. On the track I know where to run. In the forest I get to choose.')}</p>
    <div class="links">${link(oris,t('Profil v ORISu','Orienteering profile'))}${link(athletics,t('Karta atleta','Athletics results'))}</div></div>
    <div class="races">${results.map(([value, name, subtitle],i)=>`<a href="${raceLinks[i]}"><span>${name}<small>${subtitle}</small></span><strong>${value}</strong>${icon('out')}</a>`).join('')}</div>
    </div></section>`
}

export function experiments(ctx) {
  const {img, projects, smaller, t} = ctx
  return `<section class="experiments block wrap" id="experimenty"><h2>${t('Matematika a experimenty','Maths and experiments')}</h2>
    <div class="math">
      <div><h3>${projects.collatz.title}</h3>
      <p>${t('Sudé číslo vydělím dvěma. Liché vynásobím třemi a přičtu jedna. Dojdu vždycky k jedničce? Zkuste třeba číslo 27.',
        'Halve even numbers. Multiply odd ones by three and add one. Will I always reach 1? Try starting at 27.')}</p>
      <p>${t('V Leanu jsem s pomocí AI ověřil, že pokud platí Bařinův výpočet do 2<sup>71</sup>, musí mít každý netriviální kladný cyklus aspoň 115 lokálních minim.',
        'With AI’s help I used Lean to check a conditional result. Assuming Bařina’s verification up to 2<sup>71</sup>, any nontrivial positive cycle must have at least 115 local minima.')}</p>
      ${link(routes.collatz[0]+'/', t('Co se podařilo vyloučit','Which cycles can we rule out?'),'arrow')}</div>
      <div class="plot">
        <form id="sequence" hidden><label for="seed">${t('Počáteční číslo','Starting number')}</label><div><input id="seed" inputmode="numeric" name="seed" type="number" step="1" min="1" max="9999" value="27" required><button class="btn">${t('Spočítat','Calculate')} ${icon('arrow')}</button></div></form>
        <svg id="chart" role="img" aria-label="${t('Průběh Collatzovy posloupnosti','Collatz sequence')}" viewBox="0 0 440 150" preserveAspectRatio="none" hidden><path stroke="currentColor" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle r="4" fill="currentColor"/></svg>
        <output for="seed" aria-live="polite">${t('Pro číslo 27 stačí 111 kroků. Největší hodnota je 9 232.', 'Starting at 27 takes 111 steps. The highest value is 9,232.')}</output>
        <details class="sequence-detail" hidden><summary>${t('Zobrazit posloupnost','Show the sequence')}</summary><p></p></details>
      </div>
    </div>
    <div class="math lab-preview">
      ${ones(ctx)}
      <div><h3>${projects.complexity.title}</h3>
        <p>${projects.complexity.intro}</p>
        <p>${t('U čísel tvaru 2<sup>k</sup> − 1 hledám co nejkratší zápisy a zkouším, jak ověřit, že lepší už nenajdu.',
          'I look for the shortest expressions for numbers of the form 2<sup>k</sup> − 1 and ways to check that I can’t do better.')}</p>
        ${link(routes.complexity[0]+'/',t('Jak ověřuju výsledky','How I check the results'),'arrow')}
      </div>
    </div>
    <a class="atlas-preview" href="${routes.atlas[0]}/">${img('atlas','')}
    <div><h3>${projects.atlas.title}</h3><p>${projects.atlas.short}</p><span class="text-link">${t('Jak atlas funguje','How the atlas works')} ${icon('arrow')}</span></div></a>
    <div class="other"><h3>${t('Další projekty','Other projects')}</h3><div>${smaller.map(([title,body,url,image])=>`<details><summary>${title}${icon('plus')}</summary><p>${body}</p>${image?img(image,t('Rozhraní Agent Command Desk s náhledem změn.','Agent Command Desk showing a preview of code changes.')):''}${link(github+'/'+url,t('Projekt na GitHubu','View on GitHub'))}</details>`).join('')}</div></div>
    </section>`
}

export function footer({ t }) {
  return `<footer id="kontakt"><div class="wrap">
    <div class="talk"><h2>${t('Napište mi','Get in touch')}</h2>
      <p>${t('Máte nápad na spolupráci nebo jste zkusili některou z aplikací? Rád si přečtu, co vás napadlo.',
        'Have an idea for something we could work on together? Tried one of my apps? I’d love to hear what you think.')}</p>
      ${link('mailto:'+email,email,'out','mail')}
    </div>
    <div class="footline"><span>© Tobiáš Otta</span><div class="links">${link(github,'GitHub')}${link(linkedIn,'LinkedIn')}</div>${link('#top',t('Nahoru','Back to top'),'up')}</div>
    <details class="credits"><summary>${t('Fotografie a podklady','Photos and credits')}</summary>
      <p>${t('Portrét z','Portrait from the')} <a href="https://www.ctuvemeste.cz/kdo-jsme/">${t('medailonku dobrovolníků','volunteer profiles')}</a>. ${t('Fotografie festivalu','Festival photo')} © Jiří Bartek, 2026. ${t('Logo a snímky aplikace poskytuje','Logo and app screenshots from')} <a href="https://www.ctuvemeste.cz/pro-media/">Čtu ve městě</a>.</p>
      <p><a href="https://commons.wikimedia.org/wiki/File:Rann%C3%AD_Beskydy.jpg">Ranní Beskydy</a> © Rostislav Souček, 2023. ${t('Zmenšení, ořez a ztmavení. Snímek včetně úprav pod licencí','Resized, cropped and darkened. Original and adapted photo licensed under')} <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
      <p>${t('Ilustrace mapy s buzolou vznikla s pomocí AI. Trasa a výškový profil vycházejí z podkladů','I used AI for the map and compass illustration. Route and elevation profile adapted from')} <a href="https://nebepekloraj.eu/trasa.html">Nebe Peklo Ráj</a>. ${t('Snímky aplikací pocházejí z','App screenshots from')} <a href="${routes.kudy[1][0]}">Microsoft Store</a>, <a href="${routes.atlas[1][0]}">World Through Their Eyes</a> ${t('a','and')} <a href="${github}">${t('mých repozitářů','my repositories')}</a>.</p>
    </details>
  </div></footer>`
}
