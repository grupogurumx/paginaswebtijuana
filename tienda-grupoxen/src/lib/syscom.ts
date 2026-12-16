/**
 * Cliente del API del proveedor (SYSCOM v1).
 *
 * Reglas:
 * - Solo se ejecuta en el servidor. Las credenciales nunca salen de aquí.
 * - El token se pide con client_credentials y se guarda en memoria del proceso.
 * - Fuera de este archivo nadie conoce la URL ni los nombres de campo del
 *   proveedor: todo sale normalizado por src/lib/catalogo.ts.
 */

import 'server-only';

const BASE = process.env.SYSCOM_API_BASE ?? 'https://developers.syscom.mx/api/v1';

export class ErrorProveedor extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ErrorProveedor';
  }
}

/** Indica si hay credenciales configuradas (sin revelarlas). */
export function hayCredenciales(): boolean {
  return Boolean(
    process.env.SYSCOM_TOKEN ||
      (process.env.SYSCOM_CLIENT_ID && process.env.SYSCOM_CLIENT_SECRET),
  );
}

let tokenEnMemoria: { valor: string; expira: number } | null = null;

async function obtenerToken(): Promise<string> {
  // Token de larga vida pegado directo en el entorno (opción simple).
  const directo = process.env.SYSCOM_TOKEN;
  if (directo) return directo;

  const clientId = process.env.SYSCOM_CLIENT_ID;
  const clientSecret = process.env.SYSCOM_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new ErrorProveedor(
      'Faltan credenciales del proveedor (SYSCOM_CLIENT_ID / SYSCOM_CLIENT_SECRET).',
      500,
    );
  }

  const ahora = Date.now();
  if (tokenEnMemoria && tokenEnMemoria.expira > ahora + 60_000) {
    return tokenEnMemoria.valor;
  }

  const res = await fetch(`${BASE}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new ErrorProveedor('No se pudo obtener el token del proveedor.', res.status);
  }

  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) {
    throw new ErrorProveedor('El proveedor no devolvió un token.', 502);
  }

  tokenEnMemoria = {
    valor: data.access_token,
    // El token dura un año; se renueva mucho antes por seguridad.
    expira: ahora + Math.min(data.expires_in ?? 86_400, 86_400) * 1000,
  };
  return tokenEnMemoria.valor;
}

type Opciones = {
  /** Segundos de caché de la respuesta. 0 = sin caché. */
  revalidar?: number;
  tags?: string[];
};

async function pedir<T>(
  ruta: string,
  params: Record<string, string | number | boolean | undefined> = {},
  opciones: Opciones = {},
): Promise<T> {
  const token = await obtenerToken();
  const url = new URL(`${BASE}${ruta}`);
  for (const [clave, valor] of Object.entries(params)) {
    if (valor === undefined || valor === '') continue;
    url.searchParams.set(clave, String(valor));
  }

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    ...(opciones.revalidar
      ? { next: { revalidate: opciones.revalidar, tags: opciones.tags } }
      : { cache: 'no-store' as const }),
  });

  if (res.status === 401) {
    // Token revocado o vencido: se descarta y se reintenta una vez.
    tokenEnMemoria = null;
    const reintento = await fetch(url, {
      headers: {
        Authorization: `Bearer ${await obtenerToken()}`,
        Accept: 'application/json',
      },
      cache: 'no-store',
    });
    if (!reintento.ok) {
      throw new ErrorProveedor('El proveedor rechazó la petición.', reintento.status);
    }
    return (await reintento.json()) as T;
  }

  if (!res.ok) {
    throw new ErrorProveedor(
      `El proveedor respondió ${res.status} en ${ruta}.`,
      res.status,
    );
  }

  return (await res.json()) as T;
}

// --- Tipos del proveedor (solo los campos que usa la tienda) ---

export type PreciosProveedor = {
  precio_lista?: string | number;
  precio_especial?: string | number;
  precio_descuento?: string | number;
  precio_map?: string | number | null;
};

export type ExistenciaProveedor = {
  nuevo?: number;
  asterisco?: number;
  detalle?: Record<string, unknown>;
  transito?: Record<string, unknown>;
};

export type ProductoProveedor = {
  producto_id: string | number;
  modelo?: string;
  titulo?: string;
  marca?: string;
  marca_logo?: string;
  sat_key?: string;
  img_portada?: string;
  imagenes?: Array<string | { imagen?: string; url?: string }>;
  link?: string;
  link_privado?: string;
  total_existencia?: number | string;
  existencia?: ExistenciaProveedor;
  unidad_de_medida?: string | { nombre?: string };
  peso?: string | number;
  descripcion?: string;
  caracteristicas?: string[] | Record<string, string>;
  categorias?: Array<{ id?: string | number; nombre?: string; nivel?: string | number }>;
  precios?: PreciosProveedor;
  recursos?: Array<{ recurso?: string; path?: string }>;
};

export type RespuestaBusqueda = {
  cantidad?: number;
  pagina?: number;
  paginas?: number;
  productos?: ProductoProveedor[];
};

export type CategoriaProveedor = {
  id: string | number;
  nombre: string;
  nivel?: string | number;
  imagen?: string;
  subcategorias?: CategoriaProveedor[];
};

export type MarcaProveedor = {
  id?: string | number;
  nombre: string;
  logo?: string;
};

// --- Endpoints ---

export type FiltrosBusqueda = {
  categoria?: string;
  marca?: string;
  busqueda?: string;
  orden?: string;
  pagina?: number;
  limit?: number;
  soloConStock?: boolean;
};

export function buscarProductos(
  filtros: FiltrosBusqueda,
  opciones: Opciones = {},
): Promise<RespuestaBusqueda> {
  return pedir<RespuestaBusqueda>(
    '/productos',
    {
      categoria: filtros.categoria,
      marca: filtros.marca,
      busqueda: filtros.busqueda,
      orden: filtros.orden,
      pagina: filtros.pagina ?? 1,
      limit: filtros.limit ?? 24,
      stock: filtros.soloConStock ? 'true' : undefined,
      // Precios siempre en la moneda base del proveedor y SIN IVA: el IVA y el
      // tipo de cambio los aplica la tienda en src/lib/precios.ts.
      moneda: 'usd',
      descripcion: 'true',
    },
    opciones,
  );
}

export function busquedaIA(
  q: string,
  limit = 24,
  opciones: Opciones = {},
): Promise<RespuestaBusqueda> {
  return pedir<RespuestaBusqueda>('/productos/busqueda-ia', { q, limit }, opciones);
}

export function fichaProducto(
  id: string,
  opciones: Opciones = {},
): Promise<ProductoProveedor> {
  return pedir<ProductoProveedor>(
    `/productos/${encodeURIComponent(id)}`,
    { inventarios: 'true', imagenes: 'true', recursos: 'true', moneda: 'usd' },
    opciones,
  );
}

export function productosRelacionados(
  id: string,
  opciones: Opciones = {},
): Promise<RespuestaBusqueda | ProductoProveedor[]> {
  return pedir(`/productos/${encodeURIComponent(id)}/relacionados`, {}, opciones);
}

export function listarCategorias(opciones: Opciones = {}): Promise<CategoriaProveedor[]> {
  return pedir<CategoriaProveedor[]>('/categorias', {}, opciones);
}

export function verCategoria(
  id: string,
  opciones: Opciones = {},
): Promise<CategoriaProveedor & { subcategorias?: CategoriaProveedor[] }> {
  return pedir(`/categorias/${encodeURIComponent(id)}`, {}, opciones);
}

export function listarMarcas(opciones: Opciones = {}): Promise<MarcaProveedor[]> {
  return pedir<MarcaProveedor[]>('/marcas', {}, opciones);
}

/** Tipo de cambio que el proveedor aplica a los pedidos en pesos. */
export function tipoCambioProveedor(
  opciones: Opciones = {},
): Promise<{ normal?: number | string; preferente?: number | string }> {
  return pedir('/tipocambio', {}, opciones);
}
