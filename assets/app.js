// All links and project stories work before enhancement.
const get = (selector, root = document) => root.querySelector(selector)
const toggle = get('.toggle')
const menu = get('#menu')
const mobile = matchMedia('(max-width: 860px)')
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  menu.hidden = mobile.matches && !open
}
function adapt() {
  toggle.hidden = !mobile.matches
  setMenu(false)
}
adapt()
mobile.addEventListener('change', adapt)
toggle.addEventListener('click', () => setMenu(menu.hidden))
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && mobile.matches) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenu(false)
    toggle.focus()
  }
})
get('.mast').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false)
})

const choices = get('#choices')
function carrySection() {
  const section = document.getElementById(location.hash.slice(1))
  choices.querySelectorAll('a').forEach(a => {
    a.hash = section?.matches('section, footer') ? section.id : ''
  })
}
carrySection()
window.addEventListener('hashchange', carrySection)

const form = get('#sequence')
if (form) {
  const chart = get('#chart')
  const detail = get('.sequence-detail')
  const format = new Intl.NumberFormat('cs-CZ')
  function run() {
    // Standard map, including the even step after each odd step.
    const n = get('#seed').valueAsNumber
    if (!Number.isInteger(n) || n < 1 || n > 9999) return
    let x = n
    const values = [n]
    while (x !== 1 && values.length <= 1000) {
      x = x % 2 ? 3 * x + 1 : x / 2
      values.push(x)
    }
    const max = Math.max(...values)
    const steps = values.length - 1
    const points = values.map((value, i) => [5 + 430 * i / (steps || 1), 145 - 140 * value / max])
    get('path',chart).setAttribute('d','M' + points.join(' L'))
    const peak = points[values.indexOf(max)]
    get('circle',chart).setAttribute('cx',peak[0])
    get('circle',chart).setAttribute('cy',peak[1])
    const word = steps === 1 ? 'krok' : (steps > 1 && steps < 5 ? 'kroky' : 'kroků')
    get('output').textContent = format.format(n) + ' → 1 · ' + steps + ' ' + word + ' · maximum ' + format.format(max)
    get('p',detail).textContent = values.map(v=>format.format(v)).join(' → ')
  }
  form.addEventListener('submit', event => {
    event.preventDefault()
    run()
  })
  run()
  form.hidden = detail.hidden = false
  chart.removeAttribute('hidden')
}
