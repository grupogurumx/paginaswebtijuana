/**
 * Precarga de verdad: retiene la página hasta que llegan las fotos y las
 * fuentes, e informa el progreso real (0 → 1) para llenar la línea.
 */
export function precarga(onProgresso) {
	const urls = new Set();
	document.querySelectorAll('main img, .pn-abertura img').forEach((img) => {
		const u = img.currentSrc || img.src;
		if (u) urls.add(u);
	});
	const tarefas = [...urls].map((u) => () => new Promise((ok) => {
		const i = new Image();
		i.decoding = 'async';
		i.onload = i.onerror = () => ok();
		i.src = u;
	}));
	tarefas.push(() => (document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve()));
	let feitas = 0;
	const total = tarefas.length;
	onProgresso(0);
	return Promise.all(tarefas.map((t) => t().then(() => { feitas += 1; onProgresso(feitas / total); })));
}
