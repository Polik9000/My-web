import { themes, projects, smaller, experiences, results, email, github, linkedIn, oris, athletics } from './content.mjs'

const paths = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
}
export const icon = key => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`
export const link = (href, label, name = 'out', style = 'text-link') =>
  `<a class="${style}" href="${href}">${label}${icon(name)}</a>`

export function selector(t, path, base) {
  return `<nav class="selector" aria-label="Přepnout návrh webu">
    <button class="selector-toggle" aria-label="Sbalit přepínač návrhů" aria-controls="choices" aria-expanded="true" hidden>${icon('layers')}</button>
    <div id="choices"><span>Návrh</span>${themes.map((other, i) => {
      const letter = 'ABCD'[i]
      return `<a href="${base}${other.dir}${path}" ${t === other ? 'aria-current="page"' : ''}
        aria-label="${letter} · ${other.label}" title="${other.label}">${letter}</a>`
    }).join('')}</div>
  </nav>`
}

const marks = {
  podpis: `<svg class="inkmark" aria-hidden="true" viewBox="0 0 68 45" fill="none" stroke="currentColor" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 14Q20 5 43 5M27 8Q16 23 14 39M25 29C38 13 35 40 26 34C17 28 44 14 57 16Q70 19 48 27Q37 31 39 36Q43 40 65 29"/>
  </svg>`,
  hrebeny: `<svg class="summit" aria-hidden="true" viewBox="0 0 54 34" fill="currentColor"><path d="M1 31 22 2h7L8 31Zm12 0L32 5l20 26h-9L32 16 21 31Zm13 0 6-9 6 9Z"/></svg>`,
  zapisnik: `<svg class="star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v34M3 20h34M8 8l24 24M8 32 32 8" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/></svg>`,
  galerie: '',
}
export function nav(ctx) {
  const { theme, home, key, img } = ctx
  const trail = theme.id === 'hrebeny', book = theme.id === 'zapisnik', gallery = theme.id === 'galerie'
  const items = [['projekty', 'Projekty'], ['o-mne', 'O mně'], ['zkusenosti', 'Zkušenosti'], ['sport','Sport'], ['experimenty','Experimenty']]
  const order = gallery ? [0,4,1,2,3] : book ? [0,4,1,3,2] : trail ? [0,3,1,2,4] : [0,1,2,3,4]
  return `<header class="mast"><div class="wrap mast-in">
    <a class="brand" href="${key ? home : '#top'}" aria-label="Tobiáš Otta – úvod">${marks[theme.id]}${gallery ? img('tobias','', 'avatar',true) : ''}<span>Tobiáš Otta</span></a>
    ${gallery ? `<p class="rail-intro">Studuju ve Frýdku-Místku. <a href="${home}#sport">Běhám s mapou</a>, pomáhám pořádat <a href="${home}${projects.ctu.slug}/">Čtu ve městě</a> a vyvíjím aplikace.</p>` : ''}
    <button class="toggle" type="button" aria-controls="menu" aria-expanded="false" hidden><span>Menu</span>${icon('menu')}${icon('close')}</button>
    <nav id="menu" aria-label="Hlavní navigace">
      ${order.map(i=>`<a href="${home}#${items[i][0]}">${items[i][1]}</a>`).join('')}
      ${link('#kontakt',trail ? 'Kontakt' : 'Napsat mi',gallery || book ? 'mail' : 'out','contact-nav')}
    </nav>
    ${gallery ? `<div class="rail-links">${link(github,'GitHub')}${link(linkedIn,'LinkedIn')}</div>` : ''}
  </div></header>`
}

export function cover(ctx, key, high = false) {
  const {img} = ctx
  const decor = (name,cls) => img(name, '', cls, high)
  const contents = {
    kudy: () => `${decor('buzola','compass')}${decor('ztraty','stats')}`,
    ctu: () => `${decor('namesti','square') }${decor('ctu','ctulogo')}<div class="phones">${decor('mapa','phone2')}${decor('seznamka','phone1')}</div>`,
    nebe: () => `${decor('nebe','seal')}${decor('trasa','line-map')}${decor('profil','slope')}`,
    atlas: () => `${decor('atlas','atlas-shot')}`,
  }
  return `<div class="art art-${key}" aria-hidden="true">${contents[key]()}</div>`
}

export function workLink(ctx,key, extra = '') {
  const p = projects[key]
  return `<a class="work ${key} ${extra}" href="${ctx.home}${p.slug}/">
    ${cover(ctx,key)}
    <div class="work-bottom"><div><h3>${p.title}</h3><span>${p.kind}</span></div><i class="round">${icon('arrow')}</i></div>
  </a>`
}
export function bio(ctx) {
  const { img, theme } = ctx
  const a = ['podpis','zapisnik'].includes(theme.id)
  return `<section class="about block wrap" id="o-mne">
    <figure>${a ? img('kapitola','Tým dobrovolníků Čtu ve městě v knihkupectví Kapitola.') : img('tobias','Tobiáš Otta před regálem s knihami.')}
    <figcaption>${a ? 'Tým Čtu ve městě v knihkupectví Kapitola' : 'Tobiáš Otta · Čtu ve městě'}</figcaption></figure>
    <div><h2>O mně</h2>
      <p class="lead">Studuju na Gymnáziu Petra Bezruče ve Frýdku-Místku. Když zrovna neběhám s mapou, rád čtu a hraju ve studentské kapele.</p>
      <p>Nejradši zkouším věci, které pak sám používám. Třeba když jsem chtěl o přestávce zjistit, do které učebny mám jít, udělal jsem si rozvrh přímo na hodinky.</p>
      <h3>Jak pracuju s AI</h3>
      <p>U řady projektů píše velkou část kódu AI. Já vymýšlím, co má aplikace umět, navrhuju obrazovky, propojuju jednotlivé části a testuju, co funguje. U matematiky se snažím každý slibný nápad ověřit výpočtem nebo důkazem.</p>
      ${link(github,'Moje práce na GitHubu')}
    </div></section>`
}

export function experience() {
  return `<section class="experience block wrap" id="zkusenosti"><h2>Zkušenosti</h2>
    <div class="events">${experiences.map(([title,when,body])=>`<article>
      <span class="when">${when}</span><div><h3>${title}</h3><p>${body}</p></div>
    </article>`).join('')}</div></section>`
}

export function sport(ctx) {
  return `<section class="sport" id="sport"><div class="block wrap">
    <div class="sport-left"><h2>Sport</h2>
    <p>Od dětství běhám orienťák za SKOB Frýdek-Místek. Na jaře 2025 jsem začal i s atletikou. Na dráze vím, kudy poběžím. V lese si cestu vybírám sám.</p>
    <div class="links">${link(oris,'Profil v ORISu')}${link(athletics,'Karta atleta')}</div></div>
    <div class="races">${results.map(([value, name, subtitle, url])=>`<a href="${url}"><span>${name}<small>${subtitle}</small></span><strong>${value}</strong>${icon('out')}</a>`).join('')}</div>
    </div></section>`
}

export function experiments(ctx, showAtlas = true) {
  const {img,home} = ctx
  return `<section class="experiments block wrap" id="experimenty"><h2>Experimenty</h2>
    <div class="math">
      <div><h3>Skončí každé číslo u jedničky?</h3>
      <p>Sudé číslo vydělím dvěma. Liché vynásobím třemi a přičtu jedna. A pak znovu. U Collatzovy domněnky zkoumám, co se dá předpovědět z posledních číslic v dvojkovém zápisu.</p>
      <p>Na jednotlivých číslech se dá postup snadno zkusit. Důkaz pro všechna čísla pořád chybí.</p>
      ${link(github+'/Collatz-conjecture', 'Moje výpočty a poznámky')}</div>
      <div class="plot">
        <form id="sequence" hidden><label for="seed">Počáteční číslo</label><div><input id="seed" inputmode="numeric" name="seed" type="number" step="1" min="1" max="9999" value="27" required><button class="btn">Spočítat ${icon('arrow')}</button></div></form>
        <svg id="chart" role="img" aria-label="Průběh Collatzovy posloupnosti" viewBox="0 0 440 150" preserveAspectRatio="none" hidden><path stroke="currentColor" fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle r="4" fill="currentColor"/></svg>
        <output for="seed" aria-live="polite">Pro číslo 27 stačí 111 kroků. Největší hodnota je 9 232.</output>
        <details class="sequence-detail" hidden><summary>Zobrazit posloupnost</summary><p></p></details>
      </div>
    </div>
    ${showAtlas ? `<a class="atlas-preview" href="${home}${projects.atlas.slug}/">${img('atlas','','')}
    <div><h3>${projects.atlas.title}</h3><p>${projects.atlas.short}</p><span class="text-link">Jak atlas vzniká ${icon('arrow')}</span></div></a>` : ''}
    <div class="other"><h3>Další projekty</h3><div>${smaller.map(([title,body,url,image])=>`<details><summary>${title}${icon('plus')}</summary><p>${body}</p>${image?img(image,'Rozhraní Agent Command Desk s náhledem změn.'):''}${link(github+'/'+url, 'Projekt na GitHubu')}</details>`).join('')}</div></div>
    </section>`
}

export function footer(ctx) {
  const {theme} = ctx
  return `<footer id="kontakt"><div class="wrap">
    <div class="talk"><h2>${theme.id==='zapisnik'?'Napište mi!':'Napište mi'}</h2>
      <p>Máte nápad na spolupráci nebo jste zkusili některou z aplikací? Rád si přečtu, co vás napadlo.</p>
      ${link('mailto:'+email,email,'out','mail')}
    </div>
    <div class="footline"><span>© Tobiáš Otta</span><div class="links">${link(github,'GitHub')}${link(linkedIn,'LinkedIn')}</div>${link('#top','Nahoru','up')}</div>
    <details class="credits"><summary>Fotografie a podklady</summary>
      <p>Portrét a snímek týmu z <a href="https://www.ctuvemeste.cz/kdo-jsme/">medailonku dobrovolníků</a>. Fotografie festivalu © Jiří Bartek, 2026. Logo a snímky aplikace poskytuje <a href="https://www.ctuvemeste.cz/pro-media/">Čtu ve městě</a>.</p>
      ${theme.id==='hrebeny'?`<p><a href="https://commons.wikimedia.org/wiki/File:Rann%C3%AD_Beskydy.jpg">Ranní Beskydy</a> © Rostislav Souček, 2023. Zmenšení, ořez a ztmavení. Snímek včetně úprav pod licencí <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>`:''}
      <p>Ilustrace mapy s buzolou vznikla s pomocí AI. Trasa a výškový profil vycházejí z podkladů <a href="https://nebepekloraj.eu/trasa.html">Nebe Peklo Ráj</a>. Ukázky programů pocházejí z <a href="${projects.kudy.links[0][1]}">Microsoft Store</a> a <a href="${github}">mých repozitářů</a>.</p>
    </details>
  </div></footer>`
}
