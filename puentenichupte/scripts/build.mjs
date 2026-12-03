/**
 * Arma el tema: copia las fuentes locales, empaqueta GSAP + Lenis + módulos en
 * assets/js/app.js y genera entregables/puente-nichupte.zip listo para subir
 * en WordPress (Apariencia → Temas → Subir tema).
 */
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, existsSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const tema = join(raiz, 'tema/puente-nichupte');
const nm = join(raiz, 'node_modules');

// 1. Fuentes (Fontsource, latín: incluye acentos y ñ).
const fontes = join(tema, 'assets/fonts');
mkdirSync(fontes, { recursive: true });
copyFileSync(join(nm, '@fontsource-variable/imbue/files/imbue-latin-standard-normal.woff2'), join(fontes, 'imbue-latin.woff2'));
copyFileSync(join(nm, '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2'), join(fontes, 'archivo-latin.woff2'));
copyFileSync(join(nm, '@fontsource/imperial-script/files/imperial-script-latin-400-normal.woff2'), join(fontes, 'imperial-script-latin.woff2'));

// 2. JS en un solo archivo (sin dependencias externas en el sitio).
await build({
	entryPoints: [join(tema, 'assets/js/src/main.js')],
	bundle: true,
	minify: true,
	format: 'iife',
	target: ['es2019'],
	outfile: join(tema, 'assets/js/app.js'),
	legalComments: 'none',
	logLevel: 'info',
});

// 3. Zip del tema (sin el código fuente de los módulos).
const saida = join(raiz, 'entregables');
mkdirSync(saida, { recursive: true });
const tmp = join(raiz, '.tmp-zip');
rmSync(tmp, { recursive: true, force: true });
cpSync(tema, join(tmp, 'puente-nichupte'), { recursive: true, filter: (s) => !s.includes('/assets/js/src') });
const zip = join(saida, 'puente-nichupte.zip');
if (existsSync(zip)) rmSync(zip);
execFileSync('zip', ['-rq', '-X', zip, 'puente-nichupte'], { cwd: tmp });
rmSync(tmp, { recursive: true, force: true });
console.log('Tema listo:', zip);
