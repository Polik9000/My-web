# Tobiáš Otta

[Osobní web na GitHub Pages](https://polik9000.github.io/My-web/) obsahuje úvodní stránku a čtyři příběhy projektů. Úvod otevírá výhled z Lysé hory. V záhlaví slouží jako odkaz na úvod samotné jméno. Původní portrét je pouze v části O mně.

Odkazy na dřívější náhled `/hrebeny/` a jeho projekty vedou na odpovídající stránky v kořeni webu. Přesměrování zachovává s JavaScriptem i parametry a odkaz na sekci. Bez skriptů funguje přesměrování pomocí HTML i běžný odkaz.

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
- `src/layouts.mjs` určuje rozložení úvodní stránky. `src/ui.mjs` obsahuje společné části a `src/study.mjs` detail projektu.
- `src/base.css` definuje společné prvky. V `src/hrebeny.css` jsou styly úvodu, jednotlivých sekcí a navigace. Při načtení se stahuje jen jeden sestavený styl.
- `assets/app.js` přidává mobilní menu a experiment s běžnou Collatzovou posloupností. Pro vstupy od 1 do 9 999 počítá až po první jedničku.
- `assets/img` obsahuje podklady a náhledy pro sdílení. `assets/fonts` obsahuje sady Latin a Latin Extended i originální licence.
- [Zdroje a autorství](ZDROJE.md) uvádí původ údajů i obrazových materiálů.

## Kontrola v prohlížeči

Volitelné vývojové testy používají Chromium a Playwright pro Python. Proměnnou `CHROMIUM` lze nastavit na vlastní spustitelný soubor. Při nastavení `AXE_JS` na lokální kopii `axe.min.js` proběhne i automatizovaná kontrola přístupnosti.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py
```

Testy ověřují všech pět stránek od 320 po 1 440 px, přesměrování původních odkazů, navigaci mezi projekty, mobilní menu, klávesnici, výpočty a dostupnost projektů bez skriptů. Aktualizaci pěti náhledů pro sdílení spustíš příkazem `python3 tests/previews.py`. Poté zopakuj sestavení.

## GitHub Pages a vlastní doména

Při zápisu na `main` a při ručním spuštění Actions připraví Pages, sestaví web, zkontrolují stránky a nahrají výsledek. Zdrojem Pages zůstává GitHub Actions. Proměnná `SITE_URL` vychází z výstupu `base_url` kroku `actions/configure-pages`. Adresa v mapě webu, kanonických odkazech, JSON-LD i náhledech pro sdílení se tak přizpůsobí nastavené doméně. Lokální výchozí adresa je `https://tobiasotta.cz/`.

Pro přechod na `tobiasotta.cz` musí být doména aktivní u registrátora a přiřazená tomuto webu v nastavení Pages. Postup je v [dokumentaci GitHubu](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Po úpravě DNS a aktivaci HTTPS je potřeba nasadit web znovu.
