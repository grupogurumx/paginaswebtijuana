/** 07 · La aérea se asienta de 1.12 a 1 mientras entra la sección (las nubes corren por CSS). */
import { gsap } from 'gsap';
import { reduz } from './ease.js';

export function iniciaLocal() {
	const sec = document.querySelector('[data-local]');
	if (!sec) return;
	const foto = sec.querySelector('[data-local-foto]');
	if (reduz()) { gsap.set(foto, { scale: 1 }); return; }
	gsap.fromTo(foto, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: 0.6 } });
}

/** Paralaje suave para fotos marcadas con data-paralaxe. */
export function iniciaParalaxe() {
	if (reduz()) return;
	document.querySelectorAll('[data-paralaxe]').forEach((el) => {
		gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
	});
}
