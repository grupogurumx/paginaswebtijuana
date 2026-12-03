/** Barra de scroll propia: contador 00 → 100 y tirador que se arrastra. */
import { aoRolar, lenis } from './rolagem.js';

export function iniciaBarra() {
	const barra = document.querySelector('[data-barra]');
	if (!barra) return;
	const num = barra.querySelector('[data-barra-num]');
	const trilho = barra.querySelector('.pn-barra__trilho');
	const pux = barra.querySelector('[data-barra-puxador]');
	const max = () => document.documentElement.scrollHeight - innerHeight;
	const pinta = (y) => {
		const p = Math.max(0, Math.min(1, y / Math.max(1, max())));
		num.textContent = String(Math.round(p * 100)).padStart(2, '0');
		pux.style.transform = `translateY(${p * (trilho.offsetHeight - pux.offsetHeight)}px)`;
	};
	aoRolar((y) => pinta(y));
	pinta(scrollY);
	let arrastando = false;
	const mover = (e) => {
		const r = trilho.getBoundingClientRect();
		const p = Math.max(0, Math.min(1, (e.clientY - r.top - pux.offsetHeight / 2) / (r.height - pux.offsetHeight)));
		if (lenis) lenis.scrollTo(p * max(), { immediate: true });
		else scrollTo(0, p * max());
	};
	trilho.addEventListener('pointerdown', (e) => { arrastando = true; trilho.setPointerCapture(e.pointerId); trilho.style.cursor = 'grabbing'; mover(e); });
	trilho.addEventListener('pointermove', (e) => arrastando && mover(e));
	trilho.addEventListener('pointerup', () => { arrastando = false; trilho.style.cursor = ''; });
}
