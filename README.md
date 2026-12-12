# Tobiáš Otta

České osobní portfolio. Na GitHub Pages běží čtyři samostatné návrhy. Výchozí je zatím Podpis. Každý obsahuje úvodní stránku a čtyři případové studie. Základ obsahu a odkazy jsou ve statickém HTML.

| Návrh | Adresa na Pages | Vizuální princip |
| --- | --- | --- |
| A · Podpis | [Úvod](https://polik9000.github.io/My-web/) | Osobní úvod, modrá kresba, portrét a ukázky práce. |
| B · Hřebeny | [Úvod](https://polik9000.github.io/My-web/hrebeny/) | Výhled z Lysé hory v úvodu i pod sportovními výsledky. Zlaté odkazy na tmavém pozadí. |
| C · Zápisník | [Úvod](https://polik9000.github.io/My-web/zapisnik/) | Na telefonu stojí portrét vedle nadpisu. Po ukázce běžecké aplikace následuje krátký seznam dalších projektů. |
| D · Galerie | [Úvod](https://polik9000.github.io/My-web/galerie/) | Velké plakáty pod sebou na telefonu a tabletu. Na počítači zůstává profil po straně a galerie s náhledy. |

## Spuštění

Sestavení vyžaduje Node.js 22, validace a místní server Python 3.11 nebo novější. Žádné závislosti pro sestavení, cookies, externí fonty ani analytika.

```sh
node build.mjs
python3 tests/validate.py
python3 -m http.server 8000 -d _site
```

Otevři [místní web](http://127.0.0.1:8000/). Po každé změně spusť sestavení znovu. Adresář `_site` se znovu vytvoří. Na stránky se kopírují jen statické podklady, připravené styly, skript a vygenerovaný obsah.

## Kde co upravit

- `src/content.mjs` obsahuje projekty, odkazy, zkušenosti a sportovní výsledky.
- `src/layouts.mjs` tvoří individuální sestavy úvodních stránek. `src/ui.mjs` obsahuje společné části a `src/study.mjs` detail projektu.
- `src/base.css` definuje společné prvky. Každý směr má vlastní soubor CSS, písmo, paletu a kompozici. Při načtení se stahuje jen jeden sestavený styl.
- `assets/app.js` přidává mobilní menu, přepínač variant, ovládání Galerie a experiment s běžnou Collatzovou posloupností. Pro vstupy od 1 do 9 999 počítá až po první jedničku.
- `assets/img` obsahuje podklady a náhledy pro sdílení. `assets/fonts` obsahuje sady Latin a Latin Extended i originální licence.
- [Zdroje a autorství](ZDROJE.md) uvádí původ údajů i obrazových materiálů.

Po výběru návrhu bude potřeba přesunout vybraný směr do kořene, odstranit dočasnou navigaci i ostatní styly, zjednodušit generování a upravit testy. Dosud sdílené cesty lze zachovat krátkými přesměrováními.

## Kontrola v prohlížeči

Volitelné vývojové testy používají Chromium a Playwright pro Python. Proměnnou `CHROMIUM` lze nastavit na vlastní spustitelný soubor. Při nastavení `AXE_JS` na lokální kopii `axe.min.js` proběhne i automatizovaná kontrola přístupnosti.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py
```

Testy ověřují všechny stránky od 320 po 1 440 px, navigaci mezi návrhy a studiemi, mobilní menu, klávesnici, detailní výpočty a dostupnost projektů bez skriptů. V Galerii kontrolují i přechod mezi seznamem a přepínáním projektů při změně šířky přes 860 px. Aktualizaci osmi náhledů pro sdílení spustíš příkazem `python3 tests/previews.py`. Poté zopakuj sestavení.

## GitHub Pages a vlastní doména

Při zápisu na `main` a při ručním spuštění Actions připraví Pages, sestaví web, zkontrolují stránky a nahrají výsledek. Zdrojem Pages zůstává GitHub Actions. Proměnná `SITE_URL` vychází z výstupu `base_url` kroku `actions/configure-pages`. Adresa v mapě webu, kanonických odkazech, JSON-LD i náhledech pro sdílení se tak přizpůsobí nastavené doméně. Lokální výchozí adresa je `https://tobiasotta.cz/`.

Pro přechod na `tobiasotta.cz` musí být doména aktivní u registrátora a přiřazená tomuto webu v nastavení Pages. Postup je v [dokumentaci GitHubu](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Po úpravě DNS a aktivaci HTTPS je potřeba nasadit web znovu. Alternativní návrhy mají během výběru `noindex,follow` a odkazují na kanonickou variantu téže stránky.
