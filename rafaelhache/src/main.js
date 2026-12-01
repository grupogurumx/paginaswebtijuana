import '@fontsource/anton/400.css'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/caveat/index.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/secoes.css'
import './styles/enjambre.css'
import { iniciar } from './js/enjambre.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const html = document.documentElement

// ---------- selección del editor en hover y foco ----------
const hov = document.createElement('div')
hov.className = 'sel-hover'
hov.innerHTML = '<i></i><i></i><i></i><i></i>'
document.body.appendChild(hov)
let alvoHov = null
const CLICAVEL = 'a, button, [role="slider"], input, textarea'
function mostrarSel(el) {
  alvoHov = el
  const r = el.getBoundingClientRect()
  Object.assign(hov.style, { left: r.left - 4 + 'px', top: r.top - 4 + 'px', width: r.width + 8 + 'px', height: r.height + 8 + 'px' })
  hov.classList.add('on')
}
function esconderSel() { alvoHov = null; hov.classList.remove('on') }
document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch') return
  const el = e.target.closest(CLICAVEL)
  if (el && !el.closest('.barra, dialog')) mostrarSel(el); else esconderSel()
})
document.addEventListener('focusin', (e) => {
  const el = e.target.closest(CLICAVEL)
  if (el && el.matches(':focus-visible') && !el.closest('dialog')) mostrarSel(el)
})
document.addEventListener('focusout', esconderSel)
// hover apagado mientras la página se desplaza con el cursor quieto
let rolTimer
addEventListener('scroll', () => {
  if (!html.classList.contains('rolando')) { html.classList.add('rolando'); esconderSel() }
  clearTimeout(rolTimer)
  rolTimer = setTimeout(() => html.classList.remove('rolando'), 180)
}, { passive: true })
document.addEventListener('pointermove', () => { if (html.classList.contains('rolando')) { html.classList.remove('rolando') } }, { passive: true })

// ---------- nav: punto rojo en la sección en pantalla ----------
const linksNav = $$('.nav__links a')
const io = new IntersectionObserver((ents) => {
  ents.forEach((en) => {
    if (en.isIntersecting) {
      const id = en.target.id
      linksNav.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + id))
    }
  })
}, { rootMargin: '-45% 0px -50% 0px' })
;['proyectos', 'sobre', 'trayectoria', 'contacto'].forEach((id) => { const s = document.getElementById(id); s && io.observe(s) })
const ioHero = new IntersectionObserver(([en]) => { if (en.isIntersecting) linksNav.forEach((a) => a.classList.remove('ativo')) }, { rootMargin: '-45% 0px -50% 0px' })
ioHero.observe($('.hero'))

// ---------- proyectos: filtro y búsqueda ----------
const abas = $$('.abas [data-filtro]')
const cards = $$('.card')
const busca = $('.busca input')
const vazio = $('.cards__vazio')
let filtro = 'todos'
function aplicarFiltro() {
  const q = busca.value.trim().toLowerCase()
  let visiveis = 0
  cards.forEach((c) => {
    const passaFiltro = filtro === 'todos' || c.dataset.cat === filtro
    const passaBusca = !q || (c.dataset.busca + ' ' + c.textContent).toLowerCase().includes(q)
    c.classList.toggle('apagado', !passaFiltro)          // apaga sin mover el layout
    c.classList.toggle('oculto', !passaBusca)            // la búsqueda sí quita de la cuadrícula
    if (passaBusca) visiveis++
  })
  vazio.hidden = visiveis > 0
}
abas.forEach((b) => b.addEventListener('click', () => {
  filtro = b.dataset.filtro
  abas.forEach((o) => o.setAttribute('aria-selected', String(o === b)))
  aplicarFiltro()
}))
busca.addEventListener('input', aplicarFiltro)
$('.limpar').addEventListener('click', () => { busca.value = ''; aplicarFiltro(); busca.focus() })

// ---------- herramientas: franja que corre ----------
const ferr = $('.ferramentas')
const trilho = $('.faixa__trilho')
;[...trilho.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); trilho.appendChild(c) })
let fx = 0, pausado = false, empurrao = 0, ultimo = performance.now()
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches
function correr(now) {
  const dt = Math.min(50, now - ultimo); ultimo = now
  if (!ferr.classList.contains('grade')) {
    const meio = trilho.scrollWidth / 2
    if (!pausado && !reduz) fx -= dt * 0.035
    if (empurrao) { const p = empurrao * 0.12; fx += p; empurrao -= p; if (Math.abs(empurrao) < .5) empurrao = 0 }
    if (fx <= -meio) fx += meio
    if (fx > 0) fx -= meio
    trilho.style.transform = `translateX(${fx}px)`
  }
  requestAnimationFrame(correr)
}
requestAnimationFrame(correr)
$('[data-pausa]').addEventListener('click', (e) => {
  pausado = !pausado
  e.currentTarget.textContent = pausado ? '▶' : '❚❚'
  e.currentTarget.setAttribute('aria-label', pausado ? 'Reanudar la franja' : 'Pausar la franja')
})
$$('[data-dir]').forEach((b) => b.addEventListener('click', () => { empurrao += -b.dataset.dir * 220 }))
$('.ver-todas').addEventListener('click', (e) => {
  const on = ferr.classList.toggle('grade')
  e.currentTarget.setAttribute('aria-expanded', String(on))
  e.currentTarget.innerHTML = on ? 'Ver menos <span aria-hidden="true">−</span>' : 'Ver todas (8) <span aria-hidden="true">+</span>'
})

// ---------- comparador del boceto al aire ----------
const comp = $('.comparador')
const manija = $('.comparador__manija')
function setPos(v) {
  v = Math.max(0, Math.min(100, v))
  comp.style.setProperty('--pos', v + '%')
  manija.setAttribute('aria-valuenow', Math.round(v))
}
window.__comparador = setPos
let arrastando = false
const porX = (x) => { const r = comp.getBoundingClientRect(); return ((x - r.left) / r.width) * 100 }
manija.addEventListener('pointerdown', (e) => { arrastando = true; manija.setPointerCapture(e.pointerId) })
manija.addEventListener('pointermove', (e) => { if (arrastando) setPos(porX(e.clientX)) })
manija.addEventListener('pointerup', () => { arrastando = false })
comp.addEventListener('click', (e) => { if (e.isTrusted && e.target === comp || e.target.closest('.comparador__final, .comparador__boceto')) setPos(porX(e.clientX)) })
manija.addEventListener('keydown', (e) => {
  const v = parseFloat(manija.getAttribute('aria-valuenow'))
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setPos(v - 5); e.preventDefault() }
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setPos(v + 5); e.preventDefault() }
  if (e.key === 'Home') setPos(0)
  if (e.key === 'End') setPos(100)
})

// ---------- trayectoria: acordeón (una abierta a la vez) ----------
const exps = $$('.exp')
function abrir(exp) {
  exps.forEach((x) => {
    const on = x === exp && !x.hasAttribute('data-aberto')
    x.toggleAttribute('data-aberto', on)
    x.querySelector('.exp__cab').setAttribute('aria-expanded', String(on))
  })
}
exps.forEach((x) => x.querySelector('.exp__cab').addEventListener('click', () => abrir(x)))

// ---------- contacto: formulario que arma el correo ----------
const dlg = $('#form-contacto')
$$('[data-abre-form]').forEach((b) => b.addEventListener('click', () => dlg.showModal()))
$('[data-fecha]').addEventListener('click', () => dlg.close())
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
dlg.querySelector('form').addEventListener('submit', (e) => {
  const f = new FormData(e.target)
  const assunto = `Proyecto de ${f.get('nome')}`
  const corpo = `${f.get('msg')}\n\n${f.get('nome')} · ${f.get('email')}`
  location.href = `mailto:info@rafaelhache.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
})

// estado inicial de los componentes (para "armar de nuevo")
window.__resetComponentes = () => {
  filtro = 'todos'; busca.value = ''
  abas.forEach((o) => o.setAttribute('aria-selected', String(o.dataset.filtro === 'todos')))
  aplicarFiltro()
  setPos(50)
  exps.forEach((x, i) => { x.toggleAttribute('data-aberto', i === 0); x.querySelector('.exp__cab').setAttribute('aria-expanded', String(i === 0)) })
}

iniciar()
