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
const fold = get('.selector-toggle')
fold.hidden = false
const picker = get('.selector')
const selected = get('[aria-current]', choices).textContent
fold.dataset.letter = selected
picker.classList.add('enabled')
function setFolded(closed) {
  choices.hidden = closed
  fold.setAttribute('aria-expanded', String(!closed))
  fold.setAttribute('aria-label', (closed ? 'Rozbalit' : 'Sbalit') + ' přepínač návrhů, návrh ' + selected)
}
const compact = matchMedia('(max-width: 1199px)')
let pastIntro
function updateFold() {
  const away = window.scrollY > 80
  if (away === pastIntro) return
  pastIntro = away
  picker.classList.toggle('floating', away)
  if (compact.matches && !choices.contains(document.activeElement)) setFolded(mobile.matches || away)
}
function resizePicker() {
  setFolded(mobile.matches || (compact.matches && window.scrollY > 80))
}
fold.addEventListener('click', () => {
  if (mobile.matches) setMenu(false)
  setFolded(!choices.hidden)
})
document.addEventListener('click', event => {
  if (mobile.matches && !picker.contains(event.target)) setFolded(true)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !choices.hidden && picker.contains(document.activeElement)) {
    setFolded(true)
    fold.focus()
  }
})
window.addEventListener('scroll', updateFold, {passive:true})
compact.addEventListener('change', resizePicker)
mobile.addEventListener('change', resizePicker)
updateFold()
resizePicker()

function carrySection() {
  const section = document.getElementById(location.hash.slice(1))
  choices.querySelectorAll('a').forEach(a => {
    a.hash = section?.matches('section, footer') ? section.id : ''
  })
}
carrySection()
window.addEventListener('hashchange', carrySection)

const reel = get('.reel')
if (reel) {
  const posters = [...document.querySelectorAll('.slide')]
  const thumbs = [...reel.querySelectorAll('button')]
  const controls = get('.controls')
  const gallery = get('.gallery')
  const slides = get('.slides')
  let current = history.state?.project || 0
  function select(index) {
    current = (index + posters.length) % posters.length
    posters.forEach((card, i) => {
      card.hidden = !mobile.matches && i !== current
      thumbs[i].setAttribute('aria-pressed', String(i === current))
    })
  }
  function adaptGallery() {
    // Narrow screens show every link in reading order. Keep the desktop
    // selection when the reader rotates a tablet or returns to the page.
    const active = posters.findIndex(card => card.contains(document.activeElement))
    if (active >= 0) current = active
    controls.hidden = reel.hidden = mobile.matches
    slides.setAttribute('aria-live', mobile.matches ? 'off' : 'polite')
    select(current)
  }
  function showProject(index) {
    select(index)
    history.replaceState({ ...history.state, project:current }, '')
  }
  adaptGallery()
  mobile.addEventListener('change', adaptGallery)
  for (const button of controls.children) {
    button.addEventListener('click', () => showProject(current + Number(button.dataset.step)))
  }
  thumbs.forEach((button, i) => button.addEventListener('click', () => showProject(i)))
  gallery.addEventListener('keydown', event => {
    if (mobile.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    showProject(current + (event.key === 'ArrowLeft' ? -1 : 1))
    if (reel.contains(event.target)) thumbs[current].focus()
    if (slides.contains(event.target)) get('.poster', posters[current]).focus()
  })
  let touch
  slides.addEventListener('touchstart', event => { touch = !mobile.matches && event.touches.length === 1 ? event.touches[0] : null }, {passive:true})
  slides.addEventListener('touchend', event => {
    if (!touch || event.touches.length) return
    const dx = event.changedTouches[0].clientX - touch.clientX
    const dy = event.changedTouches[0].clientY - touch.clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) showProject(current - Math.sign(dx))
    touch = null
  }, {passive:true})
}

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

// The persistent gallery navigation follows the reader through the page.
if (reel && 'IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main > section, footer')]
  const nav = [...menu.querySelectorAll('a')]
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      nav.forEach(a => {
        if (a.hash.slice(1) === entry.target.id) a.setAttribute('aria-current','location')
        else a.removeAttribute('aria-current')
      })
    }
  }, {rootMargin:'-25% 0px -65% 0px'})
  sections.forEach(section => observer.observe(section))
}
