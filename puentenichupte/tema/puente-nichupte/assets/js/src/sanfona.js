/** 12 · Acordeón: un elemento abierto a la vez; el + gira hasta volverse ×. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, reduz } from './ease.js';

export function iniciaSanfona() {
	document.querySelectorAll('[data-acordeao]').forEach((ac) => {
		const itens = [...ac.querySelectorAll('.pn-acordeao__item')];
		const fecha = (it) => {
			const b = it.querySelector('[data-acordeao-botao]');
			const c = it.querySelector('.pn-acordeao__corpo');
			it.classList.remove('is-aberto');
			b.setAttribute('aria-expanded', 'false');
			gsap.to(c, { height: 0, duration: reduz() ? 0 : D.media, ease: 's-io', onComplete: () => { c.hidden = true; c.style.height = ''; ScrollTrigger.refresh(); } });
		};
		const abre = (it) => {
			const b = it.querySelector('[data-acordeao-botao]');
			const c = it.querySelector('.pn-acordeao__corpo');
			it.classList.add('is-aberto');
			b.setAttribute('aria-expanded', 'true');
			c.hidden = false;
			gsap.fromTo(c, { height: 0 }, { height: 'auto', duration: reduz() ? 0 : D.media, ease: 's-io', onComplete: () => ScrollTrigger.refresh() });
			gsap.fromTo(c.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: D.longa, ease: 's-out', delay: 0.1 });
		};
		itens.forEach((it) => {
			it.querySelector('[data-acordeao-botao]').addEventListener('click', () => {
				const aberto = it.classList.contains('is-aberto');
				itens.forEach((o) => o !== it && o.classList.contains('is-aberto') && fecha(o));
				if (aberto) fecha(it); else abre(it);
			});
		});
	});
}
