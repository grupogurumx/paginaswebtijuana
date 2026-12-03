/**
 * 03 · Hero: la foto 10:9 anclada mientras el texto sube más rápido; después
 * la foto crece hasta 1.9x por el borde de la laguna y el semicírculo de la
 * sección siguiente sube por encima.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduz } from './ease.js';

export function iniciaHero() {
	const hero = document.querySelector('[data-hero]');
	if (!hero || reduz()) return;
	const foto = hero.querySelector('[data-hero-foto]');
	const texto = hero.querySelector('[data-hero-texto]');
	const resto = hero.querySelector('[data-hero-ui]');
	const tl = gsap.timeline({
		scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
		defaults: { ease: 'none' },
	});
	tl.to(texto, { yPercent: -120, duration: 1 }, 0)
		.to(resto, { opacity: 0, y: -40, duration: 0.35 }, 0)
		.to(foto, { scale: 1.9, borderRadius: '0px', duration: 1, ease: 's-ease' }, 0.05);
}
