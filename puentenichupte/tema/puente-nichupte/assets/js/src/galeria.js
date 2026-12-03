/** 10 · Galería de noticias: flechas que pasan de tarjeta en tarjeta. */
export function iniciaGaleria() {
	document.querySelectorAll('[data-galeria]').forEach((g) => {
		const tr = g.querySelector('[data-galeria-trilho]');
		const passo = () => (tr.firstElementChild ? tr.firstElementChild.offsetWidth + 24 : 300);
		g.querySelector('[data-galeria-next]')?.addEventListener('click', () => tr.scrollBy({ left: passo(), behavior: 'smooth' }));
		g.querySelector('[data-galeria-prev]')?.addEventListener('click', () => tr.scrollBy({ left: -passo(), behavior: 'smooth' }));
		tr.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
		tr.setAttribute('data-lenis-prevent-horizontal', '');
	});
}
