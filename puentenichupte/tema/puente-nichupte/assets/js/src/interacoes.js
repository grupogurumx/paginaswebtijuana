/**
 * Interacciones: letras que ruedan, botones magnéticos, pines con tarjeta que
 * sigue al cursor, pestañas de día / de noche. En el toque, el toque da la
 * misma respuesta que el hover.
 */
import { gsap } from 'gsap';
import { D } from './ease.js';

const toque = () => matchMedia('(hover: none)').matches;

export function iniciaRola(root = document) {
	root.querySelectorAll('[data-rola]').forEach((el) => {
		if (el.dataset.rolaPronto) return;
		el.dataset.rolaPronto = '1';
		const txt = el.textContent;
		el.setAttribute('aria-label', txt);
		el.innerHTML = [...txt].map((c, i) => `<span class="pn-l" style="--i:${i}" data-l="${c === ' ' ? '&nbsp;' : c.replace(/"/g, '&quot;')}" aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
		const alvo = el.closest('a,button');
		if (alvo) alvo.addEventListener('touchstart', () => { el.classList.add('is-toque'); setTimeout(() => el.classList.remove('is-toque'), 500); }, { passive: true });
	});
}

export function iniciaMagnetico() {
	if (toque()) return;
	document.querySelectorAll('[data-magnetico]').forEach((el) => {
		const span = el.querySelector('span');
		const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 's-out' });
		const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 's-out' });
		el.addEventListener('pointermove', (e) => {
			const r = el.getBoundingClientRect();
			const dx = e.clientX - (r.left + r.width / 2);
			const dy = e.clientY - (r.top + r.height / 2);
			xTo(dx * 0.32); yTo(dy * 0.32);
			if (span) gsap.to(span, { x: dx * 0.12, y: dy * 0.12, duration: 0.6, ease: 's-out' });
		});
		el.addEventListener('pointerleave', () => {
			xTo(0); yTo(0);
			if (span) gsap.to(span, { x: 0, y: 0, duration: D.media, ease: 's-out' });
		});
	});
}

export function iniciaPins() {
	const pins = document.querySelectorAll('[data-pin]');
	pins.forEach((pin) => {
		const card = pin.querySelector('.pn-pin__card');
		// La tarjeta vive en el <body>: la foto se transforma con el scroll y la recortaría.
		document.body.appendChild(card);
		const posiciona = (x, y) => {
			const w = card.offsetWidth;
			const h = card.offsetHeight;
			const cx = Math.min(innerWidth - w - 12, Math.max(12, x + 18));
			const cy = Math.min(innerHeight - h - 12, Math.max(12, y + 18));
			card.style.setProperty('--cx', `${cx}px`);
			card.style.setProperty('--cy', `${cy}px`);
		};
		const abre = (x, y) => { posiciona(x, y); pin.classList.add('is-aberto'); card.classList.add('is-aberto'); };
		const fecha = () => { pin.classList.remove('is-aberto'); card.classList.remove('is-aberto'); };
		// La primera posición se fija antes de mostrar: sin salto.
		pin.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') abre(e.clientX, e.clientY); });
		pin.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') posiciona(e.clientX, e.clientY); });
		pin.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') fecha(); });
		pin.addEventListener('focus', () => { const r = pin.getBoundingClientRect(); abre(r.right, r.top); });
		pin.addEventListener('blur', fecha);
		pin.addEventListener('click', (e) => {
			if (e.pointerType === 'mouse') return;
			const r = pin.getBoundingClientRect();
			pins.forEach((p) => p !== pin && p.classList.remove('is-aberto'));
			document.querySelectorAll('.pn-pin__card.is-aberto').forEach((c) => c !== card && c.classList.remove('is-aberto'));
			if (pin.classList.contains('is-aberto')) fecha(); else abre(r.right - 40, r.bottom);
		});
	});
	addEventListener('scroll', () => document.querySelectorAll('.pn-pin.is-aberto, .pn-pin__card.is-aberto').forEach((p) => p.classList.remove('is-aberto')), { passive: true });
}

export function iniciaAbasHero() {
	const abas = document.querySelector('[data-abas-hero]');
	if (!abas) return;
	const noite = document.querySelector('[data-hero-noite]');
	const linha = abas.querySelector('[data-abas-linha]');
	const botoes = [...abas.querySelectorAll('[data-aba]')];
	const marca = (b) => {
		linha.style.width = `${b.offsetWidth - 36}px`;
		linha.style.transform = `translateX(${b.offsetLeft + 18}px)`;
	};
	const ativa = (b, foco) => {
		botoes.forEach((x) => { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
		marca(b);
		if (foco) b.focus();
		const ehNoite = b.dataset.aba === 'noite';
		const img = noite.querySelector('img');
		if (img.loading === 'lazy') img.loading = 'eager';
		gsap.to(noite, { clipPath: ehNoite ? 'inset(0% 0 0% 0)' : 'inset(0 0 100% 0)', duration: 0.8, ease: 's-io' });
	};
	botoes.forEach((b, i) => {
		b.addEventListener('click', () => ativa(b));
		b.addEventListener('keydown', (e) => {
			if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); ativa(botoes[(i + (e.key === 'ArrowRight' ? 1 : botoes.length - 1)) % botoes.length], true); }
		});
	});
	botoes[1].tabIndex = -1;
	requestAnimationFrame(() => marca(botoes[0]));
	addEventListener('resize', () => marca(botoes.find((b) => b.getAttribute('aria-selected') === 'true')));
	if (document.fonts) document.fonts.ready.then(() => marca(botoes.find((b) => b.getAttribute('aria-selected') === 'true')));
}
