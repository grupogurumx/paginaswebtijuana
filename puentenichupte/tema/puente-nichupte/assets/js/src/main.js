/**
 * Puente Nichupté · movimiento de revista.
 * Orden: scroll → escenas ancladas → interacciones → entradas de texto →
 * apertura (que suelta las entradas en el momento de la zambullida).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ease.js';
import { iniciaRolagem } from './rolagem.js';
import { iniciaEncaixe } from './encaixe.js';
import { iniciaBarra } from './barra.js';
import { iniciaSelo } from './selo.js';
import { iniciaTemaCor } from './tema.js';
import { iniciaRola, iniciaMagnetico, iniciaPins, iniciaAbasHero } from './interacoes.js';
import { iniciaHero } from './hero.js';
import { iniciaRazoes } from './razoes.js';
import { iniciaSliders } from './slider.js';
import { iniciaTrilho } from './trilho.js';
import { iniciaLocal, iniciaParalaxe } from './local.js';
import { iniciaComodidades } from './comodidades.js';
import { iniciaGaleria } from './galeria.js';
import { iniciaArquitetura } from './arquitetura.js';
import { iniciaSanfona } from './sanfona.js';
import { iniciaFecho } from './fecho.js';
import { iniciaModal, iniciaMenu } from './modal.js';
import { iniciaFormularios } from './formulario.js';
import { iniciaLightbox } from './lightbox.js';
import { iniciaTexto, liberaTexto } from './texto.js';
import { abertura } from './abertura.js';

gsap.registerPlugin(ScrollTrigger);

function inicia() {
	const html = document.documentElement;
	if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

	iniciaRolagem();
	iniciaHero();
	iniciaRazoes();
	iniciaTrilho();
	iniciaLocal();
	iniciaParalaxe();
	iniciaComodidades();
	iniciaArquitetura();
	iniciaFecho();

	iniciaRola();
	iniciaMagnetico();
	iniciaPins();
	iniciaAbasHero();
	iniciaSliders();
	iniciaGaleria();
	iniciaSanfona();
	iniciaModal();
	iniciaMenu();
	iniciaFormularios();
	iniciaLightbox();
	iniciaBarra();
	iniciaSelo();
	iniciaTemaCor();
	iniciaEncaixe();
	iniciaTexto();

	requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('pn-quieto')));

	abertura({
		aoMergulhar: (atraso) => liberaTexto(atraso),
		aoTerminar: () => {
			ScrollTrigger.refresh();
			if (location.hash && location.hash.length > 1 && location.hash !== '#anunciate') {
				const alvo = document.querySelector(location.hash);
				if (alvo) alvo.scrollIntoView();
			}
		},
	});
	if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
	addEventListener('load', () => ScrollTrigger.refresh());
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia);
else inicia();
