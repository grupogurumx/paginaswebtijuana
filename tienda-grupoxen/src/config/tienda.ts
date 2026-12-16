/**
 * Configuración comercial de la tienda.
 *
 * Todo lo que el negocio cambia sin tocar código vive aquí (o en variables de
 * entorno). Ningún dato sensible: las credenciales van SOLO en variables de
 * entorno del servidor.
 */

export const marca = {
  nombre: 'Grupo Xen',
  dominio: 'www.grupoxen.com',
  url: 'https://www.grupoxen.com',
  descripcion:
    'Distribuidor de equipo de videovigilancia, redes, control de acceso y energía en México.',
  prefijoSku: 'XEN',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? '',
  correoVentas: process.env.NEXT_PUBLIC_CORREO_VENTAS ?? 'ventas@grupoxen.com',
  telefono: process.env.NEXT_PUBLIC_TELEFONO ?? '',
} as const;

/** IVA aplicado al precio mostrado. 0.08 = 8% (región fronteriza). */
export const IVA = Number(process.env.TASA_IVA ?? 0.08);

/** Margen por omisión sobre el precio de proveedor. 0.25 = 25%. */
export const MARGEN_BASE = Number(process.env.MARGEN_BASE ?? 0.25);

/**
 * Márgenes especiales. Se busca primero por marca (slug en minúsculas) y
 * después por ID de categoría; si no hay coincidencia se usa MARGEN_BASE.
 */
export const MARGENES: {
  porMarca: Record<string, number>;
  porCategoria: Record<string, number>;
} = {
  porMarca: {},
  porCategoria: {},
};

/**
 * Precio mínimo anunciado (MAP). El Acuerdo de Uso del API de SYSCOM sujeta
 * varias marcas a precios mínimos anunciados; el catálogo devuelve `precio_map`
 * cuando aplica. Con `respetarMap` activo, el sitio nunca publica un precio por
 * debajo de ese piso, aunque el margen configurado dé menos.
 */
export const respetarMap = (process.env.RESPETAR_MAP ?? 'true') !== 'false';

/** Redondeo del precio final mostrado (en pesos). 1 = al peso, 0 = sin redondeo. */
export const redondeo = Number(process.env.REDONDEO ?? 1);

/** Moneda que ve el cliente. */
export const monedaTienda = (process.env.MONEDA_TIENDA ?? 'MXN') as 'MXN' | 'USD';

/**
 * Tipo de cambio.
 * - 'syscom': lo toma de GET /api/v1/tipocambio (el mismo que aplica el proveedor).
 * - 'banxico': FIX publicado por Banxico (requiere BANXICO_TOKEN).
 * - 'fijo': usa TIPO_CAMBIO_FIJO.
 * `margenTipoCambio` agrega un colchón por volatilidad (0.02 = 2%).
 */
export const tipoCambio = {
  fuente: (process.env.FUENTE_TIPO_CAMBIO ?? 'syscom') as 'syscom' | 'banxico' | 'fijo',
  fijo: Number(process.env.TIPO_CAMBIO_FIJO ?? 18.5),
  margen: Number(process.env.MARGEN_TIPO_CAMBIO ?? 0.02),
} as const;

/** Envío. El costo real se cotiza con el proveedor al generar el pedido. */
export const envio = {
  costoFijo: Number(process.env.ENVIO_COSTO_FIJO ?? 299),
  gratisDesde: Number(process.env.ENVIO_GRATIS_DESDE ?? 10000),
} as const;

/**
 * Secciones de la portada. El Acuerdo de Uso del API pide que los productos del
 * proveedor —HIKVISION entre ellos— tengan un lugar destacado en la portada.
 */
export const portada = {
  marcasDestacadas: ['hikvision', 'ubiquiti', 'zkteco', 'tp-link', 'ruijie'],
  categoriasDestacadas: [
    { id: 'videovigilancia', nombre: 'Videovigilancia' },
    { id: 'redes-e-it', nombre: 'Redes e IT' },
    { id: 'control-de-acceso', nombre: 'Control de acceso' },
    { id: 'enlaces-ptp-y-ptmp', nombre: 'Enlaces inalámbricos' },
  ],
} as const;

/**
 * Carrusel panorámico de la portada: hasta 5 slides.
 *
 * Cada slide toma su imagen del catálogo: se busca el producto por su ID o, si
 * no se indica ninguno, el primero de la categoría o marca del slide. Así las
 * fotos salen siempre del catálogo vigente y no hay que subir imágenes a mano.
 * `imagen` permite forzar una foto propia (una ruta de /public o una URL).
 */
export type Slide = {
  titulo: string;
  texto?: string;
  etiqueta?: string;
  enlace: string;
  textoEnlace?: string;
  productoId?: string;
  categoria?: string;
  marca?: string;
  imagen?: string;
};

export const slides: Slide[] = [
  {
    etiqueta: 'Videovigilancia',
    titulo: 'Cámaras que ven a color toda la noche',
    texto: 'ColorVu y AcuSense de HIKVISION, con existencia inmediata y envío a todo México.',
    enlace: '/catalogo?marca=hikvision',
    textoEnlace: 'Ver cámaras',
    marca: 'hikvision',
    categoria: 'videovigilancia',
  },
  {
    etiqueta: 'Redes',
    titulo: 'Enlaces y Wi-Fi para cualquier proyecto',
    texto: 'Antenas, switches y puntos de acceso de las marcas que ya conoces.',
    enlace: '/categoria/redes-e-it',
    textoEnlace: 'Ver redes',
    categoria: 'redes-e-it',
  },
  {
    etiqueta: 'Control de acceso',
    titulo: 'Controla quién entra y a qué hora',
    texto: 'Lectores biométricos, cerraduras y torniquetes listos para instalar.',
    enlace: '/categoria/control-de-acceso',
    textoEnlace: 'Ver control de acceso',
    categoria: 'control-de-acceso',
  },
  {
    etiqueta: 'Enlaces inalámbricos',
    titulo: 'Conecta dos puntos sin obra civil',
    texto: 'Antenas y radios punto a punto de 5 y 60 GHz, de 300 Mbps a 6 Gbps.',
    enlace: '/categoria/enlaces-ptp-y-ptmp',
    textoEnlace: 'Ver enlaces',
    categoria: 'enlaces-ptp-y-ptmp',
  },
  {
    etiqueta: 'Facturamos y enviamos',
    titulo: 'Más de 40 mil productos en un solo lugar',
    texto: 'Precios en pesos con IVA incluido y facturación el mismo día.',
    enlace: '/catalogo',
    textoEnlace: 'Ver catálogo completo',
    categoria: 'videovigilancia',
  },
];

/** Minutos que se cachean las respuestas del catálogo. */
export const cache = {
  catalogo: Number(process.env.CACHE_CATALOGO_MIN ?? 30),
  producto: Number(process.env.CACHE_PRODUCTO_MIN ?? 10),
  tipoCambio: Number(process.env.CACHE_TIPO_CAMBIO_MIN ?? 180),
} as const;
