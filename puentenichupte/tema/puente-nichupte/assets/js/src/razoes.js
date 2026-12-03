/**
 * 04 · Tres razones: el título corre por el borde del semicírculo y las
 * palabras se separan por la curva mientras atraviesa la pantalla.
 */
import { gsap } from 'gsap';
import { reduz } from './ease.js';

export function iniciaRazoes() {
	const sec = document.querySelector('[data-razoes]');
	if (!sec) return;
	const tp = sec.querySelector('[data-razoes-texto]');
	if (reduz()) { tp.setAttribute('startOffset', '50%'); return; }
	const st = { o: 135, ls: 0.02, ws: 0 };
	const pinta = () => {
		tp.setAttribute('startOffset', `${st.o}%`);
		tp.parentNode.style.letterSpacing = `${st.ls}em`;
		tp.parentNode.style.wordSpacing = `${st.ws}em`;
	};
	gsap.timeline({
		scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top -40%', scrub: 0.8 },
		onUpdate: pinta,
	})
		.to(st, { o: 50, ease: 's-out', duration: 0.65 }, 0)
		.to(st, { ws: 0.6, ls: 0.06, ease: 's-ease', duration: 0.35 }, 0.65)
		.to(st, { o: 30, ease: 's-in', duration: 0.35 }, 0.65);
	pinta();
}
