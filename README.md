# Tobiáš Otta — osobní web

Statické české portfolio. Bez frameworku, externích fontů, analytiky, cookies a závislostí.

## Spuštění a údržba

- Otevři `index.html` v prohlížeči nebo spusť `python -m http.server 8000`.
- Text, CSS, SVG ilustrace i jednoduchý filtr projektů jsou v `index.html`.
- GitHub Actions kontrolují interní navigaci a nasazují jediný HTML soubor do GitHub Pages. V Settings → Pages musí být zvolen zdroj GitHub Actions.
- Výchozí předpokládaná adresa: https://polik9000.github.io/My-web/ (pokud není nastavena vlastní doména).

## Obsah a zdroje

Výchozí podklad: soukromý pracovní dokument „Tobiáš Otta – přehled zkušeností a projektů“, 7. 11. 2026. Celý zdrojový dokument není publikován.

Položky doplněné nad rámec tohoto dokumentu (11. 12. 2026):

- [Agent Command Desk](https://github.com/Polik9000/agent-command-desk) — veřejná dokumentace; rozhraní nad Claude Code.
- [World Through Their Eyes](https://github.com/Polik9000/World-through-their-eyes) — veřejná dokumentace; historický atlas s neúplně ověřeným datasetem.
- [Collatz conjecture](https://github.com/Polik9000/Collatz-conjecture) — veřejná dokumentace; výzkumný experiment, nikoli důkaz domněnky.
- [Integer Complexity Lab](https://github.com/Polik9000/integer-complexity-lab) — veřejná dokumentace; výpočty, certifikáty a Lean 4.
- Rozvoj automatizace komunikace a newsletteru festivalu — doplněno z informací od autora, bez interních čísel a infrastruktury.
- LinkedIn — odkaz z dřívějšího CV, ne z původního podkladového Markdownu.

Další zdroje odkazují přímo na projekty a výsledkové profily ze stránky. Ilustrace jsou schematické, nejsou to skutečné mapy, grafy výsledků ani screenshoty aplikací. Neuvádějí se soukromé kontaktní údaje mimo výslovně schválený e-mail, osobní či rodinné záznamy, interní repozitáře, neověřené výsledky ani tvrzení o průlomu v matematice.

## Poznámky k designu

Tři přepínatelné návrhy nad stejným obsahem:

- Studio (výchozí): světlý typografický design, modrá, velké jméno a redakční projektové řádky.
- Signal: tmavé technické portfolio, limetkový akcent, projektová mřížka.
- Atlas: papírová barevnost, serifová typografie, orientační motiv.

Přímé odkazy mají parametr `?design=studio`, `?design=signal` nebo `?design=atlas`. Po výběru lze odstranit ostatní návrhy a přepínač. Rozhraní je responzivní, navigovatelné klávesnicí, s podporou omezeného pohybu. Projekty zůstávají čitelné i bez JavaScriptu.

## Revize 11. 12. 2026

- Přidán výslovně schválený veřejný e-mail tobiasotta@seznam.cz a vlastní doména https://nebepekloraj.eu/ dle autora.
- Odstraněn Samet na GPB; nejasné hodnoty a formulace nahrazeny doloženými údaji nebo vypuštěny.
- Hornická desítka 42:11 (2025) podle [výsledků](https://www.triatlony.com/index.php/bezecke-tabulky/zavody/46601-2025-11-01-hornicka-desitka/page/7). Novější osobní údaj nebyl v této revizi nezávisle potvrzen, proto se neuvádí jako ověřený osobní rekord.
