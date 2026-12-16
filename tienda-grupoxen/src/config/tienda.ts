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
  marcasDestacadas: ['hikvision', 'ubiquiti', 'epcom', 'tp-link', 'ruijie'],
  categoriasDestacadas: [
    { id: '22', nombre: 'Videovigilancia' },
    { id: '30', nombre: 'Redes y Telecomunicaciones' },
    { id: '32', nombre: 'Control de Acceso' },
    { id: '26', nombre: 'Energía' },
  ],
} as const;

/** Minutos que se cachean las respuestas del catálogo. */
export const cache = {
  catalogo: Number(process.env.CACHE_CATALOGO_MIN ?? 30),
  producto: Number(process.env.CACHE_PRODUCTO_MIN ?? 10),
  tipoCambio: Number(process.env.CACHE_TIPO_CAMBIO_MIN ?? 180),
} as const;
