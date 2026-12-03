/**
 * 13 · Cierre: la foto de la invitación se recoge en un marco mientras el pie
 * de página verde sube, crece y se enciende.
 */
import { gsap } from 'gsap';
import { reduz } from './ease.js';

export function iniciaFecho() {
	const sec = document.querySelector('[data-fecho]');
	const rodape = document.querySelector('[data-rodape]');
	if (!sec || !rodape || reduz()) return;
	const foto = sec.querySelector('[data-fecho-foto]');
	const txt = sec.querySelector('[data-fecho-txt]');
	const dentro = rodape.querySelector('[data-rodape-dentro]');
	const mm = gsap.matchMedia();
	mm.add('(min-width: 861px) and (min-height: 600px)', () => {
		const alto = () => Math.min(rodape.offsetHeight, innerHeight * 0.86);
		const tl = gsap.timeline({
			scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${alto()}`, pin: true, pinSpacing: false, scrub: 0.6, invalidateOnRefresh: true },
		});
		tl.fromTo(foto, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }, {
			clipPath: () => `inset(${innerHeight * 0.05}px ${innerWidth * 0.06}px ${alto() + innerHeight * 0.03}px ${innerWidth * 0.06}px round 28px)`,
			ease: 's-ease', duration: 1,
		}, 0)
			.to(txt, { scale: 0.82, opacity: 0, y: -innerHeight * 0.18, ease: 's-in', duration: 0.6 }, 0)
			.fromTo(dentro, { scale: 0.92, opacity: 0.25 }, { scale: 1, opacity: 1, ease: 's-out', duration: 1 }, 0);
	});
}
