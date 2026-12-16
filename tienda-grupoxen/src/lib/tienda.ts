/**
 * Capa que usan las páginas. Combina tipo de cambio + catálogo del proveedor +
 * normalización, y resuelve el modo demo cuando no hay credenciales.
 */

import 'server-only';

import { cache as cacheConfig } from '@/config/tienda';
import { normalizarLista, normalizarProducto, type Producto } from '@/lib/catalogo';
import { categoriasDemo, productosDemo } from '@/lib/datos-demo';
import * as api from '@/lib/syscom';
import { pesosPorDolar } from '@/lib/tipo-cambio';

export const modoDemo =
  !api.hayCredenciales() || process.env.MODO_DEMO === 'true';

export type Listado = {
  productos: Producto[];
  pagina: number;
  paginas: number;
  cantidad: number;
};

export type OpcionesListado = {
  categoria?: string;
  marca?: string;
  busqueda?: string;
  orden?: string;
  pagina?: number;
  porPagina?: number;
  soloConStock?: boolean;
};

const ORDENES: Record<string, string> = {
  relevancia: 'relevancia',
  'precio-asc': 'precio:asc',
  'precio-desc': 'precio:desc',
  'modelo-asc': 'modelo:asc',
  'mas-vendidos': 'bestseller',
};

export async function listarProductos(opciones: OpcionesListado = {}): Promise<Listado> {
  const porPagina = opciones.porPagina ?? 24;
  const pagina = Math.max(1, opciones.pagina ?? 1);
  const { valor: tc } = modoDemo
    ? { valor: 18.5 }
    : await pesosPorDolar();

  if (modoDemo) {
    let lista = productosDemo;
    if (opciones.categoria) {
      const ids = opciones.categoria.split(',');
      lista = lista.filter((p) =>
        (p.categorias ?? []).some((c) => ids.includes(String(c.id))),
      );
    }
    if (opciones.marca) {
      const marcas = opciones.marca.split(',');
      lista = lista.filter((p) =>
        marcas.includes((p.marca ?? '').toLowerCase().replace(/\s+/g, '-')),
      );
    }
    if (opciones.busqueda) {
      const q = opciones.busqueda.toLowerCase();
      lista = lista.filter((p) =>
        `${p.titulo} ${p.modelo} ${p.marca}`.toLowerCase().includes(q),
      );
    }
    const productos = normalizarLista(lista, tc);
    return {
      productos: productos.slice((pagina - 1) * porPagina, pagina * porPagina),
      pagina,
      paginas: Math.max(1, Math.ceil(productos.length / porPagina)),
      cantidad: productos.length,
    };
  }

  const respuesta = await api.buscarProductos(
    {
      categoria: opciones.categoria,
      marca: opciones.marca,
      busqueda: opciones.busqueda,
      orden: ORDENES[opciones.orden ?? 'relevancia'] ?? 'relevancia',
      pagina,
      limit: porPagina,
      soloConStock: opciones.soloConStock,
    },
    { revalidar: cacheConfig.catalogo * 60, tags: ['catalogo'] },
  );

  return {
    productos: normalizarLista(respuesta.productos, tc),
    pagina: Number(respuesta.pagina ?? pagina),
    paginas: Number(respuesta.paginas ?? 1),
    cantidad: Number(respuesta.cantidad ?? respuesta.productos?.length ?? 0),
  };
}

/** Búsqueda en lenguaje natural; cae a la búsqueda normal si no está disponible. */
export async function buscar(texto: string, porPagina = 24): Promise<Listado> {
  if (modoDemo) return listarProductos({ busqueda: texto, porPagina });
  try {
    const { valor: tc } = await pesosPorDolar();
    const respuesta = await api.busquedaIA(texto, porPagina, {
      revalidar: cacheConfig.catalogo * 60,
    });
    const productos = normalizarLista(respuesta.productos, tc);
    if (productos.length > 0) {
      return {
        productos,
        pagina: 1,
        paginas: Number(respuesta.paginas ?? 1),
        cantidad: Number(respuesta.cantidad ?? productos.length),
      };
    }
  } catch {
    // Sin búsqueda con IA se usa la búsqueda por palabras.
  }
  return listarProductos({ busqueda: texto, porPagina });
}

export async function obtenerProducto(id: string): Promise<Producto | null> {
  if (modoDemo) {
    const p = productosDemo.find((x) => String(x.producto_id) === id);
    return p ? normalizarProducto(p, 18.5) : null;
  }
  try {
    const { valor: tc } = await pesosPorDolar();
    const ficha = await api.fichaProducto(id, {
      revalidar: cacheConfig.producto * 60,
      tags: [`producto-${id}`],
    });
    // La ficha puede venir envuelta cuando se consulta por CSV de IDs.
    const crudo = Array.isArray(ficha) ? ficha[0] : ficha;
    if (!crudo?.producto_id) return null;
    return normalizarProducto(crudo, tc);
  } catch {
    return null;
  }
}

/**
 * Existencia en vivo, sin caché. La usa la ficha de producto y el checkout para
 * no vender algo que ya se agotó.
 */
export async function existenciaEnVivo(
  id: string,
): Promise<{ existencia: number; precioTotal: number } | null> {
  if (modoDemo) {
    const p = await obtenerProducto(id);
    return p ? { existencia: p.existencia, precioTotal: p.precio.total } : null;
  }
  try {
    const { valor: tc } = await pesosPorDolar();
    const ficha = await api.fichaProducto(id);
    const producto = normalizarProducto(ficha, tc);
    return { existencia: producto.existencia, precioTotal: producto.precio.total };
  } catch {
    return null;
  }
}

export async function categoriasPrincipales() {
  if (modoDemo) return categoriasDemo;
  try {
    const categorias = await api.listarCategorias({
      revalidar: 60 * 60 * 24,
      tags: ['categorias'],
    });
    return Array.isArray(categorias) ? categorias : [];
  } catch {
    return [];
  }
}

export async function marcas() {
  if (modoDemo) return [{ nombre: 'HIKVISION' }, { nombre: 'UBIQUITI' }];
  try {
    const lista = await api.listarMarcas({ revalidar: 60 * 60 * 24, tags: ['marcas'] });
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}
