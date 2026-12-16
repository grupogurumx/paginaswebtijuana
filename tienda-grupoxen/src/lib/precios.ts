/**
 * Cálculo del precio que ve el cliente.
 *
 *   precio proveedor (USD, sin IVA)
 *     → + margen
 *     → piso MAP (precio mínimo anunciado, cuando la marca lo tiene)
 *     → × tipo de cambio  (si la tienda vende en pesos)
 *     → + IVA
 *     → redondeo
 */

import {
  IVA,
  MARGEN_BASE,
  MARGENES,
  monedaTienda,
  redondeo,
  respetarMap,
} from '@/config/tienda';

export type EntradaPrecio = {
  /** Precio del proveedor en USD sin IVA (el más bajo disponible para la cuenta). */
  costoUsd: number;
  /** Precio mínimo anunciado en USD sin IVA, si la marca lo tiene. */
  mapUsd?: number | null;
  marcaSlug?: string;
  categoriaIds?: string[];
};

export type PrecioCalculado = {
  /** Precio final con IVA, en la moneda de la tienda. */
  total: number;
  /** Precio final sin IVA, en la moneda de la tienda. */
  subtotal: number;
  iva: number;
  moneda: 'MXN' | 'USD';
  /** Margen aplicado (0.25 = 25%). */
  margen: number;
  /** true si el piso MAP levantó el precio por encima del margen configurado. */
  pisoMap: boolean;
};

export function margenPara(marcaSlug?: string, categoriaIds: string[] = []): number {
  if (marcaSlug) {
    const porMarca = MARGENES.porMarca[marcaSlug.toLowerCase()];
    if (typeof porMarca === 'number') return porMarca;
  }
  for (const id of categoriaIds) {
    const porCategoria = MARGENES.porCategoria[id];
    if (typeof porCategoria === 'number') return porCategoria;
  }
  return MARGEN_BASE;
}

function redondear(valor: number): number {
  if (!redondeo || redondeo <= 0) return Math.round(valor * 100) / 100;
  return Math.ceil(valor / redondeo) * redondeo;
}

export function calcularPrecio(
  entrada: EntradaPrecio,
  pesosPorDolar: number,
): PrecioCalculado {
  const margen = margenPara(entrada.marcaSlug, entrada.categoriaIds);
  const conMargenUsd = entrada.costoUsd * (1 + margen);

  const map = respetarMap && entrada.mapUsd ? entrada.mapUsd : 0;
  const pisoMap = map > conMargenUsd;
  const ventaUsd = pisoMap ? map : conMargenUsd;

  const factor = monedaTienda === 'MXN' ? pesosPorDolar : 1;
  const subtotalBruto = ventaUsd * factor;
  const totalBruto = subtotalBruto * (1 + IVA);

  const total = redondear(totalBruto);
  // El subtotal se deriva del total redondeado para que subtotal + IVA cuadre
  // con lo que se le cobra al cliente.
  const subtotal = Math.round((total / (1 + IVA)) * 100) / 100;

  return {
    total,
    subtotal,
    iva: Math.round((total - subtotal) * 100) / 100,
    moneda: monedaTienda,
    margen,
    pisoMap,
  };
}

export function formatearPrecio(valor: number, moneda: 'MXN' | 'USD' = monedaTienda) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: moneda,
    maximumFractionDigits: 2,
  }).format(valor);
}
