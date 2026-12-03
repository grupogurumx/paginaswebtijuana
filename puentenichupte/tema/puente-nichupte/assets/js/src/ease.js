/**
 * Curvas y tiempos de la casa. Tres duraciones (0.45 / 0.85 / 1.3 s),
 * escalonamiento de 0.09 s y retraso de entrada de 0.25 s.
 */
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);

export const D = { curta: 0.45, media: 0.85, longa: 1.3 };
export const STAGGER = 0.09;
export const ATRASO = 0.25;

CustomEase.create('s-io', '0.76,0,0.24,1');
CustomEase.create('s-out', '0.16,1,0.3,1');
CustomEase.create('s-in', '0.7,0,0.84,0');
CustomEase.create('s-ease', '0.45,0.05,0.25,1');
CustomEase.create('s-mergulho', '0.83,0,0.17,1');
CustomEase.create('s-lateral', '0.65,0.05,0.36,1');
CustomEase.create('s-carga', '0.3,0.1,0.2,1');

export const reduz = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const desktop = () => window.matchMedia('(min-width: 861px) and (pointer: fine)').matches;
export const largo = () => window.matchMedia('(min-width: 861px)').matches;
