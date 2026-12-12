export const email = 'tobiasotta@seznam.cz'
export const github = 'https://github.com/Polik9000'
export const linkedIn = 'https://www.linkedin.com/in/tobias-otta-cz'
export const athletics = 'https://online.atletika.cz/vysledky-atleta/2026/10000193803'
export const oris = 'https://oris.ceskyorientak.cz/Osoba?id=45118'

export const themes = [
  { id: 'podpis', dir: '', label: 'Podpis', color: '#ffffff', fonts: ['manrope', 'caveat'] },
  { id: 'hrebeny', dir: 'hrebeny/', label: 'Hřebeny', color: '#112521', fonts: ['dm-sans', 'barlow-condensed'] },
  { id: 'zapisnik', dir: 'zapisnik/', label: 'Zápisník', color: '#f1f3ff', fonts: ['bricolage-grotesque', 'caveat', 'dm-sans'] },
  { id: 'galerie', dir: 'galerie/', label: 'Galerie', color: '#161519', fonts: ['space-grotesk', 'dm-sans'] },
]

export const projects = {
  kudy: {
    slug: 'kudy-jsem-mel-bezet',
    title: 'Kudy jsem měl běžet',
    kind: 'Aplikace pro orientační běh',
    short: 'Z hodinek vím, kudy jsem běžel. Chtěl jsem zjistit, kde jsem na trati ztratil čas a co zkusit příště.',
    intro: 'Bylo rychlejší vzít to rovně přes kopec, nebo ho oběhnout po cestě? Po závodě vidím na mapě svoji stopu. Ta druhá mi chyběla.',
    links: [['Microsoft Store', 'https://apps.microsoft.com/detail/9NQ6JF6VB7FP'], ['Kód a postup výpočtu', github + '/Kudy-jsem-mel-bezet']],
    sections: [
      ['Co mi mezičas neřekne', 'Mezi dvěma kontrolami jsem mohl ztratit minutu už volbou cesty. Nebo jsem zvolil dobře, ale pak jsem dlouho hledal kontrolu. Ve výsledcích oba případy vypadají stejně. Pro trénink je mezi nimi docela velký rozdíl.'],
      ['Stejný kopec, jiný běžec', 'Navrhl jsem aplikaci, ve které spojím záznam z hodinek Garmin, závodní mapu a mezičasy z ORISu. Z předchozích běhů si program sestaví model toho, jak rychle se pohybuju v různém terénu a sklonu. Podle něj hledá pro každý úsek rychlou variantu a srovná ji s mojí stopou.', 'tereny'],
      ['K čemu mi výsledek je', 'Po doběhu si můžu vybrat úsek s velkou odhadovanou ztrátou a podívat se na něj podrobněji. Když byla cesta zarostlá a mapa o tom neví, model se může splést. Beru ho jako druhý názor při rozboru závodu.', 'ztraty'],
      ['Od vlastních běhů k vydání', 'Při vývoji a testování mi pomáhá AI. Samotné trasy počítá program pomocí geometrie a pravidel. Aplikaci jsem vydal pro Windows v češtině a angličtině. Mapy i soubory s běhy zůstávají na počítači běžce.'],
    ],
  },
  ctu: {
    slug: 'ctu-ve-meste',
    title: 'Čtu ve městě',
    kind: 'Festival a mobilní aplikace',
    short: 'Na náměstí ve Frýdku-Místku stavíme obývák pro čtenáře. V týmu dobrovolníků se starám hlavně o web a aplikaci.',
    intro: 'Na náš festival si každý přinese vlastní knížku. Někdo si čte na náměstí, někdo v papučích ve vile a někdo na lodičce na Olešné.',
    links: [['Web festivalu', 'https://ctuvemeste.cz/'], ['Google Play', 'https://play.google.com/store/apps/details?id=cz.ctuvemeste.app'], ['O aplikaci', 'https://www.ctuvemeste.cz/aplikace/']],
    sections: [
      ['Festival po celém městě', 'Když jsou akce na různých místech, potřebuje člověk rychle najít, co se kde děje. V týmu pomáhám s evidencí akcí, webem, grafikou a sociálními sítěmi. Pracuju taky na tom, abychom si ulehčili rozesílání novinek čtenářům.', 'namesti'],
      ['Knížka i na cestu domů', 'Co by se v aplikaci hodilo, až z náměstí odvezeme poslední křeslo? Vedle mapy s programem vznikla knižní seznamka. Když mě některá obálka a anotace zaujmou, posunutím doprava si knihu uložím do seznamu „Chci číst“. V deníku si pak můžu zaznamenat, kdy jsem četl.', 'ctuapp'],
      ['Moje část práce', 'Podílel jsem se na nápadu, návrhu obrazovek, vývoji i testování. Aplikaci jsme vydali na Google Play pod názvem Knižní seznamka a deník. Na festivalu dál pomáhám i s přípravou samotných akcí.'],
    ],
  },
  nebe: {
    slug: 'nebe-peklo-raj',
    title: 'Nebe Peklo Ráj',
    kind: 'Dálková výzva v přípravě',
    short: 'V Nebeské Rybné se dá vyrazit pěšky přes Peklo až do Českého ráje. Připravuju trasu, web a pravidla pro každého, kdo to chce zkusit.',
    intro: 'Nebe, Peklo a Ráj se dají na mapě spojit do jedné trasy. Jak porovnat dva pokusy, když jeden člověk vyrazí v sobotu ráno a druhý o měsíc později?',
    links: [['Web výzvy', 'https://nebepekloraj.eu/'], ['Trasa a profil', 'https://nebepekloraj.eu/trasa.html'], ['Pravidla', 'https://nebepekloraj.eu/pravidla.html']],
    sections: [
      ['Tři místa v jednom směru', 'Start je u kostela v Nebeské Rybné v Orlických horách. Přes Bartoňovu útulnu v Pekle vede cesta až do Českého ráje. Kdo si na celou trasu netroufá, může si vybrat jednu ze dvou etap.', 'trasa'],
      ['Co se počítá do času', 'Pravidla navrhuju tak, aby každý mohl vyrazit, kdy chce. Na trase se dá spát i stavit pro jídlo, čas běží dál. Když člověk odbočí třeba pro vodu, vrátí se na stejné místo. Zvlášť se porovnávají pokusy s podporou a bez ní.'],
      ['Kdy se půjde na start', 'Připravil jsem web s trasou a pravidly. Pracuju na ověřování pokusů ze souborů GPX, aby stačil záznam z telefonu nebo hodinek. Spuštění plánuju na květen 2027. Do té doby se ještě může změnit i konečná podoba trasy.'],
    ],
  },
  atlas: {
    slug: 'world-through-their-eyes',
    title: 'World Through Their Eyes',
    kind: 'Prototyp historického atlasu',
    short: 'Jak velký kus světa znali ve stejné době lidé v Evropě a v Číně? V atlasu se dá vedle roku měnit i úhel pohledu.',
    intro: 'Na dnešní mapě vidíme celý svět najednou. Zajímalo mě, co by na ní zůstalo, kdybych mohl vyznačit jen místa, o kterých se dochovala zpráva z určité doby a prostředí.',
    links: [['Atlas na GitHubu', github + '/World-through-their-eyes'], ['Stav ověřování pramenů', github + '/World-through-their-eyes/blob/main/docs/audits/VERIFICATION_REPORT.md']],
    sections: [
      ['Dívat se odjinud', 'Navrhl jsem atlas, ve kterém si vyberu rok a pohled konkrétního člověka nebo společnosti. Můžu si také vedle sebe otevřít dva pohledy na stejnou dobu. Díky tomu je vidět, kde se dochované zprávy překrývají.', 'srovnani'],
      ['Co znamená prázdné místo', 'Když pro nějakou oblast nemám podklad, nevím, jestli ji tehdejší lidé znali. Proto u jednotlivých tvrzení eviduju pramen a místo, kde se dá dohledat. Čtenář si může rozkliknout, z čeho mapa vychází.', 'atlas'],
      ['Kde je dnes hranice atlasu', 'Prototyp funguje a část odkazů na prameny prošla kontrolou s pomocí AI. Velká část dat ale na ověření pořád čeká a odborná revize zatím neproběhla. Nejvíc mě na tom baví hledat způsob, jak tu nejistotu přímo v mapě ukázat.'],
    ],
  },
}

export const smaller = [
  ['Rozvrh na Garminu', 'Abych před hodinou nemusel vytahovat telefon, udělal jsem si na hodinky widget. Rozvrh se do něj přenáší ze Školy OnLine.', 'sol-garmin-rozvrh'],
  ['Hra v jednom QR kódu', 'Kolik hry se vejde do jednoho QR kódu? Zkusil jsem do něj uložit celou hru včetně vykreslování. Po načtení nepotřebuje server.', 'QRDOOM'],
  ['Agent Command Desk', 'Při práci s Claude Code jsem chtěl vidět, co se právě mění v souborech. V jednom okně teď sleduju úkoly i úpravy kódu a řadím další zprávy do fronty.', 'agent-command-desk', 'desk'],
  ['Integer Complexity Lab', 'Kolik jedniček stačí na zápis čísla, když smím jen sčítat, násobit a používat závorky? Na šestku mi stačí pět jedniček, třeba (1 + 1) × (1 + 1 + 1). U větších čísel si pomáhám výpočty a část výsledků ověřuju v Lean 4.', 'integer-complexity-lab'],
  ['The Forgotten Cellar', 'V rámci stříbrné úrovně DofE jsem se učil pracovat v Unity. Vznikla z toho 2D hra, ve které člověk prochází sklepem a sbírá vybavení.', 'The-Forgotten-Cellar'],
]

export const experiences = [
  ['Čtu ve městě', 'Dobrovolnictví', 'S týmem chystám čtenářský festival ve Frýdku-Místku. Mám na starosti hlavně web, aplikaci a komunikaci se čtenáři.'],
  ['ROŽNOC', 'Listopad 2026', 'V Rožnově pod Radhoštěm jsem ukazoval, jak se dají rozebrat GPS data z orienťáku a jak mi při vývoji aplikace pomáhala AI.'],
  ['Svatováclavský hudební festival a Hudební výlety', '2026', 'Pomáhal jsem s produkcí koncertů, přípravou prostor i tím, co bylo potřeba vyřešit přímo na místě.'],
  ['Erasmus+ a Eurocampy', '2025–2026', 'Zúčastnil jsem se tří mezinárodních výměn v Česku a Německu. V týmech jsme se věnovali sportu, udržitelnosti a tomu, jak se vyznat v digitálním světě.'],
  ['DofE', 'Od roku 2024', 'V roce 2024 jsem dokončil bronzovou úroveň, o rok později stříbrnou a začal jsem se zlatou. Dobrovolničil jsem v městské knihovně a v knihkupectví Kapitola, běhal, hrál hudbu a učil se programovat.'],
]

export const results = [
  ['40:07', 'Hornická desítka', '10 km · Frýdek-Místek, 2026', 'https://online.atletika.cz/vysledky/86633/220#discid3430899'],
  ['11:21,25', 'Dráha v Třinci', '3 000 m · 2026', 'https://online.atletika.cz/vysledky/88381/160#discid3271235'],
  ['2. místo', 'Běhej lesy Karlštejn', '18 km · MU18, 2026 · PDF', 'https://results.onlinesystem.cz/upload/2026/3630/%C4%8CSOB%2018%20km.pdf?v=134204005266330000#page=1'],
  ['8. místo', 'Bohemia', 'Orientační běh · H16B, 2025 · PDF', 'https://oris.ceskyorientak.cz/files/8711_096078dee20e9fcc6bc2d801d5714cbd.pdf#page=17'],
]
