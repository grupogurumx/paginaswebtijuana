/**
 * Traduce lo que devuelve el proveedor al producto que publica la tienda.
 *
 * Nada de lo que sale de aquí menciona al proveedor: ni su nombre, ni sus
 * enlaces, ni sus precios de lista. El SKU se reescribe con el prefijo de la
 * marca propia y los precios ya vienen calculados para el cliente final.
 */

import 'server-only';

import { marca } from '@/config/tienda';
import { calcularPrecio, type PrecioCalculado } from '@/lib/precios';
import type { ProductoProveedor } from '@/lib/syscom';

export type Producto = {
  id: string;
  sku: string;
  modelo: string;
  titulo: string;
  marca: string;
  marcaSlug: string;
  imagen: string | null;
  imagenes: string[];
  descripcion: string;
  caracteristicas: string[];
  categorias: Array<{ id: string; nombre: string }>;
  existencia: number;
  disponible: boolean;
  /** Mensaje de disponibilidad listo para mostrar. */
  disponibilidad: string;
  precio: PrecioCalculado;
  documentos: Array<{ nombre: string; url: string }>;
  unidad: string;
};

function aNumero(valor: unknown): number {
  if (typeof valor === 'number') return Number.isFinite(valor) ? valor : 0;
  if (typeof valor === 'string') {
    const limpio = Number(valor.replace(/[^0-9.-]/g, ''));
    return Number.isFinite(limpio) ? limpio : 0;
  }
  return 0;
}

export function slugMarca(nombre: string): string {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Quita HTML y recorta la descripción del proveedor a texto plano. */
function aTextoPlano(html: string | undefined, maximo = 1200): string {
  if (!html) return '';
  const texto = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return texto.length > maximo ? `${texto.slice(0, maximo).trimEnd()}…` : texto;
}

function imagenesDe(p: ProductoProveedor): string[] {
  const lista: string[] = [];
  if (p.img_portada) lista.push(p.img_portada);
  for (const img of p.imagenes ?? []) {
    const url = typeof img === 'string' ? img : (img.imagen ?? img.url);
    if (url) lista.push(url);
  }
  // Las fotos vienen en varios hosts del proveedor; se fuerza https.
  return [...new Set(lista.map((u) => u.replace(/^http:\/\//, 'https://')))];
}

function caracteristicasDe(p: ProductoProveedor): string[] {
  const c = p.caracteristicas;
  if (!c) return [];
  if (Array.isArray(c)) return c.filter(Boolean).map(String);
  return Object.entries(c).map(([clave, valor]) => `${clave}: ${valor}`);
}

function textoDisponibilidad(existencia: number): string {
  if (existencia <= 0) return 'Bajo pedido';
  if (existencia <= 2) return `Últimas ${existencia} piezas`;
  if (existencia <= 10) return `${existencia} piezas disponibles`;
  return 'Disponible';
}

export function normalizarProducto(
  p: ProductoProveedor,
  pesosPorDolar: number,
): Producto {
  const id = String(p.producto_id);
  const modelo = (p.modelo ?? '').trim();
  const nombreMarca = (p.marca ?? '').trim();
  const precios = p.precios ?? {};

  // Se toma el mejor precio disponible para la cuenta, en USD sin IVA.
  const costoUsd =
    aNumero(precios.precio_descuento) ||
    aNumero(precios.precio_especial) ||
    aNumero(precios.precio_lista);

  const existencia = Math.max(
    0,
    Math.trunc(aNumero(p.total_existencia) || aNumero(p.existencia?.nuevo)),
  );

  const categorias = (p.categorias ?? [])
    .filter((c) => c?.nombre)
    .map((c) => ({ id: String(c.id ?? ''), nombre: String(c.nombre) }));

  const imagenes = imagenesDe(p);

  return {
    id,
    sku: `${marca.prefijoSku}-${modelo || id}`,
    modelo,
    titulo: (p.titulo || modelo || `Producto ${id}`).trim(),
    marca: nombreMarca,
    marcaSlug: slugMarca(nombreMarca),
    imagen: imagenes[0] ?? null,
    imagenes,
    descripcion: aTextoPlano(p.descripcion),
    caracteristicas: caracteristicasDe(p),
    categorias,
    existencia,
    disponible: existencia > 0,
    disponibilidad: textoDisponibilidad(existencia),
    precio: calcularPrecio(
      {
        costoUsd,
        mapUsd: aNumero(precios.precio_map) || null,
        marcaSlug: slugMarca(nombreMarca),
        categoriaIds: categorias.map((c) => c.id),
      },
      pesosPorDolar,
    ),
    documentos: (p.recursos ?? [])
      .filter((r) => r?.path)
      .map((r) => ({ nombre: r.recurso ?? 'Ficha técnica', url: String(r.path) })),
    unidad:
      typeof p.unidad_de_medida === 'string'
        ? p.unidad_de_medida
        : (p.unidad_de_medida?.nombre ?? 'Pieza'),
  };
}

export function normalizarLista(
  productos: ProductoProveedor[] | undefined,
  pesosPorDolar: number,
): Producto[] {
  return (productos ?? [])
    .map((p) => normalizarProducto(p, pesosPorDolar))
    // Sin precio no se publica: evita mostrar "$0" cuando el proveedor no
    // devuelve precio para la cuenta.
    .filter((p) => p.precio.total > 0);
}
