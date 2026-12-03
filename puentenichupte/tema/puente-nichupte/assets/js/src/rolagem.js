/**
 * Scroll suave en computadora (Lenis, 1.25 s por gesto) con tope de velocidad
 * para que un gesto fuerte no atraviese las escenas ancladas. En el toque, el
 * scroll es el nativo del dispositivo. Mientras la página se desplaza, los
 * hovers descansan (html.is-rolando).
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { desktop, reduz } from './ease.js';

export let lenis = null;
const ouvintes = new Set();
export const aoRolar = (fn) => ouvintes.add(fn);

export function iniciaRolagem() {
	const html = document.documentElement;
	let parado;
	const avisa = (y, v) => {
		ouvintes.forEach((fn) => fn(y, v));
		if (Math.abs(v) > 0.5) {
			html.classList.add('is-rolando');
			clearTimeout(parado);
			parado = setTimeout(() => html.classList.remove('is-rolando'), 140);
		}
	};
	if (desktop() && !reduz()) {
		lenis = new Lenis({
			duration: 1.25,
			easing: (t) => 1 - Math.pow(1 - t, 4),
			smoothWheel: true,
			virtualScroll: (d) => { d.deltaY = Math.max(-110, Math.min(110, d.deltaY)); return true; },
		});
		lenis.on('scroll', (l) => { ScrollTrigger.update(); avisa(l.scroll, l.velocity); });
		gsap.ticker.add((t) => lenis.raf(t * 1000));
		gsap.ticker.lagSmoothing(0);
	} else {
		let ultimo = scrollY;
		addEventListener('scroll', () => { const y = scrollY; avisa(y, y - ultimo); ultimo = y; }, { passive: true });
	}
}

export function irPara(alvo, opts = {}) {
	if (lenis) lenis.scrollTo(alvo, { duration: 1.6, ...opts });
	else {
		const y = typeof alvo === 'number' ? alvo : alvo.getBoundingClientRect().top + scrollY;
		scrollTo({ top: y, behavior: reduz() ? 'auto' : 'smooth' });
	}
}
export const para = () => lenis && lenis.stop();
export const segue = () => lenis && lenis.start();
