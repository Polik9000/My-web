import { research } from './research.mjs'

export const projects = {
  kudy: {
    title: 'Kudy jsem měl běžet',
    kind: 'Aplikace pro orientační běh',
    short: 'Z hodinek vím, kudy jsem běžel. Chtěl jsem zjistit, kde jsem na trati ztratil čas a co zkusit příště.',
    intro: 'Bylo rychlejší vzít to rovně přes kopec, nebo ho oběhnout po cestě? Po závodě vidím na mapě svoji stopu. Ta druhá mi chyběla.',
    actions: ['Microsoft Store', 'macOS', 'Kód a postup výpočtu'],
    sections: [
      ['Co mi mezičas neřekne', 'Mezi dvěma kontrolami jsem mohl ztratit minutu už volbou cesty. Nebo jsem zvolil dobře, ale pak jsem dlouho hledal kontrolu. Ve výsledcích oba případy vypadají stejně. Pro trénink je mezi nimi docela velký rozdíl.'],
      ['Stejný kopec, jiný běžec', 'Navrhl jsem aplikaci, ve které spojím záznam z hodinek Garmin, závodní mapu a mezičasy z ORISu. Z předchozích běhů si program sestaví model toho, jak rychle se pohybuju v různém terénu a sklonu. Podle něj hledá pro každý úsek rychlou variantu a srovná ji s mojí stopou.', 'tereny'],
      ['K čemu mi výsledek je', 'Po doběhu si můžu vybrat úsek s velkou odhadovanou ztrátou a podívat se na něj podrobněji. Když byla cesta zarostlá a mapa o tom neví, model se může splést. Beru ho jako druhý názor při rozboru závodu.', 'ztraty'],
      ['Od vlastních běhů k vydání', 'Při vývoji a testování mi pomáhá AI. Samotné trasy počítá program pomocí geometrie a pravidel. Aplikaci si můžete stáhnout pro Windows i pro Macy s čipem Apple. Mapy a záznamy běhů zůstávají na vašem počítači. Z internetu si program stáhne třeba údaje o převýšení pro danou oblast.'],
    ],
  },
  ctu: {
    title: 'Čtu ve městě',
    kind: 'Festival a mobilní aplikace',
    short: 'Na náměstí ve Frýdku-Místku stavíme obývák pro čtenáře. V týmu dobrovolníků se starám hlavně o web a aplikaci.',
    intro: 'Na náš festival si každý přinese vlastní knížku. Někdo si čte na náměstí, někdo v papučích ve vile a někdo na lodičce na Olešné.',
    actions: ['Web festivalu', 'Google Play', 'O aplikaci'],
    sections: [
      ['Festival po celém městě', 'Když jsou akce na různých místech, potřebuje člověk rychle najít, co se kde děje. V týmu pomáhám s evidencí akcí, webem, grafikou a sociálními sítěmi. Pracuju taky na tom, abychom si ulehčili rozesílání novinek čtenářům.', 'namesti'],
      ['Knížka i na cestu domů', 'Co by se v aplikaci hodilo, až z náměstí odvezeme poslední křeslo? Vedle mapy s programem vznikla knižní seznamka. Když mě některá obálka a anotace zaujmou, posunutím doprava si knihu uložím do seznamu „Chci číst“. V deníku si pak můžu zaznamenat, kdy jsem četl.', 'ctuapp'],
      ['Moje část práce', 'Podílel jsem se na nápadu, návrhu obrazovek, vývoji i testování. Aplikaci jsme vydali na Google Play pod názvem Knižní seznamka a deník. Na festivalu dál pomáhám i s přípravou samotných akcí.'],
    ],
  },
  nebe: {
    title: 'Nebe Peklo Ráj',
    kind: 'Dálková výzva v přípravě',
    short: 'V Nebeské Rybné se dá vyrazit pěšky přes Peklo až do Českého ráje. Připravuju trasu, web a pravidla pro každého, kdo to chce zkusit.',
    intro: 'Nebe, Peklo a Ráj se dají na mapě spojit do jedné trasy. Jak porovnat dva pokusy, když jeden člověk vyrazí v sobotu ráno a druhý o měsíc později?',
    actions: ['Web výzvy', 'Trasa a profil', 'Pravidla'],
    sections: [
      ['Tři místa v jednom směru', 'Start je u kostela v Nebeské Rybné v Orlických horách. Přes Bartoňovu útulnu v Pekle vede cesta až do Českého ráje. Kdo si na celou trasu netroufá, může si vybrat jednu ze dvou etap.', 'trasa'],
      ['Co se počítá do času', 'Pravidla navrhuju tak, aby každý mohl vyrazit, kdy chce. Na trase se dá spát i stavit pro jídlo, čas běží dál. Když člověk odbočí třeba pro vodu, vrátí se na stejné místo. Zvlášť se porovnávají pokusy s podporou a bez ní.'],
      ['Kdy se půjde na start', 'Připravil jsem web s trasou a pravidly. Pracuju na ověřování pokusů ze souborů GPX, aby stačil záznam z telefonu nebo hodinek. Spuštění plánuju na květen 2027. Do té doby se ještě může změnit i konečná podoba trasy.'],
    ],
  },
  atlas: {
    title: 'World Through Their Eyes',
    kind: 'Interaktivní historický atlas',
    short: 'Co mohl o světě vědět obchodník v Římě v roce 100? V atlasu můžu měnit místo, rok i společenskou roli a podívat se, co se dá doložit.',
    intro: 'Zpráva o cestě do Indie se mohla dostat do Říma. Znamená to ale, že o Indii věděl každý Říman? Právě tenhle rozdíl jsem chtěl ukázat na mapě.',
    actions: ['Spustit atlas', 'GitHub', 'Ověřování pramenů'],
    sections: [
      ['Dvě mapy téhož světa', 'V atlasu si můžu vedle sebe otevřít Řím a Čínu za dynastie Chan v roce 100. U každého místa se dá dohledat, o co se záznam opírá. Je rozdíl, jestli někdo místo sám navštívil, nebo o něm jen slyšel. Šedá plocha znamená, že pro vybranou dobu a pohled v atlasu chybí doklad. Lidé tam přesto mohli dané místo znát.', 'srovnani'],
      ['Co mohl vědět jeden člověk', 'Položím na mapu panáčka, zvolím rok a vyberu mu roli. Když v Římě přepnu z běžného obyvatele na obchodníka, model vezme v úvahu i obchodní spojení. Při přesunu do jiného místa nebo období se pohled přepočítá podle tehdejšího osídlení a dostupných pramenů.', 'atlas'],
      ['Kde začíná odhad', 'Z dochovaného textu se dá někdy doložit, že v určité společnosti o místě věděli. Komu se ta zpráva dostala do ruky, už z něj často nevyčtu. Proto atlas ukazuje zvlášť doklady pro celou společnost a zvlášť odhady pro místního pozorovatele. Rekonstrukci můžu vypnout a nechat si jen doložené údaje.'],
      ['Jak daleko jsem s ověřováním', 'Navrhuju, jak se v atlasu mezi pohledy přepíná, a zkouším, co mapa ukáže při změně místa a roku. AI mi pomáhá psát kód a porovnávat tvrzení s pasážemi v pramenech. U části záznamů je zatím dohledané jen místo v textu, jiné na kontrolu teprve čekají. Odbornou revizí zatím neprošly. Atlas je veřejná beta.'],
    ],
  },
  ...research,
}

export const smaller = [
  ['Rozvrh na Garminu', 'Abych před hodinou nemusel vytahovat telefon, udělal jsem si na hodinky widget. Rozvrh se do něj přenáší ze Školy OnLine.', 'sol-garmin-rozvrh'],
  ['Hra v jednom QR kódu', 'Kolik hry se vejde do jednoho QR kódu? Zkusil jsem do něj uložit celou hru včetně vykreslování. Po načtení nepotřebuje server.', 'QRDOOM'],
  ['Agent Command Desk', 'Při práci s Claude Code jsem chtěl vidět, co se právě mění v souborech. V jednom okně teď sleduju úkoly i úpravy kódu a řadím další zprávy do fronty.', 'agent-command-desk', 'desk'],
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
  ['40:07', 'Hornická desítka', '10 km · Frýdek-Místek, 2026'],
  ['11:21,25', 'Dráha v Třinci', '3 000 m · 2026'],
  ['2. místo', 'Běhej lesy Karlštejn', '18 km · MU18, 2026 · PDF'],
  ['8. místo', 'Bohemia', 'Orientační běh · H16B, 2025 · PDF'],
]
