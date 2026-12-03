# PuenteNichupte.com — Tema "Laguna" 2.0 (WordPress)

Rediseño completo del sitio con **movimiento de revista**: la página nace de dentro de un círculo (el sol), los títulos entran letra por letra y las escenas se anclan al scroll. Mismo contenido, SEO y formulario que la versión anterior.

## Archivos
- `puente-nichupte.zip` → el tema (súbelo tal cual).
- `puente-nichupte-contenido.xml` → 9 páginas + 19 entradas con SEO (Yoast / Rank Math / tema).
- `SEO-GUIA.md` → estrategia de posicionamiento.

## Instalación (10 minutos)
1. **Apariencia → Temas → Añadir nuevo → Subir tema** → `puente-nichupte.zip` → Activar.
   *(Si ya tenías la versión 1.0, WordPress te ofrece “Reemplazar la versión actual”: acepta.)*
2. **Herramientas → Importar → WordPress** → sube `puente-nichupte-contenido.xml` (si ya lo importaste antes, no repitas).
3. **Apariencia → Configurar Puente Nichupté → Configurar sitio** (portada, menús con etiquetas cortas, imágenes destacadas, logo, enlaces permanentes).
   *Si ya tenías menús de la versión 1.0, bórralos antes en Apariencia → Menús para que se creen con los nombres cortos.*
4. **Apariencia → Personalizar → Puente Nichupté**:
   - *Portada: apertura y hero* — foto de día y de noche, textos del hero, título del semicírculo, cierre; apertura activada / desactivada; quitar las pestañas día/noche.
   - *Contacto y formulario*, *Redes sociales*, *SEO y analítica* (GA4, Search Console, Bing).
5. Instala **WP Mail SMTP** para que los correos del formulario lleguen (los prospectos se guardan en **Escritorio → Prospectos** aunque el correo falle).

## Lo que hace la portada
| # | Sección | Movimiento |
|---|---|---|
| 01 | Apertura | Nombre entre “Centro” y “Zona Hotelera”; la línea se llena con la descarga real (mín. 2.4 s); el sol sube y se zambulle. Al recargar en la misma sesión: solo el círculo. |
| 02 | Parte fija | Sello girando (acelera con el scroll), menú con letras que ruedan, “Anúnciate”, “Contacto”, barra 00→100 arrastrable. En el celular: sello y “Menú” abajo. |
| 03 | Hero | Foto 10:9 en arco; el título sube más rápido; la foto crece 1.9×; pestañas de día / de noche; 3 pines con tarjeta; botón redondo magnético. |
| 04 | Tres razones | Semicírculo de arena con el título corriendo por el borde; slider automático (6.5 s). |
| 05 | Cita | Top down, sin abrir caminos en el manglar. |
| 06 | Riel lateral | Concepto → “Entre laguna y manglar” → mapa del trayecto que se dibuja. En celular, apilado y mapa arrastrable. |
| 07 | Laguna | Aérea que se asienta con nubes corriendo. |
| 08 | Formas de cruzar | Auto, bicicleta, transporte público. |
| 09 | Antes de cruzar | 5 pestañas ancladas; la foto crece y la sección siguiente sube en arco. |
| 10 | Noticias | Últimas 8 entradas en carrusel. |
| 11 | Ingeniería | Dos ventanas que se funden y crecen hasta llenar la pantalla. |
| 12 | Preguntas | Acordeón (con datos estructurados FAQPage). |
| 13 | Contacto + cierre | Formulario; la invitación se recoge en un marco mientras sube el pie. |
| 14 | “Anúnciate” | Tarjeta que cae girando; selector propio; “Enviando…” → “Recibido” sin recargar. |

URLs de prueba: `?pronto` (sin apertura), `?longa` / `?curta` (fuerzan la apertura), `?tema=laguna`, `?tema=manglar`, `?tema=noche` (paletas).
Con *reducir movimiento* activado en el sistema: sin apertura, sin scroll suave y entradas secas.

## Editar el código
El código fuente está en el repositorio (`puentenichupte/`):
- `tema/puente-nichupte/` → plantillas PHP, `assets/css/site.css` (colores por rol al inicio: `--escuro`, `--secao`, `--claro`, `--tinta`, `--acento`).
- `tema/puente-nichupte/assets/js/src/` → los módulos de movimiento (GSAP + ScrollTrigger + Lenis).
- `npm install` y luego `npm run build` → regenera `assets/js/app.js`, copia las fuentes y crea `entregables/puente-nichupte.zip`.

Fuentes locales (sin Google Fonts): Imbue (títulos), Imperial Script (cursivas), Archivo (texto). Licencia OFL, uso comercial libre.
