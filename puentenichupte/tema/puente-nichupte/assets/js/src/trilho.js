/**
 * 06 · Riel lateral (solo en computadora): anclada al scroll, la franja se
 * mueve a la izquierda con tres paneles. El concepto crece de 0.8 y se
 * enciende; las líneas de "Entre laguna y manglar" se deslizan en sentidos
 * opuestos; el trazo del mapa se dibuja de izquierda a derecha.
 * En el celular, apilado y el mapa se arrastra de lado.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { largo, reduz } from './ease.js';

export function iniciaTrilho() {
	const sec = document.querySelector('[data-trilho]');
	if (!sec) return;
	const faixa = sec.querySelector('[data-trilho-faixa]');
	const rota = sec.querySelector('[data-mapa-rota]');
	const pontos = sec.querySelectorAll('[data-mapa-ponto]');
	const len = rota.getTotalLength();
	gsap.set(rota, { strokeDasharray: len, strokeDashoffset: len });
	gsap.set(pontos, { opacity: 0, y: 10 });

	const desenha = (cfg) => gsap.timeline({ scrollTrigger: cfg })
		.to(rota, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
		.to(pontos, { opacity: 1, y: 0, stagger: 0.22, duration: 0.2, ease: 's-out' }, 0);

	if (reduz()) { gsap.set(rota, { strokeDashoffset: 0 }); gsap.set(pontos, { opacity: 1, y: 0 }); return; }

	const mm = gsap.matchMedia();
	mm.add('(min-width: 861px)', () => {
		const dist = () => faixa.scrollWidth - innerWidth;
		const mov = gsap.to(faixa, {
			x: () => -dist(),
			ease: 'none',
			scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
		});
		gsap.fromTo(sec.querySelector('[data-trilho-conceito]'), { scale: 0.8, filter: 'brightness(.55)' }, {
			scale: 1, filter: 'brightness(1)', ease: 'none',
			scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top top', scrub: 0.6 },
		});
		sec.querySelectorAll('[data-trilho-linha]').forEach((l) => {
			const d = Number(l.dataset.trilhoLinha);
			gsap.fromTo(l, { xPercent: 30 * d }, {
				xPercent: -30 * d, ease: 'none',
				scrollTrigger: { trigger: l.parentElement, containerAnimation: mov, start: 'left right', end: 'right left', scrub: true },
			});
		});
		desenha({ trigger: sec.querySelector('.pn-trilho__painel--mapa'), containerAnimation: mov, start: 'left 70%', end: 'center 55%', scrub: 0.6 });
	});
	mm.add('(max-width: 860px)', () => {
		desenha({ trigger: sec.querySelector('.pn-mapa'), start: 'top 75%', end: 'bottom 70%', scrub: 0.6 });
		sec.querySelectorAll('[data-trilho-linha]').forEach((l) => {
			const d = Number(l.dataset.trilhoLinha);
			gsap.fromTo(l, { xPercent: 12 * d }, { xPercent: -12 * d, ease: 'none', scrollTrigger: { trigger: l, start: 'top bottom', end: 'bottom top', scrub: true } });
		});
		// El mapa se arrastra de lado también con el mouse.
		const arr = sec.querySelector('[data-mapa-arrasta]');
		let x0; let s0;
		arr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = arr.scrollLeft; });
		arr.addEventListener('pointermove', (e) => { if (x0 != null) arr.scrollLeft = s0 - (e.clientX - x0); });
		addEventListener('pointerup', () => { x0 = null; });
	});
	if (largo()) ScrollTrigger.refresh();
}
