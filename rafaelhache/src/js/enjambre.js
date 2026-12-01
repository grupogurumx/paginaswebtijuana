// El enjambre: cursores de colores que arman la página frente a quien la visita.
// Cada sección es una "etapa". Cada pieza con data-b se esboza (caja de selección + esbozo gris)
// y después se aplica (texto, neón, bloque o foto). Listas [data-lista]: el primer ítem nace
// desde cero y los demás salen de una copia arrastrada. [data-ajuste="x,y"]: nace desplazado y
// un agente lo arrastra hasta encajar con la línea guía rosa.

const html = document.documentElement
const NOMES = ['Ana', 'Leo', 'Iván', 'Sofi', 'Beto', 'Majo', 'Hugo', 'Vale', 'Toño', 'Gaby', 'Saúl', 'Rocío', 'Nico', 'Paty', 'Emi', 'Lalo', 'Caro', 'Ramón', 'Fer', 'Dani', 'Lupe', 'Memo', 'Isa', 'Chuy', 'Ceci', 'Pepe', 'Mari', 'Kike', 'Zoe']
const CORES = ['#3ea2ff', '#ff3e9a', '#ffb020', '#3ddc84', '#a46bff', '#ff6a3d', '#22d3ee', '#f472b6', '#facc15', '#60a5fa', '#34d399', '#fb7185', '#c084fc', '#f97316', '#2dd4bf', '#e879f9', '#a3e635', '#38bdf8', '#fda4af', '#fbbf24', '#818cf8', '#4ade80', '#f43f5e', '#06b6d4', '#eab308', '#d946ef', '#10b981', '#f59e0b', '#8b5cf6']

const celular = () => matchMedia('(max-width: 760px)').matches
const LIMIAR = 0.62

let VEL = 1
let inicioArmado = performance.now()
let direto = false         // ?pronto
let camada, barra, ui = {}
let agentes = []
let etapas = []
let fase = 'abertura'      // abertura | armando | final
let fimEm = 0
let tour = null
const tocado = new Set()   // componentes que la persona ya tocó: no se prueban

// ---------- tiempo ----------
const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
function tween(ms, fn, ctx = {}, curva = ease) {
  return new Promise((res) => {
    if (ctx.abortado) { fn(1); return res() }
    let p = 0, last = performance.now()
    const step = (now) => {
      if (ctx.abortado) { fn(1); return res() }
      p += (now - last) / (ms / (VEL * (ctx.mult || 1)))
      last = now
      if (p >= 1) { fn(1); return res() }
      fn(curva(p))
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  })
}
const espera = (ms, ctx = {}) => tween(ms, () => {}, ctx, (t) => t)

// ---------- geometría (coordenadas del documento) ----------
function caixa(el) {
  const r = el.getBoundingClientRect()
  return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }
}
function no(tag, cls, pai = camada) {
  const e = document.createElement(tag)
  if (cls) e.className = cls
  pai.appendChild(e)
  return e
}
const pos = (e, x, y) => { e.style.transform = `translate3d(${x}px, ${y}px, 0)` }
const tam = (e, w, h) => { e.style.width = w + 'px'; e.style.height = h + 'px' }

// ---------- agentes ----------
class Agente {
  constructor(i, x, y) {
    this.i = i
    this.cor = CORES[i % CORES.length]
    this.livre = true
    this.el = no('div', 'agente')
    this.el.style.setProperty('--c', this.cor)
    this.el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.8L21 10.6Z" fill="${this.cor}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><g class="ic-copiar"><circle cx="19" cy="19" r="5" fill="#fff"/><path d="M19 16.5v5M16.5 19h5" stroke="${this.cor}" stroke-width="1.8"/></g></svg><span class="ag-nome">${NOMES[i % NOMES.length]}</span>`
    this.x = x; this.y = y
    pos(this.el, x, y)
  }
  modo(m) { this.el.dataset.modo = m || '' }
  ir(x, y, ctx, ms) {
    const x0 = this.x, y0 = this.y
    const d = Math.hypot(x - x0, y - y0)
    const dur = ms ?? Math.min(760, 200 + d * 0.38)
    // curva suave: un poco de arco
    const nx = -(y - y0) / (d || 1), ny = (x - x0) / (d || 1)
    const arco = Math.min(60, d * 0.12) * (this.i % 2 ? 1 : -1)
    return tween(dur, (t) => {
      const b = Math.sin(Math.PI * t) * arco
      this.x = x0 + (x - x0) * t + nx * b
      this.y = y0 + (y - y0) * t + ny * b
      pos(this.el, this.x, this.y)
    }, ctx)
  }
  colocar(x, y) { this.x = x; this.y = y; pos(this.el, x, y) }
}

function borda() {
  const w = innerWidth, h = innerHeight, lado = Math.floor(Math.random() * 4)
  const sx = scrollX, sy = scrollY
  if (lado === 0) return [sx - 40, sy + Math.random() * h]
  if (lado === 1) return [sx + w + 20, sy + Math.random() * h]
  if (lado === 2) return [sx + Math.random() * w, sy - 40]
  return [sx + Math.random() * w, sy + h + 20]
}
function novoAgente() {
  const [x, y] = borda()
  const a = new Agente(agentes.length, x, y)
  agentes.push(a)
  atualizarBarra()
  return a
}
const maxAgentes = () => (celular() ? 8 : 29)
const iniciais = () => (celular() ? 8 : 18)

// ---------- piezas ----------
function prepararNeon(el) {
  if (el.dataset.neon) return
  el.dataset.neon = '1'
  const partir = (node) => {
    ;[...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment()
        for (const ch of c.textContent) {
          const s = document.createElement('span')
          s.className = 'l'
          s.setAttribute('aria-hidden', 'true')
          s.textContent = ch
          frag.appendChild(s)
        }
        c.replaceWith(frag)
      } else if (c.nodeType === 1) {
        c.classList.add('l')
        c.setAttribute('aria-hidden', 'true')
      }
    })
  }
  partir(el)
  if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.trim())
}

function tipo(el) { return el.dataset.b }
function ehCopia(el) {
  const pai = el.parentElement
  if (!pai || !pai.hasAttribute('data-lista')) return false
  return pai.querySelector(':scope > [data-b]') !== el
}
function fonteDaCopia(el) { return el.parentElement.querySelector(':scope > [data-b]') }

function pronta(el) {
  el.classList.add('b-ok')
  el.style.clipPath = ''
  el.style.translate = ''
  el.style.opacity = ''
  el.querySelectorAll('.l').forEach((l) => l.classList.remove('l--acesa'))
  if (tipo(el) === 'foto') { const img = el.querySelector('img'); img?.classList.remove('foto-pb'); img?.classList.add('foto-cor') }
}

function limparPeca(p) {
  p.extras.forEach((e) => e.remove())
  p.extras = []
}

// ---------- etapas ----------
function montarEtapas() {
  etapas = []
  const secs = [...document.querySelectorAll('[data-sec]')]
  for (const s of secs) {
    const pecas = [...s.querySelectorAll('[data-b]')]
    if (s.dataset.sec === 'hero' && celular()) {
      for (const g of ['a', 'b', 'c']) {
        const ps = pecas.filter((p) => p.closest('[data-g]')?.dataset.g === g)
        etapas.push(novaEtapa('hero-' + g, ps[0] || s, ps))
      }
    } else if (s.dataset.sec === 'pie') {
      continue
    } else {
      etapas.push(novaEtapa(s.dataset.sec, s, pecas))
    }
  }
  return etapas
}
function novaEtapa(nome, gatilho, els) {
  return {
    nome, gatilho, estado: 'espera', ctx: { mult: 1, abortado: false },
    pecas: els.map((el) => ({ el, extras: [], feito: null })),
  }
}
const nomeBonito = { nav: 'Navegación', hero: 'Portada', proyectos: 'Proyectos', bastidor: 'Detrás de cámaras', sobre: 'Sobre mí', trayectoria: 'Trayectoria', contacto: 'Contacto' }

function deslocamento(el) {
  const a = el.dataset.ajuste
  if (!a || celular()) return null
  const [x, y] = a.split(',').map(Number)
  return { x, y }
}

// Fase 1: esbozo. El agente arrastra la caja azul con la medida y deja el gris.
async function esbocar(ag, p, ctx) {
  const el = p.el
  const d = deslocamento(el)
  if (d) el.style.translate = `${d.x}px ${d.y}px`
  const c = caixa(el)
  await ag.ir(c.x, c.y, ctx)
  const sel = no('div', 'selbox')
  sel.innerHTML = '<i></i><i></i><i></i><i></i><span class="medida"></span>'
  const med = sel.querySelector('.medida')
  pos(sel, c.x, c.y)
  p.extras.push(sel)
  const x0 = ag.x, y0 = ag.y
  await tween(Math.min(480, 220 + (c.w + c.h) * 0.18), (t) => {
    const w = Math.max(1, c.w * t), h = Math.max(1, c.h * t)
    tam(sel, w, h)
    med.textContent = `${Math.round(w)} × ${Math.round(h)}`
    ag.colocar(x0 + (c.x + c.w - x0) * t, y0 + (c.y + c.h - y0) * t)
  }, ctx, easeOut)
  const t = tipo(el)
  const esb = no('div', 'esboco' + (t === 'txt' ? ' esboco--txt' : t === 'foto' ? ' esboco--foto' : ''))
  pos(esb, c.x, c.y); tam(esb, c.w, c.h)
  if (t === 'txt') esb.style.backgroundSize = `100% ${Math.max(14, Math.min(40, parseFloat(getComputedStyle(el).lineHeight) || 20))}px`
  p.extras.push(esb)
  p.esboco = esb
  requestAnimationFrame(() => esb.classList.add('on'))
  sel.remove()
}

// Ajustar: el agente toma la pieza desplazada y la arrastra de regreso, con la línea guía rosa.
async function ajustar(ag, p, ctx) {
  const el = p.el
  const d = deslocamento(el)
  if (!d) return
  const c = caixa(el)
  await ag.ir(c.x + c.w * .5, c.y + Math.min(c.h * .5, 80), ctx)
  ag.modo('mover')
  const gx = c.x - d.x, gy = c.y - d.y
  const linhas = []
  if (d.x) { const g = no('div', 'guia guia--v'); pos(g, gx, gy - 40); g.style.height = c.h + 80 + 'px'; linhas.push(g) }
  if (d.y) { const g = no('div', 'guia guia--h'); pos(g, gx - 40, gy); g.style.width = c.w + 80 + 'px'; linhas.push(g) }
  linhas.forEach((g) => { g.style.opacity = 0; p.extras.push(g) })
  const ax = ag.x, ay = ag.y
  await tween(Math.min(1000, 420 + Math.hypot(d.x, d.y) * 3), (t) => {
    const k = 1 - t
    el.style.translate = `${d.x * k}px ${d.y * k}px`
    if (p.esboco) pos(p.esboco, gx + d.x * k, gy + d.y * k)
    ag.colocar(ax - d.x * t, ay - d.y * t)
    linhas.forEach((g) => { g.style.opacity = t > .45 ? 1 : 0 })
  }, ctx)
  el.style.translate = ''
  await espera(160, ctx)
  linhas.forEach((g) => g.remove())
  ag.modo('')
}

// Fase 2: aplicar el contenido.
async function aplicar(ag, p, ctx) {
  const el = p.el
  const c = caixa(el)
  await ag.ir(c.x + Math.min(c.w - 6, 26), c.y + Math.min(c.h - 6, 18), ctx)
  const t = tipo(el)
  p.esboco?.classList.remove('on')
  if (t === 'neon') {
    prepararNeon(el)
    const ls = [...el.querySelectorAll('.l')]
    el.classList.add('b-ok')
    const passo = 360 / ls.length + 34
    const ax = ag.x
    for (let i = 0; i < ls.length; i++) {
      if (ctx.abortado) break
      ls[i].classList.add('l--acesa')
      const r = ls[i].getBoundingClientRect()
      ag.colocar(r.right + scrollX - 4, ag.y)
      await espera(passo, ctx)
    }
    if (ctx.abortado) ag.colocar(ax, ag.y)
  } else if (t === 'txt') {
    el.style.clipPath = 'inset(-20% 100% -20% -2%)'
    el.style.opacity = 1
    const x0 = ag.x
    await tween(Math.min(950, 320 + c.w * 0.8), (k) => {
      el.style.clipPath = `inset(-20% ${100 - k * 100}% -20% -2%)`
      ag.colocar(x0 + (c.x + c.w - x0) * k, ag.y)
    }, ctx, (k) => k)
    el.classList.add('b-ok')
    el.style.clipPath = ''
    el.style.opacity = ''
  } else if (t === 'foto') {
    const img = el.querySelector('img')
    img?.classList.add('foto-pb')
    el.style.clipPath = 'inset(0 0 100% 0)'
    el.style.opacity = 1
    const y0 = ag.y
    await tween(780, (k) => {
      el.style.clipPath = `inset(0 0 ${100 - k * 100}% 0)`
      ag.colocar(ag.x, y0 + (c.h * .9) * k)
    }, ctx)
    el.style.clipPath = ''
    el.classList.add('b-ok')
    el.style.opacity = ''
    await espera(350, ctx)
    img?.classList.remove('foto-pb')
    img?.classList.add('foto-cor')
  } else {
    el.animate([{ opacity: 0, transform: 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: ctx.abortado ? 0 : 420 / VEL / (ctx.mult || 1), easing: 'cubic-bezier(.2,.7,.1,1)' })
    el.classList.add('b-ok')
    await espera(260, ctx)
  }
  limparPeca(p)
}

// Copiar con estilo, para que la copia arrastrada se vea igual fuera de su lugar.
function clonarComEstilo(src) {
  const dst = src.cloneNode(true)
  dst.removeAttribute('id')
  dst.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
  const a = [src, ...src.querySelectorAll('*')]
  const b = [dst, ...dst.querySelectorAll('*')]
  a.forEach((n, i) => {
    const cs = getComputedStyle(n)
    const st = b[i].style
    for (let j = 0; j < cs.length; j++) { const k = cs[j]; st.setProperty(k, cs.getPropertyValue(k)) }
  })
  return dst
}

// Duplicar: arrastra una copia del primer ítem hasta su lugar y cambia el contenido.
async function duplicar(ag, p, ctx, fonte) {
  await fonte.feito
  const el = p.el
  const s = caixa(fonte.el), c = caixa(el)
  if (ctx.abortado) return
  await ag.ir(s.x + s.w * .5, s.y + Math.min(s.h * .5, 40), ctx)
  ag.modo('copiar')
  const g = clonarComEstilo(fonte.el)
  g.classList.add('fantasma')
  Object.assign(g.style, { position: 'absolute', left: '0', top: '0', margin: '0', transition: 'none', animation: 'none', translate: 'none', opacity: '.92', width: s.w + 'px', height: s.h + 'px', boxSizing: 'border-box' })
  pos(g, s.x, s.y)
  camada.appendChild(g)
  p.extras.push(g)
  const ox = ag.x - s.x, oy = ag.y - s.y
  await tween(Math.min(950, 380 + Math.hypot(c.x - s.x, c.y - s.y) * .45), (t) => {
    const x = s.x + (c.x - s.x) * t, y = s.y + (c.y - s.y) * t
    pos(g, x, y)
    tam(g, s.w + (c.w - s.w) * t, s.h + (c.h - s.h) * t)
    ag.colocar(x + ox, y + oy)
  }, ctx)
  ag.modo('')
  p.esboco?.classList.remove('on')
  el.classList.add('b-ok')
  el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ctx.abortado ? 0 : 320 / VEL, easing: 'ease-out' })
  g.animate([{ opacity: .92 }, { opacity: 0 }], { duration: ctx.abortado ? 0 : 320 / VEL, fill: 'forwards' })
  await espera(320, ctx)
  limparPeca(p)
}

function livres(n) {
  const l = agentes.filter((a) => a.livre)
  // los más cercanos a la vista primero
  const cy = scrollY + innerHeight / 2
  l.sort((a, b) => Math.abs(a.y - cy) - Math.abs(b.y - cy))
  return l.slice(0, n)
}

async function trabalhar(ags, fila, fn, ctx) {
  let i = 0
  await Promise.all(ags.map(async (ag) => {
    while (i < fila.length && !ctx.abortado) {
      const p = fila[i++]
      await fn(ag, p, ctx)
    }
  }))
}

async function armarEtapa(e) {
  e.estado = 'armando'
  const ctx = e.ctx
  atualizarBarra()
  // llegan agentes nuevos por los bordes
  const novos = fase === 'armando' && e.nome !== 'nav' && !e.nome.startsWith('hero') ? 2 : 0
  for (let k = 0; k < novos && agentes.length < maxAgentes(); k++) novoAgente()
  const n = Math.max(3, Math.min(e.nome.startsWith('hero') ? 16 : 9, Math.ceil(e.pecas.length / 1.6)))
  const ags = livres(n)
  ags.forEach((a) => { a.livre = false })
  try {
    const base = e.pecas.filter((p) => !ehCopia(p.el))
    const copias = e.pecas.filter((p) => ehCopia(p.el))
    // promesas de "listo" para las fuentes de las copias
    base.forEach((p) => { p.feito = new Promise((r) => { p.ok = r }) })
    await trabalhar(ags, e.pecas, esbocar, ctx)
    await trabalhar(ags, [...base, ...copias], async (ag, p) => {
      if (ehCopia(p.el)) return duplicar(ag, p, ctx, e.pecas.find((q) => q.el === fonteDaCopia(p.el)))
      await ajustar(ag, p, ctx)
      await aplicar(ag, p, ctx)
      p.ok()
    }, ctx)
  } finally {
    concluir(e)
    ags.forEach((a) => { a.livre = true; a.modo('') })
  }
  if (!ctx.abortado) await provar(e, ags)
  atualizarBarra()
  verificarFinal()
}

function concluir(e) {
  e.pecas.forEach((p) => {
    if (tipo(p.el) === 'neon') prepararNeon(p.el)
    pronta(p.el)
    limparPeca(p)
    p.ok?.()
  })
  e.estado = 'pronta'
}
function fecharNaHora(e) {
  e.ctx.abortado = true
  if (e.estado === 'espera') concluir(e)
}

// ---------- pruebas: con la sección lista, un agente prueba lo que se puede tocar ----------
const provas = {
  async proyectos(ag, ctx) {
    if (tocado.has('filtro')) return
    const aba = document.querySelector('[data-filtro="salud"]'), todos = document.querySelector('[data-filtro="todos"]')
    await clicar(ag, aba, ctx); if (tocado.has('filtro')) return
    await espera(1300, ctx)
    await clicar(ag, todos, ctx)
  },
  async bastidor(ag, ctx) {
    if (tocado.has('comparador')) return
    const comp = document.querySelector('.comparador'), man = comp.querySelector('.comparador__manija')
    const c = caixa(comp)
    const m = caixa(man)
    await ag.ir(m.x + m.w / 2, m.y + m.h / 2, ctx)
    ag.modo('mover')
    for (const alvo of [22, 80, 50]) {
      if (tocado.has('comparador')) break
      const de = parseFloat(comp.style.getPropertyValue('--pos')) || 50
      await tween(900, (t) => {
        const v = de + (alvo - de) * t
        window.__comparador?.(v, false)
        ag.colocar(c.x + c.w * v / 100, ag.y)
      }, ctx)
      await espera(250, ctx)
    }
    ag.modo('')
  },
  async trayectoria(ag, ctx) {
    if (tocado.has('acordeao')) return
    const cabs = document.querySelectorAll('.exp__cab')
    await clicar(ag, cabs[1], ctx); if (tocado.has('acordeao')) return
    await espera(1500, ctx)
    if (!tocado.has('acordeao')) await clicar(ag, cabs[0], ctx)
  },
}
async function clicar(ag, el, ctx) {
  if (!el) return
  const c = caixa(el)
  await ag.ir(c.x + c.w / 2, c.y + c.h / 2, ctx)
  ag.el.animate([{ scale: 1 }, { scale: .82 }, { scale: 1 }], { duration: 220 })
  el.dispatchEvent(new CustomEvent('agente-clique', { bubbles: true }))
  el.click()
}
async function provar(e, ags) {
  const fn = provas[e.nome]
  if (!fn || !ags[0]) return
  const ag = ags[0]
  ag.livre = false
  e.provando = true
  try { await fn(ag, e.ctx) } finally { ag.livre = true; e.provando = false }
}

// ---------- vigilancia del scroll ----------
function vigiar() {
  if (fase === 'abertura') return
  const vh = innerHeight
  for (const e of etapas) {
    if (e.estado === 'pronta') continue
    const r = (e.gatilho.closest('[data-sec]') || e.gatilho).getBoundingClientRect()
    const rg = e.gatilho.getBoundingClientRect()
    if (e.estado === 'espera') {
      if (r.bottom < 0) { fecharNaHora(e); continue }            // pasó de largo: se cierra al instante
      if (rg.top < vh * LIMIAR) armarEtapa(e)
    } else if (e.estado === 'armando') {
      if (r.bottom < 0 || r.top > vh) fecharNaHora(e)           // salió de la pantalla: se cierra
      else if (e.nome.startsWith('hero') && scrollY > 40) e.ctx.mult = 5   // se desplazó a la mitad
    }
  }
  atualizarBarra()
}

// ---------- final: la fila que da vueltas ----------
let filaRaf = 0
function verificarFinal() {
  if (fase === 'final') return
  const cont = etapas.find((e) => e.nome === 'contacto')
  const todas = etapas.every((e) => e.estado === 'pronta' && !e.provando)
  if (todas || (cont && cont.estado === 'pronta' && !cont.provando && etapas.every((e) => e.estado !== 'armando'))) {
    etapas.forEach((e) => { if (e.estado !== 'pronta') fecharNaHora(e) })
    fase = 'final'
    fimEm = fimEm || performance.now()
    iniciarFila()
    atualizarBarra()
  }
}
function iniciarFila() {
  cancelAnimationFrame(filaRaf)
  const hist = []
  const passo = 7
  let t = Math.random() * 100
  let last = performance.now()
  agentes.forEach((a) => a.el.classList.add('fila'))
  const loop = (now) => {
    const dt = Math.min(50, now - last); last = now
    t += dt * 0.00032 * Math.min(VEL, 2)
    const w = innerWidth, h = innerHeight
    // trayectoria que cambia sola: S, ochos y arcos amplios
    const fa = 1 + 0.5 * Math.sin(t * 0.13), fb = 2 + Math.sin(t * 0.07)
    const x = w * (0.5 + 0.38 * Math.sin(t * fa))
    const y = h * (0.48 + 0.3 * Math.sin(t * fb + 0.6))
    hist.unshift([x, y])
    if (hist.length > agentes.length * passo + 2) hist.length = agentes.length * passo + 2
    agentes.forEach((a, i) => {
      const p = hist[Math.min(hist.length - 1, i * passo)]
      a.colocar(p[0] + scrollX, p[1] + scrollY)
    })
    filaRaf = requestAnimationFrame(loop)
  }
  // primero se reúnen en el punto inicial
  Promise.all(agentes.map((a, i) => a.ir(innerWidth / 2 + scrollX - i * 4, innerHeight * .48 + scrollY, {}, 700 + i * 30))).then(() => {
    if (fase === 'final') filaRaf = requestAnimationFrame(loop)
  })
}

// ---------- barra ----------
function criarBarra() {
  barra = document.createElement('div')
  barra.className = 'barra escondida'
  barra.setAttribute('role', 'region')
  barra.setAttribute('aria-label', 'Agentes armando la página')
  barra.innerHTML = `
    <div class="barra__av" aria-hidden="true"></div>
    <span class="barra__txt" aria-live="polite"></span>
    <span class="barra__capas"><span class="barra__n"></span><span class="barra__prog"><i></i></span></span>
    <button type="button" class="barra__btn" data-tour aria-pressed="false">Tour</button>
    <div class="barra__vel" role="group" aria-label="Velocidad">
      <button type="button" data-v="1" aria-pressed="true">1×</button><button type="button" data-v="2" aria-pressed="false">2×</button><button type="button" data-v="4" aria-pressed="false">4×</button>
    </div>
    <button type="button" class="barra__btn" data-rearmar aria-label="Armar de nuevo" title="Armar de nuevo">↻</button>`
  document.body.appendChild(barra)
  ui.av = barra.querySelector('.barra__av')
  ui.txt = barra.querySelector('.barra__txt')
  ui.n = barra.querySelector('.barra__n')
  ui.prog = barra.querySelector('.barra__prog i')
  ui.tour = barra.querySelector('[data-tour]')
  barra.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => {
    VEL = +b.dataset.v
    barra.querySelectorAll('[data-v]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)))
  }))
  ui.tour.addEventListener('click', () => (tour ? pararTour() : iniciarTour()))
}
function atualizarBarra() {
  if (!barra) return
  const n = agentes.length
  const av = agentes.slice(0, 5).map((a) => `<span style="--c:${a.cor}"></span>`).join('') + (n > 5 ? `<span style="--c:#2a2324">+${n - 5}</span>` : '')
  if (ui.av.dataset.n !== String(n)) { ui.av.innerHTML = av; ui.av.dataset.n = n }
  const total = etapas.reduce((s, e) => s + e.pecas.length, 0)
  const feitas = etapas.reduce((s, e) => s + e.pecas.filter((p) => p.el.classList.contains('b-ok')).length, 0)
  ui.n.textContent = `Capas ${feitas}/${total}`
  ui.prog.style.width = (total ? (feitas / total) * 100 : 0) + '%'
  let txt
  if (fase === 'abertura') txt = 'Escaneando la página…'
  else if (fase === 'final') txt = direto ? `Armada · ${n} agentes` : `Armada por ${n} agentes en ${Math.round((fimEm - inicioArmado) / 1000)} s`
  else {
    const a = etapas.find((e) => e.estado === 'armando')
    txt = `${n} agentes · ${a ? 'armando ' + (nomeBonito[a.nome.replace(/-\w$/, '')] || a.nome) : 'esperando tu scroll'}`
  }
  if (ui.txt.textContent !== txt) ui.txt.textContent = txt
}

// ---------- tour ----------
function iniciarTour() {
  const alvo = { cancel: false }
  tour = alvo
  ui.tour.setAttribute('aria-pressed', 'true')
  ui.tour.textContent = 'Detener'
  const corta = (ev) => { if (ev.isTrusted) pararTour() }
  alvo.corta = corta
  ;['wheel', 'touchstart', 'keydown'].forEach((t) => addEventListener(t, corta, { passive: true, once: true }))
  ;(async () => {
    const secs = [...document.querySelectorAll('main > [data-sec]')]
    for (const s of secs) {
      if (alvo.cancel) return
      const r = s.getBoundingClientRect()
      const y = scrollY + r.top - Math.max(0, (innerHeight - Math.min(r.height, innerHeight)) / 2) - (r.height > innerHeight ? 70 : 0)
      scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
      await esperarRolagem()
      const es = etapas.filter((e) => e.nome === s.dataset.sec || e.nome.startsWith(s.dataset.sec + '-'))
      while (!alvo.cancel && es.some((e) => e.estado !== 'pronta' || e.provando)) { vigiar(); await espera(150) }
      await espera(1300)
    }
    pararTour()
  })()
}
function esperarRolagem() {
  return new Promise((res) => {
    let ult = scrollY, quieto = 0
    const id = setInterval(() => {
      if (Math.abs(scrollY - ult) < 1) quieto++; else quieto = 0
      ult = scrollY
      if (quieto > 3) { clearInterval(id); res() }
    }, 80)
  })
}
function pararTour() {
  if (!tour) return
  tour.cancel = true
  ;['wheel', 'touchstart', 'keydown'].forEach((t) => removeEventListener(t, tour.corta))
  tour = null
  ui.tour.setAttribute('aria-pressed', 'false')
  ui.tour.textContent = 'Tour'
}

// ---------- apertura ----------
async function abertura() {
  fase = 'abertura'
  atualizarBarra()
  const sim = document.createElement('img')
  sim.src = '/simbolo.svg'
  sim.alt = ''
  sim.className = 'simbolo-abertura'
  document.body.appendChild(sim)
  for (let i = 0; i < iniciais(); i++) novoAgente()
  // listos: tipografías + foto del hero, con un mínimo para que se vea el escaneo
  const foto = document.querySelector('.hero__foto img')
  const carga = Promise.all([
    document.fonts.ready,
    foto && !foto.complete ? new Promise((r) => { foto.onload = foto.onerror = r }) : null,
    foto?.decode?.().catch(() => {}),
  ])
  let girando = true
  const cx = () => innerWidth / 2 + scrollX, cy = () => innerHeight / 2 + scrollY
  const raio = Math.min(innerWidth, innerHeight) * (celular() ? .3 : .22)
  // llegan y rodean el símbolo
  await Promise.all(agentes.map((a, i) => {
    const ang = (i / agentes.length) * Math.PI * 2
    return a.ir(cx() + Math.cos(ang) * raio, cy() + Math.sin(ang) * raio, {}, 700 + i * 22)
  }))
  let ang0 = 0, last = performance.now()
  const orbita = (now) => {
    if (!girando) return
    ang0 += (now - last) * 0.0009 * VEL; last = now
    agentes.forEach((a, i) => {
      const ang = ang0 + (i / agentes.length) * Math.PI * 2
      const r = raio * (1 + 0.06 * Math.sin(now / 300 + i))
      a.colocar(cx() + Math.cos(ang) * r, cy() + Math.sin(ang) * r)
    })
    requestAnimationFrame(orbita)
  }
  requestAnimationFrame(orbita)
  await Promise.all([carga, espera(1100)])
  girando = false
  sim.classList.add('sai')
  setTimeout(() => sim.remove(), 700)
  fase = 'armando'
  montarEtapas()
  // se dispersan
  await Promise.all(agentes.map((a) => {
    const ang = Math.random() * Math.PI * 2, d = raio * (1.3 + Math.random())
    return a.ir(cx() + Math.cos(ang) * d, cy() + Math.sin(ang) * d * .7, {}, 420)
  }))
  vigiar()
}

// ---------- armar de nuevo ----------
function reiniciarConteudo() {
  document.querySelectorAll('[data-b]').forEach((el) => {
    el.classList.remove('b-ok')
    el.style.translate = ''; el.style.clipPath = ''; el.style.opacity = ''
    el.querySelectorAll('.l').forEach((l) => l.classList.remove('l--acesa'))
    const img = el.querySelector('img'); img?.classList.remove('foto-cor', 'foto-pb')
  })
  window.__resetComponentes?.()
  tocado.clear()
}
export function rearmar() {
  if (html.classList.contains('sem-agentes')) return
  pararTour()
  cancelAnimationFrame(filaRaf)
  etapas.forEach((e) => { e.ctx.abortado = true; e.pecas.forEach(limparPeca) })
  agentes.forEach((a) => a.el.remove())
  agentes = []
  camada.innerHTML = ''
  html.classList.remove('pronto')
  html.classList.add('armando')
  fimEm = 0
  direto = false
  inicioArmado = performance.now()
  reiniciarConteudo()
  scrollTo({ top: 0, behavior: 'instant' })
  fase = 'abertura'
  requestAnimationFrame(() => abertura())
}

// ---------- inicio ----------
export function iniciar() {
  if (html.classList.contains('sem-agentes')) return
  camada = document.createElement('div')
  camada.id = 'camada'
  camada.setAttribute('aria-hidden', 'true')
  document.body.appendChild(camada)
  criarBarra()
  requestAnimationFrame(() => barra.classList.remove('escondida'))
  addEventListener('scroll', vigiar, { passive: true })
  addEventListener('resize', vigiar)
  document.addEventListener('click', (ev) => {
    if (!ev.isTrusted) return
    if (ev.target.closest('.abas, .busca')) tocado.add('filtro')
    if (ev.target.closest('.comparador')) tocado.add('comparador')
    if (ev.target.closest('.acordeao')) tocado.add('acordeao')
  }, true)
  document.addEventListener('pointerdown', (ev) => { if (ev.target.closest('.comparador')) tocado.add('comparador') }, true)
  document.addEventListener('input', (ev) => { if (ev.target.closest('.busca')) tocado.add('filtro') }, true)
  document.querySelectorAll('[data-rearmar]').forEach((b) => b.addEventListener('click', rearmar))

  document.querySelectorAll('[data-b="neon"]').forEach(prepararNeon)

  if (html.classList.contains('pronto')) {
    // ?pronto: abre armada, con la fila dando vueltas
    montarEtapas()
    etapas.forEach(concluir)
    for (let i = 0; i < iniciais(); i++) novoAgente()
    fase = 'final'
    direto = true
    iniciarFila()
    atualizarBarra()
    return
  }
  abertura()
}
