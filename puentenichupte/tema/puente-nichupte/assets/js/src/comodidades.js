/**
 * 09 · Antes de cruzar: cinco pestañas cambian la foto por la diagonal y los
 * textos; al desplazarse, la foto crece hasta 1.9x y el contenido se apaga
 * mientras la sección siguiente sube por encima, en arco.
 */
import { gsap } from 'gsap';
import { D, reduz } from './ease.js';

export function iniciaComodidades() {
	const sec = document.querySelector('[data-comodidades]');
	if (!sec) return;
	const abas = [...sec.querySelectorAll('[data-com-aba]')];
	const paineis = [...sec.querySelectorAll('[data-com-painel]')];
	const fotos = [...sec.querySelectorAll('[data-com-foto]')];
	let atual = 0;
	const ativa = (i, foco) => {
		if (i === atual) return;
		const velho = atual;
		atual = i;
		abas.forEach((a, k) => { a.setAttribute('aria-selected', String(k === i)); a.tabIndex = k === i ? 0 : -1; });
		if (foco) abas[i].focus();
		const pOut = paineis[velho];
		const pIn = paineis[i];
		gsap.killTweensOf([pOut.children, pIn.children]);
		pOut.hidden = true;
		pIn.hidden = false;
		gsap.fromTo(pIn.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: 0.09 });
		fotos.forEach((f, k) => { f.style.zIndex = k === i ? 2 : k === velho ? 1 : 0; });
		gsap.fromTo(fotos[i], { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 70% 100%)' }, {
			clipPath: 'polygon(-30% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: reduz() ? 0 : D.longa, ease: 's-io',
			onComplete: () => fotos.forEach((f, k) => f.classList.toggle('is-ativo', k === i)),
		});
		const img = fotos[i].querySelector('img');
		if (img && !reduz()) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: D.longa * 1.3, ease: 's-out' });
	};
	abas.forEach((a, i) => {
		a.addEventListener('click', () => ativa(i));
		a.addEventListener('keydown', (e) => {
			const n = abas.length;
			if (['ArrowDown', 'ArrowRight'].includes(e.key)) { e.preventDefault(); ativa((atual + 1) % n, true); }
			if (['ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); ativa((atual - 1 + n) % n, true); }
		});
	});
	if (reduz()) return;
	const mm = gsap.matchMedia();
	mm.add('(min-width: 861px)', () => {
		gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
			.to({}, { duration: 0.45 })
			.to(sec.querySelector('[data-com-fotos]'), { scale: 1.9, borderRadius: 0, ease: 's-ease', duration: 0.55 }, 0.45)
			.to(sec.querySelector('[data-com-conteudo]'), { opacity: 0, x: 60, ease: 's-in', duration: 0.3 }, 0.45);
	});
}
