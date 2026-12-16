/**
 * Adapta la instantánea del catálogo al mismo modelo de datos que devuelve el
 * API del proveedor, para que las páginas no distingan entre una y otro.
 *
 * El id de cada categoría se deriva de su nombre, así que las direcciones
 * (/categoria/videovigilancia) son estables aunque la instantánea se vuelva a
 * tomar.
 */

import 'server-only';

import { catalogoSyscom, tomadoEl, type RegistroCatalogo } from '@/data/catalogo-syscom';
import type { CategoriaProveedor, ProductoProveedor } from '@/lib/syscom';

export { tomadoEl };

export function idCategoria(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function aProveedor(r: RegistroCatalogo): ProductoProveedor {
  return {
    producto_id: r.id,
    modelo: r.modelo,
    marca: r.marca,
    titulo: r.titulo,
    img_portada: r.imagen,
    imagenes: [r.imagen],
    total_existencia: r.existencia,
    descripcion: r.descripcion,
    caracteristicas: r.caracteristicas,
    categorias: r.categorias.map((nombre) => ({ id: idCategoria(nombre), nombre })),
    precios: { precio_descuento: r.precioUsd },
    unidad_de_medida: 'Pieza',
  };
}

export const productosInstantanea: ProductoProveedor[] = catalogoSyscom.map(aProveedor);

/**
 * Árbol de categorías tomado de los productos: el primer nombre de cada
 * producto es la categoría principal y los siguientes son sus subcategorías.
 */
export const categoriasInstantanea: CategoriaProveedor[] = (() => {
  const principales = new Map<string, { nombre: string; hijas: Map<string, string> }>();

  for (const r of catalogoSyscom) {
    const [principal, ...resto] = r.categorias;
    if (!principal) continue;
    const clave = idCategoria(principal);
    const entrada = principales.get(clave) ?? { nombre: principal, hijas: new Map() };
    for (const hija of resto) entrada.hijas.set(idCategoria(hija), hija);
    principales.set(clave, entrada);
  }

  return [...principales.entries()].map(([id, { nombre, hijas }]) => ({
    id,
    nombre,
    subcategorias: [...hijas.entries()].map(([idHija, nombreHija]) => ({
      id: idHija,
      nombre: nombreHija,
    })),
  }));
})();

/** Marcas presentes en la instantánea, en orden alfabético. */
export const marcasInstantanea = [...new Set(catalogoSyscom.map((r) => r.marca))]
  .sort((a, b) => a.localeCompare(b, 'es'))
  .map((nombre) => ({ nombre }));
