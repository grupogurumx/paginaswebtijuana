/**
 * Sliders: cambian solos (data-auto, con la barra llenándose), flechas y la
 * foto entrando por la diagonal; el texto sale y entra con el motion de la casa.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { D, reduz } from './ease.js';

export function iniciaSliders() {
	document.querySelectorAll('[data-slider]').forEach((sl) => {
		const fotos = [...sl.querySelectorAll('[data-slide-foto]')];
		const textos = [...sl.querySelectorAll('[data-slide-texto]')];
		const barra = sl.querySelector('[data-slide-barra]');
		const num = sl.querySelector('[data-slide-num]');
		const auto = Number(sl.dataset.auto || 0) / 1000;
		const n = textos.length;
		let i = 0;
		let ocupado = false;
		let prog;
		const empilhadas = fotos.length === n && fotos[0].parentElement === fotos[1]?.parentElement;

		const vai = (novo, dir = 1) => {
			if (ocupado || novo === i) return;
			ocupado = true;
			const velho = i;
			i = (novo + n) % n;
			const tOut = textos[velho];
			const tIn = textos[i];
			const tl = gsap.timeline({ onComplete: () => { ocupado = false; } });
			tl.to(tOut.children, { y: -30, opacity: 0, duration: D.curta, ease: 's-in', stagger: 0.04 })
				.add(() => { tOut.hidden = true; tOut.classList.remove('is-ativo'); tIn.hidden = false; tIn.classList.add('is-ativo'); })
				.fromTo(tIn.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: 0.09 });
			const fIn = empilhadas ? fotos[i] : tIn.querySelector('[data-slide-foto]');
			if (fIn) {
				const de = dir > 0 ? 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
				if (empilhadas) {
					fotos.forEach((f) => { f.style.zIndex = f === fIn ? 2 : f === fotos[velho] ? 1 : 0; });
					gsap.fromTo(fIn, { clipPath: dir > 0 ? 'polygon(100% 0%, 100% 0%, 100% 100%, 60% 100%)' : 'polygon(0% 0%, 0% 0%, 40% 100%, 0% 100%)' },
						{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: D.longa, ease: 's-io', onComplete: () => { fotos.forEach((f) => f.classList.toggle('is-ativo', f === fIn)); } });
				} else {
					gsap.fromTo(fIn, { clipPath: de }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: D.longa, ease: 's-io', delay: D.curta });
				}
				const img = fIn.querySelector('img');
				if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: D.longa * 1.3, ease: 's-out' });
			}
			if (num) num.textContent = String(i + 1).padStart(2, '0');
			reinicia();
		};
		const reinicia = () => {
			if (!auto || !barra || reduz()) return;
			if (prog) prog.kill();
			prog = gsap.fromTo(barra, { scaleX: 0 }, { scaleX: 1, duration: auto, ease: 'none', onComplete: () => vai(i + 1, 1), paused: !visivel });
		};
		let visivel = false;
		if (auto) {
			ScrollTrigger.create({
				trigger: sl, start: 'top bottom', end: 'bottom top',
				onToggle: (s) => { visivel = s.isActive; if (prog) (visivel ? prog.play() : prog.pause()); },
			});
		}
		sl.querySelector('[data-slide-next]')?.addEventListener('click', () => vai(i + 1, 1));
		sl.querySelector('[data-slide-prev]')?.addEventListener('click', () => vai(i - 1, -1));
		sl.addEventListener('keydown', (e) => {
			if (e.key === 'ArrowRight') vai(i + 1, 1);
			if (e.key === 'ArrowLeft') vai(i - 1, -1);
		});
		reinicia();
	});
}
