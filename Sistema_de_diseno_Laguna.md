# Sistema de diseño "Laguna" — Presentación Puente Nichupté

Inspirado en la Laguna Nichupté al atardecer: fondos profundos de laguna, turquesa caribeño y un acento coral.

## Tokens

### Color
| Token | Hex | Uso |
|---|---|---|
| Tinta (`dk1`) | `#0B1E2D` | Títulos y texto principal |
| Laguna profunda (`dk2`) | `#0E3A4F` | Tarjetas destacadas, encabezados de tabla |
| Fondo (`lt2`) | `#F2F6F8` | Fondo de diapositivas de contenido |
| Superficie (`lt1`) | `#FFFFFF` | Tarjetas |
| Turquesa (`accent1`) | `#0E8C87` | Color de marca: etiquetas, iconos, cifras |
| Coral (`accent2`) | `#FF6B4A` | Acento puntual: el puente, "Por qué", datos clave |
| Sol (`accent3`) | `#FFC857` | Zona Hotelera, argumentos sobre fondo oscuro |
| Alerta (`accent4`) | `#E63946` | Solo la problemática y riesgos |
| Texto secundario (`accent5`) | `#5B7083` | Descripciones, pie de página |
| Aqua (`accent6`) | `#7FD8D2` | Texto e iconos sobre fondo oscuro |

Proporción: ~65 % fondo claro / superficie, ~25 % laguna profunda, ~10 % acentos.

### Tipografía
| Rol | Fuente | Tamaño |
|---|---|---|
| Portada | Arial Bold | 54 pt |
| Número de sección | Arial Bold | 110 pt |
| Título de diapositiva | Arial Bold | 28 pt |
| Antetítulo (kicker) | Calibri Bold, espaciado +3 | 12 pt, turquesa, MAYÚSCULAS |
| Título de tarjeta | Arial Bold | 16–21 pt |
| Cuerpo | Calibri | 13–17 pt |
| Etiquetas / pie | Calibri | 10–12 pt |

### Espaciado y forma
- Márgenes laterales: 0.6"; separación entre tarjetas: 0.2".
- Radio de esquinas: 0.14" en tarjetas; chips de icono con radio del 28 % de su tamaño.
- Sombra única: exterior, desenfoque 12, opacidad 10 %.

## Componentes
| Componente | Variantes | Uso |
|---|---|---|
| Tarjeta | blanca · oscura · alerta · coral · vidrio | Blanca para contenido; oscura para la idea principal de la diapositiva (una por diapositiva); alerta solo para el problema; vidrio sobre fondos fotográficos |
| Chip de icono | turquesa · sólido · aqua · coral · alerta | Icono en cuadro redondeado; aqua sobre fondos oscuros |
| Etiqueta (pill) | turquesa · coral · alerta · oscura | Categorías cortas en mayúsculas |
| Antetítulo | — | Sección y tema sobre cada título ("02 · PASO 3") |
| Cifra destacada | clara · oscura | Número grande turquesa + descripción en gris |
| Línea de tiempo / pasos | — | Línea turquesa al 50 % con hitos circulares numerados |

## Diseños de diapositiva
- **HERO**: fondo degradado con ilustración del puente (portada y conclusiones).
- **SECCION**: mismo fondo, número de sección grande en aqua.
- **CONTENIDO**: fondo claro, antetítulo + título a la izquierda, pie y número de página.

## Reglas
- Una sola tarjeta oscura por diapositiva para marcar la idea principal.
- El rojo de alerta se reserva para la problemática.
- Texto alineado a la izquierda; sin líneas decorativas bajo los títulos.
