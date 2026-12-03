/**
 * 01 · Apertura. Primera visita de la sesión: el nombre entre "Centro" y
 * "Zona Hotelera", el marco y la foto apagada se encienden y la línea vertical
 * se llena con la descarga real (nunca más rápido que 2.4 s). Todo descargado:
 * el sol nace (el hueco redondo sube del pie con dos anillos de eco) y se
 * zambulle (2.5 s) hasta cubrir todo; la foto del hero se desinfla de 0.78 a 1.
 * Al volver en la misma sesión, solo el círculo. No reacciona al scroll ni a
 * gestos: es una carga.
 */
import { gsap } from 'gsap';
import { precarga } from './precarga.js';
import { D } from './ease.js';

const MIN = 2.4;

export function abertura({ aoMergulhar, aoTerminar }) {
	const html = document.documentElement;
	const versao = html.dataset.apertura;
	const el = document.querySelector('[data-abertura]');
	const fotoHero = document.querySelector('[data-hero-foto]');

	if (!el || (versao !== 'larga' && versao !== 'corta')) {
		if (el) el.remove();
		aoMergulhar(0);
		aoTerminar();
		return;
	}
	try { sessionStorage.setItem('pn-visto', '1'); } catch (e) { /* privado */ }

	const bloqueia = (e) => e.preventDefault();
	window.addEventListener('wheel', bloqueia, { passive: false });
	window.addEventListener('touchmove', bloqueia, { passive: false });
	const teclas = (e) => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) e.preventDefault(); };
	window.addEventListener('keydown', teclas);
	window.scrollTo(0, 0);

	const vmax = () => Math.max(innerWidth, innerHeight);
	const vmin = () => Math.min(innerWidth, innerHeight);
	const ecos = el.querySelectorAll('.pn-abertura__eco');
	const linha = el.querySelector('[data-abertura-linha]');
	if (fotoHero) gsap.set(fotoHero, { scale: 0.78 });

	const fim = () => {
		window.removeEventListener('wheel', bloqueia);
		window.removeEventListener('touchmove', bloqueia);
		window.removeEventListener('keydown', teclas);
		html.dataset.apertura = 'feita';
		el.remove();
		aoTerminar();
	};

	const nascer = () => {
		const tl = gsap.timeline({ onComplete: fim });
		const r0 = vmin() * 0.085;
		tl.set(el, { '--r': `${r0}px`, '--cy': '118%' })
			.to(el.querySelectorAll('.pn-abertura__nome, .pn-abertura__linha, .pn-abertura__marco'), { opacity: 0, duration: D.media, ease: 's-in' }, 0)
			.to(el, { '--cy': '58%', duration: 1.2, ease: 's-out' }, 0.1)
			.fromTo(ecos, { scale: 1, opacity: 0.8 }, { scale: 3.2, opacity: 0, duration: 1.6, ease: 's-out', stagger: 0.35 }, 0.7)
			.add(() => aoMergulhar(0.35), 1.35)
			.to(el, { '--r': `${vmax() * 1.2}px`, '--cy': '30%', duration: 2.5, ease: 's-mergulho' }, 1.35);
		if (fotoHero) tl.to(fotoHero, { scale: 1, duration: 2.5, ease: 's-mergulho', clearProps: 'transform' }, 1.35);
		return tl;
	};

	if (versao === 'corta') {
		gsap.set(el, { '--r': '0px' });
		precarga(() => {}).then(nascer);
		return;
	}

	// Versión larga.
	const tl = gsap.timeline();
	const titulo = el.querySelector('.pn-abertura__titulo');
	titulo.innerHTML = [...titulo.textContent].map((c) => (c === ' ' ? ' ' : `<span class="pn-letra">${c}</span>`)).join('');
	tl.from(titulo.querySelectorAll('.pn-letra'), { rotateY: -88, yPercent: 60, opacity: 0, duration: D.longa, ease: 's-out', stagger: 0.035 }, 0.2)
		.to(el.querySelectorAll('.pn-abertura__lado, .pn-abertura__simbolo'), { opacity: 1, duration: D.longa, ease: 's-out', stagger: 0.09 }, 0.5)
		.from(el.querySelector('.pn-abertura__cursiva'), { x: '1em', rotate: 30, opacity: 0, duration: D.longa, ease: 's-out' }, 0.7)
		.to(el.querySelector('.pn-abertura__marco'), { opacity: 1, duration: D.longa, ease: 's-ease' }, 0.4);

	const t0 = performance.now();
	let real = 0;
	const prog = { v: 0 };
	const tick = () => {
		const tempo = Math.min(1, (performance.now() - t0) / 1000 / MIN);
		const alvo = Math.min(real, tempo);
		prog.v += (alvo - prog.v) * 0.12;
		gsap.set(linha, { scaleY: prog.v });
		if (prog.v > 0.995 && real >= 1 && tempo >= 1) {
			gsap.ticker.remove(tick);
			gsap.set(linha, { scaleY: 1 });
			gsap.delayedCall(0.25, nascer);
		}
	};
	gsap.ticker.add(tick);
	precarga((p) => { real = p; });
}
