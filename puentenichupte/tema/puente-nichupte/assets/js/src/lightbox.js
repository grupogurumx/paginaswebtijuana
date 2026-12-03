/** Visor de imágenes de la galería (data-pn-zoom). */
export function iniciaLightbox() {
	const lb = document.querySelector('[data-pn-lightbox]');
	if (!lb) return;
	const img = lb.querySelector('img');
	const leg = lb.querySelector('[data-legenda]');
	let volta;
	const fecha = () => { lb.hidden = true; img.src = ''; if (volta) volta.focus(); };
	document.querySelectorAll('[data-pn-zoom]').forEach((a) => a.addEventListener('click', (e) => {
		e.preventDefault();
		volta = a;
		img.src = a.href;
		img.alt = a.dataset.caption || '';
		leg.textContent = a.dataset.caption || '';
		lb.hidden = false;
		lb.querySelector('button').focus();
	}));
	lb.addEventListener('click', (e) => { if (e.target !== img) fecha(); });
	document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) fecha(); });
}
