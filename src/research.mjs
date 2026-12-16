// The labels reflect the evidence in EXP-0008. These are counts of ones in
// explicit expressions. Only the first six also have lower-bound certificates.
export const counts = [
  [62, 128, true], [63, 130, true], [64, 132, true], [65, 135, true],
  [66, 137, true], [67, 140, true], [68, 141, false], [69, 144, false],
]

export const research = {
  collatz: {
    title: 'Collatzova domněnka',
    kind: 'Teorie čísel · Lean 4',
    short: 'Pokud platí Bařinův výpočet do 2^71, musí mít každý netriviální kladný cyklus aspoň 115 lokálních minim. Co přesně ověřil Lean 4?',
    intro: 'Když začnu na 27, cestou k jedničce se dostanu až na 9 232. Co kdyby se ale některé číslo po pár krocích vrátilo samo k sobě a k jedničce se nikdy nedostalo?',
    actions: ['Věta v Lean 4', 'Postup a výpočty', 'Zkusit výpočet'],
    sections: [
      ['Dvě cesty, jak by domněnka mohla selhat', 'Začnu kladným celým číslem. Sudé vydělím dvěma, liché vynásobím třemi a přičtu jedna. Podle Collatzovy domněnky tak vždycky dojdu k jedničce. Zaujalo mě, že na vyzkoušení mi stačí pár řádků kódu, ale ani miliarda úspěšných pokusů by nestačila k důkazu. Kdyby to pro nějaké číslo neplatilo, buď by se posloupnost zacyklila jinde, nebo by rostla nade všechny meze. Tady se zabývám tou první možností.'],
      ['Co v cyklu počítám', 'V pokusu na úvodní stránce počítám každý krok zvlášť. V důkazu používám zkratku. Po lichém čísle je výsledek vždy sudý, takže rovnou počítám (3n + 1) / 2. Známý cyklus se tím zkrátí na 1 → 2 → 1. Lokální minimum je v tomto zápisu liché číslo, kterému v cyklu předchází sudé. V tom místě se klesání změní ve stoupání.'],
      ['Kolik minim by musel mít jiný cyklus', 'Předpokládám, že každé kladné celé číslo do 2<sup>71</sup> včetně dojde k jedničce. Vycházím přitom z výpočtu Davida Bařiny. Za tohoto předpokladu má <strong>každý netriviální kladný cyklus nejméně 115 lokálních minim</strong>. Věta tedy vylučuje cykly s nejvýše 114 minimy. Číslo 114 neudává délku cyklu.'],
      ['Na co jsem navázal', 'Počet minim studovali už Simons, de Weger a Hercher. Ve formálních důkazech v Lean 4 vyloučil Justin Alick cykly s nejvýše 101 minimy a Lee Marshall posunul hranici na 111. Na jejich práci navazuju případy se 112, 113 a 114 minimy. U posledního z nich zůstala po použití předchozích odhadů jediná možnost, kterou bylo potřeba vyloučit ostřejším odhadem.'],
      ['K čemu mi je AI a k čemu Lean', 'Já vybírám dílčí otázky, zadávám kontroly a porovnávám výsledky. S pomocí AI zkouším možné postupy, píšu programy, které připravují podklady pro důkaz, a převádím argumenty do Lean 4. Jádro Leanu kontroluje jednotlivé kroky. U věty <code>no_114_cycle_barina_only</code> ověřuje, že z uvedeného předpokladu plyne závěr o minimech. Samotný Bařinův výpočet v Leanu ověřený nemám.'],
      ['Co zůstává otevřené', 'Pořád by mohl existovat cyklus se 115 nebo více minimy. A i kdyby se podařilo vyloučit všechny další cykly, ještě by zbývalo ukázat, že žádná posloupnost neunikne do nekonečna. Celá Collatzova domněnka tak zůstává otevřená.'],
    ],
  },
  complexity: {
    title: 'Integer Complexity Lab',
    kind: 'Teorie čísel · Výpočetní experiment',
    short: 'Kolik jedniček stačí k zápisu čísla 2^k − 1? Hledám krátké zápisy a ověřuju, kdy už žádný kratší neexistuje.',
    intro: 'Patnáctku můžu sečíst z patnácti jedniček. Když ji ale rozložím na 3 × 5, stačí mi jich osm. Jak poznám, že se sedmi už to nepůjde?',
    actions: ['Přehled výsledků', 'Kód na GitHubu'],
    sections: [
      ['Kolik stojí jedno číslo', 'Smím používat jen jedničky, sčítání, násobení a závorky. Za každou jedničku zaplatím jeden bod. Nejmenšímu možnému počtu bodů se říká celočíselná složitost. U patnáctky se dají vyzkoušet všechny způsoby, jak jedničky rozdělit mezi poslední dva sčítance nebo činitele. Se sedmi jedničkami se dostanu nejvýš na 12. Osm je tedy minimum.'],
      ['Čísla ze samých jedniček', 'Na číslech tvaru 2<sup>k</sup> − 1 mě zaujalo, že ve dvojkové soustavě vypadají všechna podobně. Jsou to samé jedničky. Jak se ale mění cena za jejich zápis pomocí početních operací?'],
      ['Najít zápis je polovina práce', 'Když pro 2<sup>64</sup> − 1 najdu výraz se 132 jedničkami, mám horní mez. Stačí výraz spočítat a jedničky přepočítat. Pro dolní mez musím navíc vyloučit všechny zápisy se 131 jedničkami nebo méně. K tomu slouží certifikát. Obsahuje menší tvrzení, podle kterých může samostatný program zkontrolovat, proč nevyjde žádný levnější součet ani součin.'],
      ['Co vyšlo pro k od 62 do 69', 'Dvě implementace stejné metody se u všech osmi čísel shodly. Pro k od 62 do 67 navíc dva ověřovače přijaly certifikát dolní meze a odmítly jeho záměrně poškozenou kopii. U těchto šesti hodnot proto mluvím o výpočetně ověřeném minimu.', 'bounds'],
      ['Kde zatím chybí dolní mez', 'Pro k = 68 a 69 mám konkrétní zápisy se 141 a 144 jedničkami. Tím vím, že jich tolik stačí. Bez certifikátu dolní meze zůstává možnost, že to jde úsporněji. Shoda obou programů je užitečná kontrola, ale oba by mohly stejnou možnost přehlédnout.'],
      ['Co zkontroloval Lean 4', 'Pro ověřovač napsaný v Leanu mám důkaz, že když certifikát přijme, příslušná dolní mez platí. Pro k = 40 jádro Leanu ověřilo i konkrétní dolní mez 82. U k = 61 ověřilo zápis se 127 jedničkami. Kontrola opačné meze tam využila <code>native_decide</code>, takže se spoléhá i na překladač. Pro k od 62 do 69 zatím formální ověření v Leanu nemám.'],
      ['Jak na tom pracuju', 'Vybírám čísla, která chci prozkoumat, a určuju, jakou kontrolu musí výsledek projít. AI mi pomáhá s návrhy algoritmů, kódem a zápisem důkazů. U výpočtů mě zajímá i to, jestli ověřovač pozná chybu, kterou do certifikátu schválně vložíme. Další otázka je, jak získat a zkontrolovat chybějící dolní meze.'],
    ],
  },
}
