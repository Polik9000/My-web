# Obsah a obrazové podklady

Revize 16. prosince 2026. České a anglické stránky vycházejí ze stejných podkladů. Údaje z původního přehledu zkušeností rozlišujeme podle [README před redesignem](https://github.com/Polik9000/My-web/blob/39b4cee119e50d59c88fd4c026d0ad6dd43068dd/README.md) a [tehdejšího webu](https://github.com/Polik9000/My-web/blob/39b4cee119e50d59c88fd4c026d0ad6dd43068dd/index.html). Při původním převodu nebyl k dispozici samostatný Markdown ze 7. listopadu 2026. Přesný řádkový rozdíl vůči němu proto nelze uvést.

## Podklady starších částí webu

| Doplnění | Zdroj |
| --- | --- |
| Rozhraní pro Claude Code, sledování změn a fronta zpráv | [Agent Command Desk](https://github.com/Polik9000/agent-command-desk) |
| Volba roku a perspektivy v historickém atlasu, prototyp a neúplná verifikace | [World Through Their Eyes](https://github.com/Polik9000/World-through-their-eyes) |
| Matematické experimenty, hranice výpočtů a práce s důkazy | [Collatz](https://github.com/Polik9000/Collatz-conjecture) a [Integer Complexity Lab](https://github.com/Polik9000/integer-complexity-lab) |
| Pomoc s rozesíláním festivalových novinek a profil na LinkedIn | Původní README odkazuje na informace autora a jeho dřívější CV. Adresu [LinkedIn](https://www.linkedin.com/in/tobias-otta-cz) potvrdil autor. Veřejný náhled vyžadoval přihlášení. |

## Projekty a výsledky

| Obsah | Ověření a hranice tvrzení |
| --- | --- |
| Hornická desítka, Frýdek-Místek, 7. 11. 2026, 40:07 | [Výsledek 10 km](https://online.atletika.cz/vysledky/86633/220#discid3430899) a [karta atleta ČAS](https://online.atletika.cz/vysledky-atleta/2026/10000193803). Karta atleta se při kontrole nenačetla spolehlivě. Oba časy vycházejí přímo z výsledkových listin. |
| Nové přímé odkazy u dřívějších sportovních výsledků | [3 000 m v Třinci](https://online.atletika.cz/vysledky/88381/160#discid3271235), [Karlštejn, 18 km, MU18, PDF s. 1](https://results.onlinesystem.cz/upload/2026/3630/%C4%8CSOB%2018%20km.pdf?v=134204005266330000#page=1), [Bohemia 2025, konečné pořadí po pěti etapách, H16B, PDF s. 17](https://oris.ceskyorientak.cz/files/8711_096078dee20e9fcc6bc2d801d5714cbd.pdf#page=17). [Profil ORIS](https://oris.ceskyorientak.cz/Osoba?id=45118) má část informací za přihlášením. |
| Studentská kapela a veřejný portrét | [Kdo jsme](https://www.ctuvemeste.cz/kdo-jsme/), medailonek Tobiáše. |
| Festival v ulicích města a konkrétní podoba aplikace | [Čtu ve městě](https://ctuvemeste.cz/), [seznamka, deník a mapa](https://www.ctuvemeste.cz/aplikace/), [Google Play](https://play.google.com/store/apps/details?id=cz.ctuvemeste.app). Používáme veřejný název Knižní seznamka a deník. Rozsah osobního zapojení vychází z původního webu. |
| Kudy jsem měl běžet, fungování modelu, místní uložení a jazyky | [Microsoft Store](https://apps.microsoft.com/detail/9NQ6JF6VB7FP), [verze pro Macy s Apple silicon](https://github.com/Polik9000/Kudy-jsem-mel-bezet/releases) a [veřejná dokumentace](https://github.com/Polik9000/Kudy-jsem-mel-bezet). Mezičas s minutovou ztrátou je příklad pro vysvětlení, nikoli výsledek konkrétního závodu. |
| Nebe Peklo Ráj, dvě etapy, nepřerušované měření času, GPX a plán na květen 2027 | [Web výzvy](https://nebepekloraj.eu/), [trasa](https://nebepekloraj.eu/trasa.html) a [pravidla](https://nebepekloraj.eu/pravidla.html). Plán se může změnit. |
| Hra uložená v jediném QR kódu | [QRDOOM](https://github.com/Polik9000/QRDOOM). |

Další podklady poskytly [rozvrh pro Garmin](https://github.com/Polik9000/sol-garmin-rozvrh) a [The Forgotten Cellar](https://github.com/Polik9000/The-Forgotten-Cellar). Škola, dobrovolnictví, práce u koncertů, výměny, DofE, ROŽNOC a popis využití AI vycházejí z původního portfolia a údajů autora. Kontaktní e-mail a cílové weby určil autor.

## Collatzova domněnka

- [Přesné znění věty v Lean 4](https://github.com/Polik9000/Collatz-conjecture/blob/eba60e44a0330e3bc21c83d551e19790ef50612d/lean/MCycles/NoRhin114.lean#L35-L40) používá jako předpoklad dosažení jedničky pro všechna kladná celá čísla až do 2⁷¹ včetně. Projekt vychází z [výpočtu Davida Bařiny](https://pcbarina.fit.vutbr.cz/). Sám tento výpočet ve větě nedokazuje.
- [Text k důkazu a seznam předchozích prací](https://github.com/Polik9000/Collatz-conjecture/blob/eba60e44a0330e3bc21c83d551e19790ef50612d/docs/preprint/main.tex) popisují návaznost na Simonse, de Wegera, Herchera, Alicka a Marshalla. [Postup pro případy 112 až 114](https://github.com/Polik9000/Collatz-conjecture/blob/eba60e44a0330e3bc21c83d551e19790ef50612d/docs/phase5.43-report.md) a [kontrola důkazu](https://github.com/Polik9000/Collatz-conjecture/blob/eba60e44a0330e3bc21c83d551e19790ef50612d/docs/phase5.44-report.md) se týkají počtu lokálních minim v netriviálním kladném cyklu. Závěr nijak nevylučuje únik trajektorie do nekonečna.
- V důkazu je lichý krok zkrácen na (3n + 1) / 2. Interaktivní ukázka i graf na stránce počítají krok 3n + 1 a dělení dvěma zvlášť. Pro vstup 27 tak vyjde 111 kroků a maximum 9 232.

## Integer Complexity Lab

- [Přehled R-0203 až R-0205](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/RESULTS.md#L40-L42) a [data EXP-0008](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/experiments/EXP-0008-mersenne-k62plus/results.jsonl) jsou zdrojem společné tabulky. U každého výrazu pro k od 62 do 69 lze dosazením ověřit hodnotu 2ᵏ − 1 a spočítat jedničky. Tím se doloží horní mez.
- U k od 62 do 67 záznamy uvádějí také přijetí certifikátů dolní meze dvěma ověřovači a zamítnutí poškozených kopií. Pro k = 68 a 69 se programy shodují na 141 a 144 jedničkách, ale optimalita těchto zápisů zůstává otevřená.
- [Správnost ověřovače v Leanu](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/lean-cert/ICLCert/Sound.lean#L318) je samostatná věta. Konkrétní příklady zahrnují [dolní mez pro k = 40](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/lean-cert/ICLCert/Audit/PilotF.lean), [horní mez pro k = 61](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/lean/IntegerComplexity/Certificates/M61.lean) a [kontrolu dolní meze přes native_decide](https://github.com/Polik9000/integer-complexity-lab/blob/3a50deaf2c1aec8e7ec9f1bcbda14746d18ff2e8/lean-cert/ICLCert/M61/Native.lean), která navíc spoléhá na překladač. Hodnoty k od 62 do 69 zatím v Leanu ověřené nejsou.
- Úvodní příklad rozkládá 15 na 3 × 5. Osm jedniček stačí a se sedmi lze sčítáním a násobením získat nejvýše 12.

## World Through Their Eyes

- [Veřejný atlas](https://polik9000.github.io/World-through-their-eyes/) umožňuje porovnat dvě perspektivy. [Popis místního pozorovatele](https://github.com/Polik9000/World-through-their-eyes/blob/397e7bb2dcd470a222eca2035459a3289dd1bdd1/docs/LOCAL_PERSPECTIVE.md) a [výpočet](https://github.com/Polik9000/World-through-their-eyes/blob/397e7bb2dcd470a222eca2035459a3289dd1bdd1/src/lib/local.ts) vysvětlují vliv polohy, období a role. Odhad znalostí jedné osoby je modelovaná rekonstrukce.
- [Stav ověřování pramenů](https://github.com/Polik9000/World-through-their-eyes/blob/397e7bb2dcd470a222eca2035459a3289dd1bdd1/docs/audits/VERIFICATION_REPORT.md) rozlišuje prozkoumané pasáže, dohledané odkazy a nezkontrolovaná tvrzení. Část tvrzení zůstává neověřená a žádné dosud neprošlo odbornou recenzí.

## Fotografie a grafika

- [Portrét](https://github.com/ctu-ve-meste/web/blob/fcfdf0c/src/content/dobrovolnici/foto/tobias.jpg) z veřejného medailonku festivalu je v části O mně.
- [Čtu ve městě, materiály pro média](https://www.ctuvemeste.cz/pro-media/). Večerní náměstí Svobody fotografoval Jiří Bartek, 2026. Logo pochází z oficiálního balíčku. Oba snímky telefonu pocházejí ze [stránky aplikace](https://www.ctuvemeste.cz/aplikace/).
- [Ranní Beskydy](https://commons.wikimedia.org/wiki/File:Rann%C3%AD_Beskydy.jpg), Rostislav Souček, 2023, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Obě zmenšené verze, jejich ořez i ztmavení pro web a náhled zůstávají pod touto licencí.
- Grafy terénu a ztrát jsou české snímky přímo z Microsoft Store. Obrázek mapy a buzoly je samostatná ilustrace vytvořená pomocí AI. Neslouží k navigaci.
- Značka Nebe Peklo Ráj z [oficiálního webu](https://nebepekloraj.eu/assets/logo/prstenec.svg), křivky trasy a výškového profilu z jeho zveřejněného SVG, upravené pro zobrazení na modrém podkladu.
- Snímky atlasu vznikly z [nasazené verze](https://github.com/Polik9000/World-through-their-eyes/actions/runs/49731343522) v češtině a angličtině. Zachycují [pohled obchodníka v Římě](https://polik9000.github.io/World-through-their-eyes/#p=rome&y=100&m=known&fg=12.5,41.9&rl=merchant) a [srovnání s Čínou za dynastie Chan](https://polik9000.github.io/World-through-their-eyes/#p=rome&y=100&m=compare&b=han-china&yb=100&lk=1&lay=side) v roce 100 n. l.
- Snímek [Agent Command Desk](https://github.com/Polik9000/agent-command-desk/tree/main/docs/screenshots) pochází z dokumentace autora. Favicon a matematické grafiky jsou vlastní SVG. Náhledy pro sdílení se pořizují z vykreslených stránek portfolia.
- Písma DM Sans a Barlow Condensed z [Fontsource](https://fontsource.org/), licence u jednotlivých souborů.
- [Marek Vlček](https://marekvlcek.cz/) posloužil jako příklad osobního webu, kde se návštěvník již v úvodu setká s autorem i jeho konkrétní prací.
