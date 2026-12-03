/** Sello redondo girando (30°/s); acelera con el scroll; en la portada, lleva arriba. */
import { gsap } from 'gsap';
import { aoRolar, irPara } from './rolagem.js';
import { reduz } from './ease.js';

export function iniciaSelo() {
	const selo = document.querySelector('[data-selo]');
	if (!selo) return;
	const giro = selo.querySelector('[data-selo-giro]');
	let ang = 0;
	let extra = 0;
	if (!reduz()) {
		aoRolar((y, v) => { extra = Math.min(600, extra + Math.abs(v) * 4); });
		gsap.ticker.add((t, dt) => {
			ang = (ang + (30 + extra) * (dt / 1000)) % 360;
			extra *= 0.92;
			giro.style.transform = `rotate(${ang}deg)`;
		});
	}
	if (document.body.classList.contains('pn-portada')) {
		selo.addEventListener('click', (e) => { e.preventDefault(); irPara(0); });
	}
	document.querySelectorAll('[data-volver]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); irPara(0); }));
}
