# RafaelHache.com

Portafolio de Rafael Hache que se arma solo frente a quien lo visita: cursores de colores llegan por los bordes, esbozan cada bloque y aplican el contenido.

Vite sin framework (HTML, CSS y JS puros). Tipografías Anton, Caveat y Manrope por Fontsource.

## Correr

```bash
npm ci
npm run dev        # http://localhost:5300
npm run build      # genera dist/ para subir a cualquier hosting estático
```

- `?pronto` abre la página ya armada.
- `?reel` (o `?reel=0.75`) baja el blanco de las letras y oculta la barra, para grabar la pantalla.
- Con movimiento reducido en el sistema, abre armada y sin agentes.

## Dónde está cada cosa

- `index.html`: solo las marcas `<!-- @secao nombre -->`. El plugin de `vite.config.js` las cambia por `src/sections/<nombre>.html`.
- `src/sections/`: el HTML de cada sección (textos, números, proyectos, contacto).
- `src/styles/tokens.css`: colores, tipografías y medidas.
- `src/js/enjambre.js`: el armado por los agentes. `src/main.js`: filtro, comparador, acordeón y formulario.
- `public/img/`: foto del hero (recortada) y pantallas de los proyectos.
- `fonte/`: fotos originales y `recortar.py`, que recorta el fondo de la foto del hero. No entra en el sitio.

## Quitar el efecto de los agentes

En el `<head>` del `index.html`, cambia `var SEM_AGENTES = false` por `true`. El sitio abre armado, sin cursores ni barra.

## Reglas del armado (para editar sin romperlo)

- Cada pieza que se arma lleva `data-b`: `txt` (se escribe), `neon` (letra por letra), `bloco` (aparece), `foto` (blanco y negro y después color).
- En una lista con `data-lista`, solo el primer ítem nace desde cero; los demás salen de una copia arrastrada.
- `data-ajuste="x,y"` hace que la pieza nazca desplazada y un agente la arrastre a su lugar con la línea guía rosa.
- Cada `<section data-sec>` se arma cuando su borde superior pasa del 62% de la pantalla.

## Cambiar la foto del hero

Foto de perfil o de tres cuartos. Recorta el fondo con:

```bash
python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]"
.venv/bin/python fonte/recortar.py fonte/tu-foto.jpg IZQ ARRIBA DER ABAJO
```

Los cuatro números (opcionales) recortan la foto a la persona. Después convierte `public/img/rafael-hero.png` a `.webp`, o cambia la extensión en `hero.html` e `index.html`.
