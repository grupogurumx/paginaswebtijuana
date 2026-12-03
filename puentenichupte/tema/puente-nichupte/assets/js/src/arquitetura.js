/**
 * 11 · Ingeniería (solo en computadora): dos ventanas recortadas en el lino,
 * a alturas distintas, suben, se alinean y se funden en una sola; el marco
 * crece hasta desaparecer por los bordes, las hojas se abren hacia los lados
 * y la foto se asienta. "Ingeniería" entra ocupando el ancho, después la
 * frase, el autor y el botón. El palco cubre la pantalla entera antes de que
 * entre el texto: nunca aparece una franja del color del fondo arriba.
 */
import { gsap } from 'gsap';
import { reduz } from './ease.js';

export function iniciaArquitetura() {
	const sec = document.querySelector('[data-arquitetura]');
	if (!sec || reduz()) return;
	const mm = gsap.matchMedia();
	mm.add('(min-width: 861px)', () => {
		const a = sec.querySelector('[data-janela="a"]');
		const b = sec.querySelector('[data-janela="b"]');
		const palco = sec.querySelector('[data-arq-palco]');
		const foto = sec.querySelector('[data-arq-foto]');
		const folhas = sec.querySelectorAll('[data-folha]');
		const titulo = sec.querySelector('[data-arq-titulo]');
		const frases = sec.querySelectorAll('[data-arq-frase]');
		gsap.set([a, b, palco], { xPercent: -50, yPercent: -50, x: 0, y: 0 });
		gsap.set(folhas, { xPercent: -50, yPercent: -50 });
		const w = () => a.offsetWidth;
		const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true } });
		tl.fromTo(a, { x: () => -w() * 0.66, y: () => innerHeight * 0.45 }, { y: () => -w() * 0.18, duration: 0.2, ease: 's-out' }, 0)
			.fromTo(b, { x: () => w() * 0.66, y: () => innerHeight * 0.7 }, { y: () => w() * 0.18, duration: 0.24, ease: 's-out' }, 0)
			.to(a, { x: 0, y: 0, duration: 0.14, ease: 's-io' }, 0.24)
			.to(b, { x: 0, y: 0, duration: 0.14, ease: 's-io' }, 0.24)
			.set(palco, { opacity: 1 }, 0.38)
			.set([a, b], { opacity: 0 }, 0.385)
			.set(folhas, { opacity: 1 }, 0.38)
			.fromTo(folhas, { x: 0, rotate: (i) => [-28, 28, -62, 62][i] }, {
				x: (i) => (i % 2 ? 1 : -1) * innerWidth * (i < 2 ? 0.34 : 0.44),
				rotate: (i) => (i % 2 ? 1 : -1) * (i < 2 ? 70 : 110),
				duration: 0.26, ease: 's-out',
			}, 0.39)
			.to(palco, { width: () => innerWidth + 4, height: () => innerHeight + 4, borderRadius: 0, duration: 0.24, ease: 's-io' }, 0.39)
			.fromTo(foto, { scale: 1.25 }, { scale: 1, duration: 0.3, ease: 's-out' }, 0.39)
			.to(folhas, { opacity: 0, duration: 0.06 }, 0.6)
			.fromTo(titulo, { opacity: 0, scale: 0.86, letterSpacing: '0.18em' }, { opacity: 1, scale: 1, letterSpacing: '-0.02em', duration: 0.16, ease: 's-out' }, 0.64)
			.fromTo(frases, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.05, ease: 's-out' }, 0.76)
			.to({}, { duration: 0.08 });
	});
}
