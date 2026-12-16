# Tobiáš Otta

Osobní portfolio Hřebeny je dostupné [česky](https://polik9000.github.io/My-web/) a [anglicky](https://polik9000.github.io/My-web/en/). V každém jazyce má úvod a šest projektových stránek. Výchozí je čeština. Záhlaví tvoří jméno autora, přepínač CS / EN a navigace.

## Adresy

Obě jazykové verze používají stejné cesty k projektům. Anglické stránky mají navíc předponu `en/`. Přepínač odkazuje na tentýž projekt i bez JavaScriptu. Se zapnutými skripty zachová také odkaz na sekci. Každá jazyková verze má vlastní canonical, popis a náhled pro sdílení. V HTML a v mapě webu jsou protějšky označené `cs`, `en` a `x-default`. Výchozí odkaz vede na českou verzi.

| Projekt | Cesta od jazykového úvodu |
| --- | --- |
| Kudy jsem měl běžet | `kudy-jsem-mel-bezet/` |
| Čtu ve městě | `ctu-ve-meste/` |
| Nebe Peklo Ráj | `nebe-peklo-raj/` |
| World Through Their Eyes | `world-through-their-eyes/` |
| Collatzova domněnka | `collatz/` |
| Integer Complexity Lab | `integer-complexity-lab/` |

Dřívější náhled `hrebeny/` a jeho čtyři projekty se přesměrují na odpovídající české stránky. Skript zachová parametry i odkaz na sekci. Bez skriptů funguje přesměrování pomocí HTML i běžný odkaz.

## Spuštění

Pro sestavení stačí Node.js 22. Validace a místní server používají Python 3.11 nebo novější. Sestavení nevyžaduje instalaci balíčků. Web používá místní písma a statické HTML bez analytiky a překladových služeb.

```sh
export SITE_URL=https://polik9000.github.io/My-web/
node build.mjs
python3 tests/validate.py
python3 -m http.server 8000 -d _site
```

Otevři [místní web](http://127.0.0.1:8000/) nebo [anglický úvod](http://127.0.0.1:8000/en/). Po každé změně spusť sestavení znovu. Adresář `_site` se znovu vytvoří. Proměnnou `SITE_URL` nastav pro sestavení i validaci stejně. Bez ní se použije `https://tobiasotta.cz/`.

## Kde co upravit

- `src/links.mjs` obsahuje adresy projektů, kontakty a odkazy na výsledky. Pořadí odkazů odpovídá popiskům v obou jazycích.
- `src/content.mjs` a `src/content.en.mjs` obsahují příběhy projektů, zkušenosti a sportovní výsledky. V `src/research.mjs` jsou české texty o matematice a společná data tabulky pro oba jazyky.
- `src/layouts.mjs` skládá úvod, `src/study.mjs` projektové stránky a `src/ui.mjs` společnou navigaci a další části. `src/diagrams.mjs` připravuje matematické ukázky v SVG.
- `src/base.css` a `src/hrebeny.css` se při sestavení spojí do jednoho stylu. V `assets/fonts` jsou místní sady Latin a Latin Extended včetně licencí.
- `assets/app.js` obsluhuje mobilní menu a Collatzovu posloupnost pro vstupy od 1 do 9 999. Bez skriptů je vidět navigace a ukázkový výpočet.
- `assets/img` obsahuje fotografie, snímky a náhledy pro sdílení. Původ obrazových materiálů a přesné verze matematických podkladů uvádějí [zdroje](ZDROJE.md).

## Kontrola v prohlížeči

Volitelné vývojové testy používají Chromium a Playwright pro Python. Proměnnou `CHROMIUM` lze nastavit na vlastní spustitelný soubor. Při nastavení `AXE_JS` na lokální kopii `axe.min.js` proběhne i automatizovaná kontrola přístupnosti na šířkách 390 a 1 440 px.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py
```

Testy ověřují všech 14 stránek na 21 šířkách od 320 do 1 440 px, přepínání jazyků, přesměrování, navigaci, mobilní menu, klávesnici, písma, načtení obrázků, výpočty a dostupnost obsahu bez skriptů. Statická kontrola ověřuje i interní odkazy, metadata, mapu webu a rozměry náhledů. Externí cíle se kontrolují zvlášť, aby výpadek cizí služby nezastavil nasazení.

Náhledy pro oba jazyky lze obnovit z aktuálního sestavení příkazem `python3 tests/previews.py`. Zkontroluj obrázky 1 200 × 630 px v `assets/img` a zopakuj sestavení i validaci.

## GitHub Pages

Při zápisu na `main` nebo při ručním spuštění GitHub Actions sestaví a zkontrolují web a nasadí obsah `_site` na Pages. Proměnná `SITE_URL` vychází z výstupu `base_url` kroku `actions/configure-pages`. Mapa webu, kanonické odkazy, jazykové varianty, JSON-LD i náhledy pro sdílení se tak přizpůsobí nastavené doméně.

Při přechodu na vlastní doménu postupuj podle [dokumentace GitHubu](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Po úpravě DNS a aktivaci HTTPS je potřeba nasadit web znovu.
