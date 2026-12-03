/**
 * 60 ms después de detenerse, la página encaja en la sección [data-encaixe]
 * que ocupa más de la mitad de la pantalla (solo con Lenis, en computadora).
 */
import { lenis } from './rolagem.js';

export function iniciaEncaixe() {
	if (!lenis) return;
	const secoes = [...document.querySelectorAll('[data-encaixe]')];
	let t;
	let encaixando = false;
	lenis.on('scroll', ({ velocity }) => {
		clearTimeout(t);
		if (encaixando || Math.abs(velocity) > 0.1) return;
		t = setTimeout(() => {
			const h = innerHeight;
			for (const s of secoes) {
				const r = s.getBoundingClientRect();
				const visivel = Math.min(r.bottom, h) - Math.max(r.top, 0);
				if (r.height <= h * 1.15 && visivel > h * 0.5 && Math.abs(r.top) > 2 && Math.abs(r.top) < h * 0.5) {
					encaixando = true;
					lenis.scrollTo(s, { duration: 0.9, onComplete: () => { encaixando = false; } });
					setTimeout(() => { encaixando = false; }, 1200);
					break;
				}
			}
		}, 60);
	});
}
