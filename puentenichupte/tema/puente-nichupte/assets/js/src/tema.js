/** Las piezas fijas cambian de color según la sección que pasa detrás. */
import { aoRolar } from './rolagem.js';

export function iniciaTemaCor() {
	const topo = document.querySelector('[data-topo]');
	const barra = document.querySelector('[data-barra]');
	const secoes = [...document.querySelectorAll('[data-fundo]')];
	if (!secoes.length) return;
	const em = (y) => {
		let fundo = 'claro';
		for (const s of secoes) {
			const r = s.getBoundingClientRect();
			if (r.top <= y && r.bottom > y) fundo = s.dataset.fundo;
		}
		return fundo;
	};
	const pinta = () => {
		const cel = innerWidth <= 860;
		if (topo) topo.dataset.sobre = em(cel ? innerHeight - 40 : 48);
		if (barra) barra.dataset.sobre = em(innerHeight / 2);
	};
	aoRolar(pinta);
	addEventListener('resize', pinta);
	pinta();
}
