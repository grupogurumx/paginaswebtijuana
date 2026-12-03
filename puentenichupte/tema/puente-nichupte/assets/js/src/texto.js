/**
 * Seis entradas de texto y bloque, cada una con su salida y su estado inicial.
 *  h     títulos: letra de perfil subiendo, se pone de frente
 *  a     cursiva: letra acostada llegando desde la derecha
 *  p     párrafos: líneas saliendo de la máscara
 *  ctn   bloques subiendo
 *  linha líneas bajando
 *  slide fotos entrando por la diagonal
 * Entrada larga (1.3 s), salida corta (0.45 s). Disparo por hito (la pieza
 * cruza el pie de la pantalla) y por tiempo, nunca arrastrado por el scroll.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, STAGGER, reduz } from './ease.js';

gsap.registerPlugin(ScrollTrigger);

const LETRA = 0.028;

function letras(el) {
	if (el.dataset.dividido) return el.querySelectorAll('.pn-letra');
	el.dataset.dividido = '1';
	const walk = (node) => {
		[...node.childNodes].forEach((n) => {
			if (n.nodeType === 3) {
				const frag = document.createDocumentFragment();
				n.textContent.split(/(\s+)/).forEach((parte) => {
					if (!parte) return;
					if (/^\s+$/.test(parte)) { frag.appendChild(document.createTextNode(' ')); return; }
					const w = document.createElement('span');
					w.className = 'pn-palavra';
					[...parte].forEach((c) => {
						const l = document.createElement('span');
						l.className = 'pn-letra';
						l.textContent = c;
						w.appendChild(l);
					});
					frag.appendChild(w);
				});
				n.replaceWith(frag);
			} else if (n.nodeType === 1 && !n.matches('[data-texto]')) {
				walk(n);
			}
		});
	};
	el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
	walk(el);
	el.querySelectorAll('.pn-palavra').forEach((w) => w.setAttribute('aria-hidden', 'true'));
	return el.querySelectorAll('.pn-letra');
}

/** Divide en líneas visuales con máscara (se rehace al cambiar el ancho). */
function linhas(el) {
	if (!el.dataset.original) el.dataset.original = el.innerHTML;
	el.innerHTML = el.dataset.original;
	const words = [];
	const walk = (node) => {
		[...node.childNodes].forEach((n) => {
			if (n.nodeType === 3) {
				const frag = document.createDocumentFragment();
				n.textContent.split(/(\s+)/).forEach((p) => {
					if (!p) return;
					if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
					const s = document.createElement('span');
					s.textContent = p;
					s.style.display = 'inline-block';
					words.push(s);
					frag.appendChild(s);
				});
				n.replaceWith(frag);
			} else if (n.nodeType === 1) walk(n);
		});
	};
	walk(el);
	const grupos = [];
	let top = null;
	words.forEach((w) => {
		const t = w.offsetTop;
		if (top === null || Math.abs(t - top) > 4) { grupos.push([]); top = t; }
		grupos[grupos.length - 1].push(w);
	});
	el.innerHTML = '';
	return grupos.map((g) => {
		const m = document.createElement('span');
		m.className = 'pn-mascara';
		const i = document.createElement('span');
		i.innerHTML = g.map((w) => w.textContent).join(' ');
		m.appendChild(i);
		el.appendChild(m);
		return i;
	});
}

const tipos = {
	h(el) {
		const ls = letras(el);
		gsap.set(el, { perspective: 800 });
		const ini = { rotateY: -88, yPercent: 60, opacity: 0, transformOrigin: '50% 50% -0.2em' };
		gsap.set(ls, ini);
		return {
			entra: () => gsap.to(ls, { rotateY: 0, yPercent: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: LETRA, overwrite: true }),
			sai: () => gsap.to(ls, { ...ini, duration: D.curta, ease: 's-in', stagger: 0.008, overwrite: true }),
		};
	},
	a(el) {
		const ls = letras(el);
		const ini = { x: '1.4em', rotate: 90, opacity: 0, transformOrigin: '0% 100%' };
		gsap.set(ls, ini);
		return {
			entra: () => gsap.to(ls, { x: 0, rotate: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: LETRA * 1.4, overwrite: true }),
			sai: () => gsap.to(ls, { ...ini, duration: D.curta, ease: 's-in', stagger: 0.01, overwrite: true }),
		};
	},
	p(el) {
		let ls = linhas(el);
		gsap.set(ls, { yPercent: 105 });
		let feito = false;
		const ro = new ResizeObserver(() => {
			if (!el.dataset.w || Math.abs(el.offsetWidth - el.dataset.w) < 2) { el.dataset.w = el.offsetWidth; return; }
			el.dataset.w = el.offsetWidth;
			ls = linhas(el);
			gsap.set(ls, { yPercent: feito ? 0 : 105 });
		});
		ro.observe(el);
		return {
			entra: () => { feito = true; return gsap.to(ls, { yPercent: 0, duration: D.longa, ease: 's-out', stagger: STAGGER, overwrite: true }); },
			sai: () => { feito = false; return gsap.to(ls, { yPercent: 105, duration: D.curta, ease: 's-in', overwrite: true }); },
		};
	},
	ctn(el) {
		gsap.set(el, { y: 50, opacity: 0 });
		return {
			entra: () => gsap.to(el, { y: 0, opacity: 1, duration: D.longa, ease: 's-out', overwrite: true }),
			sai: () => gsap.to(el, { y: 50, opacity: 0, duration: D.curta, ease: 's-in', overwrite: true }),
		};
	},
	linha(el) {
		gsap.set(el, { y: -24, opacity: 0, clipPath: 'inset(0 0 100% 0)' });
		return {
			entra: () => gsap.to(el, { y: 0, opacity: 1, clipPath: 'inset(0 0 -20% 0)', duration: D.longa, ease: 's-out', overwrite: true }),
			sai: () => gsap.to(el, { y: -24, opacity: 0, clipPath: 'inset(0 0 100% 0)', duration: D.curta, ease: 's-in', overwrite: true }),
		};
	},
	slide(el) {
		const img = el.querySelector('img');
		const ini = { clipPath: 'polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)' };
		gsap.set(el, ini);
		if (img) gsap.set(img, { scale: 1.25 });
		return {
			entra: () => {
				const tl = gsap.timeline();
				tl.to(el, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: D.longa, ease: 's-io' });
				if (img) tl.to(img, { scale: 1, duration: D.longa * 1.3, ease: 's-out' }, 0);
				return tl;
			},
			sai: () => gsap.to(el, { ...ini, duration: D.curta, ease: 's-in', overwrite: true }),
		};
	},
};

let liberado = false;
const fila = [];

/** Prepara las entradas; las del primer pantallazo esperan a la zambullida. */
export function iniciaTexto(root = document) {
	const els = [...root.querySelectorAll('[data-texto]')];
	if (reduz()) { els.forEach((el) => el.classList.add('is-pronto')); return; }
	// Agrupa por bloque padre para escalonar 0.09 s entre hermanos que entran juntos.
	els.forEach((el) => {
		const tipo = el.dataset.texto;
		if (!tipos[tipo] || el.dataset.textoIniciado) return;
		el.dataset.textoIniciado = '1';
		const anim = tipos[tipo](el);
		el.classList.add('is-pronto');
		const irmaos = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches('[data-texto]')) : [];
		const ordem = Math.max(0, irmaos.indexOf(el));
		let atual;
		const entra = () => {
			const exec = () => { if (atual) atual.kill(); atual = anim.entra(); };
			if (!liberado) { fila.push({ exec, ordem }); return; }
			gsap.delayedCall(ordem * STAGGER, exec);
		};
		ScrollTrigger.create({
			trigger: el,
			start: el.closest('[data-hero]') ? 'top bottom+=400' : 'top bottom-=6%',
			onEnter: entra,
			onLeaveBack: () => { if (atual) atual.kill(); atual = anim.sai(); },
		});
	});
}

/** La apertura llama esto en el momento de la zambullida. */
export function liberaTexto(atraso = 0) {
	liberado = true;
	fila.splice(0).forEach(({ exec, ordem }) => gsap.delayedCall(atraso + ordem * STAGGER, exec));
}
