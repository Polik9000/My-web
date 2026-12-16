// The static chart uses the ordinary (unshortened) steps of the homepage demo.
export function orbit({ t }) {
  const values = [27]
  for (let n = 27; n !== 1;) {
    n = n % 2 ? 3*n+1 : n/2
    values.push(n)
  }
  const peak = Math.max(...values)
  const steps = values.length - 1
  const x = i => 34+492*i/steps
  const points = values.map((v,i)=>[x(i).toFixed(2), (282-183*v/peak).toFixed(2)])
  const max = new Intl.NumberFormat(t('cs-CZ','en-GB')).format(peak)
  const label = t('Posloupnost od 27 do 1 má 111 kroků a maximum 9 232.', 'The sequence from 27 to 1 takes 111 steps and peaks at 9,232.')
  return `<div class="art maths-art"><svg role="img" aria-label="${label}" viewBox="0 0 560 365">
    <text class="formula" x="30" y="58">27 → 1</text>
    <text class="math-label" x="528" y="55" text-anchor="end">${steps} ${t('kroků','steps')}</text>
    <path d="M34 99H526M34 160H526M34 221H526M34 282H526" stroke="currentColor" opacity=".17"/>
    <polyline points="${points.join(' ')}" fill="none" stroke="var(--accent)" stroke-linejoin="round" stroke-width="3"/>
    <circle cx="${x(values.indexOf(peak))}" cy="99" r="6" fill="var(--accent)"/>
    <text x="${x(values.indexOf(peak))-14}" y="91" text-anchor="end" class="math-label">${max}</text>
    ${[0,25,50,75,100].map(i=>`<text class="math-axis" x="${x(i)}" y="324" text-anchor="middle">${i}</text>`).join('')}
  </svg></div>`
}

export function ones({ t }) {
  const label = t('Zápis čísla 15 pomocí osmi jedniček. Součin součtu tří a součtu pěti jedniček.', '15 written with eight ones. The sum of three ones times the sum of five ones.')
  const sum = (n, cx) => {
    const start = cx - (n-1)*26
    return `<path d="M${cx} 203V227H${start}H${2*cx-start}" stroke="currentColor" fill="none" opacity=".38" stroke-width="2"/>
      <text class="factor" x="${cx}" y="188">${n}</text>
      ${Array.from({ length:n }, (_, i) => {
        const x = start+i*52
        return `<path d="M${x} 227v17" stroke="currentColor" opacity=".38" stroke-width="2"/>
          <text x="${x}" y="276" class="unit">1</text>${i<n-1 ? `<text x="${x+26}" y="273" class="math-axis">+</text>` : ''}`
      }).join('')}`
  }
  return `<div class="art maths-art"><svg role="img" aria-label="${label}" viewBox="0 0 560 365" text-anchor="middle">
    <text x="280" y="78" class="formula">15</text>
    <path d="M280 94v26H126v21M280 120H384v21" stroke="currentColor" stroke-width="2" fill="none" opacity=".38"/>
    <text x="255" y="183" class="factor">×</text>
    ${sum(3,126)}${sum(5,384)}
    <text x="280" y="333" class="math-label">${t('8 jedniček','8 ones')}</text>
  </svg></div>`
}
