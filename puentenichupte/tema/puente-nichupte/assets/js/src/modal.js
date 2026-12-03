/**
 * 14 · Tarjeta "Anúnciate": cae girando en perspectiva. Esc cierra y el Tab
 * queda encerrado adentro. Menú del celular: panel oscuro con los elementos
 * entrando con el motion de la casa.
 */
import { gsap } from 'gsap';
import { D, reduz } from './ease.js';
import { para, segue } from './rolagem.js';

const FOCAVEIS = 'a[href],button:not([disabled]),input:not([type="hidden"]):not([tabindex="-1"]),select,textarea,[tabindex]:not([tabindex="-1"])';

function prende(cont, e) {
	if (e.key !== 'Tab') return;
	const els = [...cont.querySelectorAll(FOCAVEIS)].filter((x) => x.offsetParent !== null && !x.closest('[hidden]'));
	if (!els.length) return;
	const pri = els[0];
	const ult = els[els.length - 1];
	if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
	else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
}

export function iniciaModal() {
	const modal = document.querySelector('[data-modal]');
	if (!modal) return;
	const cartao = modal.querySelector('[data-modal-cartao]');
	const fundo = modal.querySelector('.pn-modal__fundo');
	let volta = null;
	let aberto = false;
	const tecla = (e) => { if (e.key === 'Escape') fecha(); else prende(cartao, e); };
	const abre = (origem) => {
		if (aberto) return;
		aberto = true;
		volta = origem || document.activeElement;
		fechaMenu();
		modal.hidden = false;
		para();
		document.documentElement.style.overflow = 'hidden';
		gsap.fromTo(fundo, { opacity: 0 }, { opacity: 1, duration: D.media, ease: 's-ease' });
		gsap.fromTo(cartao, { rotateX: -78, y: -innerHeight * 0.45, opacity: 0 }, { rotateX: 0, y: 0, opacity: 1, duration: reduz() ? 0 : D.longa, ease: 's-out' });
		document.addEventListener('keydown', tecla);
		setTimeout(() => cartao.querySelector('input:not([type="hidden"]):not([tabindex="-1"])')?.focus(), reduz() ? 0 : 500);
	};
	const fecha = () => {
		if (!aberto) return;
		aberto = false;
		document.removeEventListener('keydown', tecla);
		gsap.to(fundo, { opacity: 0, duration: D.curta, ease: 's-in' });
		gsap.to(cartao, {
			rotateX: 40, y: innerHeight * 0.3, opacity: 0, duration: reduz() ? 0 : D.curta, ease: 's-in',
			onComplete: () => { modal.hidden = true; document.documentElement.style.overflow = ''; segue(); if (volta) volta.focus(); },
		});
	};
	document.querySelectorAll('[data-abrir-modal]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); abre(b); }));
	modal.querySelectorAll('[data-fechar-modal]').forEach((b) => b.addEventListener('click', fecha));
	if (location.hash === '#anunciate') abre();
}

let fechaMenu = () => {};
export function iniciaMenu() {
	const botao = document.querySelector('[data-menu-botao]');
	const menu = document.querySelector('[data-menu-cel]');
	if (!botao || !menu) return;
	const fundo = menu.querySelector('.pn-menu-cel__fundo');
	const itens = menu.querySelectorAll('li, .pn-menu-cel__acoes');
	const txt = botao.querySelector('.pn-topo__menu-txt');
	const tecla = (e) => {
		if (e.key === 'Escape') { fecha(); botao.focus(); return; }
		if (e.key !== 'Tab') return;
		const els = [botao, ...menu.querySelectorAll('a,button')];
		const i = els.indexOf(document.activeElement);
		e.preventDefault();
		els[(i + (e.shiftKey ? els.length - 1 : 1)) % els.length].focus();
	};
	const abre = () => {
		menu.hidden = false;
		botao.setAttribute('aria-expanded', 'true');
		txt.textContent = 'Cerrar';
		para();
		document.documentElement.style.overflow = 'hidden';
		gsap.fromTo(fundo, { clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)', duration: D.longa, ease: 's-io' });
		gsap.fromTo(itens, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: 0.09, delay: 0.25 });
		document.addEventListener('keydown', tecla);
		setTimeout(() => menu.querySelector('a')?.focus(), 400);
	};
	const fecha = () => {
		if (menu.hidden) return;
		botao.setAttribute('aria-expanded', 'false');
		txt.textContent = 'Menú';
		document.removeEventListener('keydown', tecla);
		gsap.to(itens, { yPercent: -60, opacity: 0, duration: D.curta, ease: 's-in', stagger: 0.03 });
		gsap.to(fundo, {
			clipPath: 'circle(0% at 50% 100%)', duration: D.media, ease: 's-io', delay: 0.15,
			onComplete: () => { menu.hidden = true; document.documentElement.style.overflow = ''; segue(); },
		});
	};
	fechaMenu = fecha;
	botao.addEventListener('click', () => (menu.hidden ? abre() : fecha()));
	menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', fecha));
}
