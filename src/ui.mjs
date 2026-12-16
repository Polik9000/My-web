import { projects, smaller, experiences, results, email, github, linkedIn, oris, athletics } from './content.mjs'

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

export function nav({ home, key }) {
  const items = [['projekty', 'Projekty'], ['sport', 'Sport'], ['o-mne', 'O mně'], ['zkusenosti', 'Zkušenosti'], ['experimenty', 'Experimenty']]
  return `<header class="mast"><div class="wrap mast-in">
    <a class="brand" href="${key ? home : '#top'}" aria-label="Tobiáš Otta – úvod">Tobiáš Otta</a>
    <button class="toggle" type="button" aria-controls="menu" aria-expanded="false" hidden><span>Menu</span>${icon('menu')}${icon('close')}</button>
    <nav id="menu" aria-label="Hlavní navigace">
      ${items.map(([id,label])=>`<a href="${home}#${id}">${label}</a>`).join('')}
      ${link('#kontakt','Kontakt','out','contact-nav')}
    </nav>
  </div></header>`
}

export function cover(ctx, key, high = false) {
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

export function bio({ img }) {
  return `<section class="about block wrap" id="o-mne">
    <h2>O mně</h2>
    <figure>${img('tobias','Tobiáš Otta před regálem s knihami.')}
    <figcaption>Tobiáš Otta · Čtu ve městě</figcaption></figure>
    <div>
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

export function sport() {
  return `<section class="sport" id="sport"><div class="block wrap">
    <div class="sport-left"><h2>Sport</h2>
    <p>Od dětství běhám orienťák za SKOB Frýdek-Místek. Na jaře 2025 jsem začal i s atletikou. Na dráze vím, kudy poběžím. V lese si cestu vybírám sám.</p>
    <div class="links">${link(oris,'Profil v ORISu')}${link(athletics,'Karta atleta')}</div></div>
    <div class="races">${results.map(([value, name, subtitle, url])=>`<a href="${url}"><span>${name}<small>${subtitle}</small></span><strong>${value}</strong>${icon('out')}</a>`).join('')}</div>
    </div></section>`
}

export function experiments(ctx) {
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
    <a class="atlas-preview" href="${home}${projects.atlas.slug}/">${img('atlas','','')}
    <div><h3>${projects.atlas.title}</h3><p>${projects.atlas.short}</p><span class="text-link">Jak atlas vzniká ${icon('arrow')}</span></div></a>
    <div class="other"><h3>Další projekty</h3><div>${smaller.map(([title,body,url,image])=>`<details><summary>${title}${icon('plus')}</summary><p>${body}</p>${image?img(image,'Rozhraní Agent Command Desk s náhledem změn.'):''}${link(github+'/'+url, 'Projekt na GitHubu')}</details>`).join('')}</div></div>
    </section>`
}

export function footer() {
  return `<footer id="kontakt"><div class="wrap">
    <div class="talk"><h2>Napište mi</h2>
      <p>Máte nápad na spolupráci nebo jste zkusili některou z aplikací? Rád si přečtu, co vás napadlo.</p>
      ${link('mailto:'+email,email,'out','mail')}
    </div>
    <div class="footline"><span>© Tobiáš Otta</span><div class="links">${link(github,'GitHub')}${link(linkedIn,'LinkedIn')}</div>${link('#top','Nahoru','up')}</div>
    <details class="credits"><summary>Fotografie a podklady</summary>
      <p>Portrét z <a href="https://www.ctuvemeste.cz/kdo-jsme/">medailonku dobrovolníků</a>. Fotografie festivalu © Jiří Bartek, 2026. Logo a snímky aplikace poskytuje <a href="https://www.ctuvemeste.cz/pro-media/">Čtu ve městě</a>.</p>
      <p><a href="https://commons.wikimedia.org/wiki/File:Rann%C3%AD_Beskydy.jpg">Ranní Beskydy</a> © Rostislav Souček, 2023. Zmenšení, ořez a ztmavení. Snímek včetně úprav pod licencí <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
      <p>Ilustrace mapy s buzolou vznikla s pomocí AI. Trasa a výškový profil vycházejí z podkladů <a href="https://nebepekloraj.eu/trasa.html">Nebe Peklo Ráj</a>. Ukázky programů pocházejí z <a href="${projects.kudy.links[0][1]}">Microsoft Store</a> a <a href="${github}">mých repozitářů</a>.</p>
    </details>
  </div></footer>`
}
