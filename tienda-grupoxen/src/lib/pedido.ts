/**
 * Arma el pedido del lado servidor.
 *
 * El carrito del navegador solo manda IDs y cantidades: los precios y la
 * existencia se vuelven a consultar aquí. Así nadie puede cambiar el precio
 * desde el navegador.
 */

import 'server-only';

import { envio, IVA } from '@/config/tienda';
import { obtenerProducto } from '@/lib/tienda';

export type LineaEntrada = { id: string; cantidad: number };

export type LineaPedido = {
  id: string;
  sku: string;
  titulo: string;
  imagen: string | null;
  cantidad: number;
  /** Precio unitario con IVA, en la moneda de la tienda. */
  precioUnitario: number;
  importe: number;
  existencia: number;
};

export type Pedido = {
  lineas: LineaPedido[];
  subtotal: number;
  iva: number;
  envio: number;
  total: number;
  moneda: 'MXN' | 'USD';
  avisos: string[];
};

export async function armarPedido(entradas: LineaEntrada[]): Promise<Pedido> {
  const avisos: string[] = [];
  const lineas: LineaPedido[] = [];
  let moneda: 'MXN' | 'USD' = 'MXN';

  for (const entrada of entradas.slice(0, 50)) {
    const cantidad = Math.max(1, Math.trunc(Number(entrada.cantidad) || 0));
    const producto = await obtenerProducto(String(entrada.id));

    if (!producto || producto.precio.total <= 0) {
      avisos.push(`Quitamos un producto que ya no está disponible (${entrada.id}).`);
      continue;
    }

    moneda = producto.precio.moneda;
    const precioUnitario = producto.precio.total;

    lineas.push({
      id: producto.id,
      sku: producto.sku,
      titulo: producto.titulo,
      imagen: producto.imagen,
      cantidad,
      precioUnitario,
      importe: Math.round(precioUnitario * cantidad * 100) / 100,
      existencia: producto.existencia,
    });

    if (producto.existencia > 0 && cantidad > producto.existencia) {
      avisos.push(
        `De “${producto.titulo}” hay ${producto.existencia} piezas inmediatas; el resto se surte bajo pedido.`,
      );
    }
  }

  const total = Math.round(lineas.reduce((suma, l) => suma + l.importe, 0) * 100) / 100;
  const costoEnvio =
    total === 0 || (envio.gratisDesde > 0 && total >= envio.gratisDesde)
      ? 0
      : envio.costoFijo;
  const totalConEnvio = Math.round((total + costoEnvio) * 100) / 100;
  const subtotal = Math.round((totalConEnvio / (1 + IVA)) * 100) / 100;

  return {
    lineas,
    subtotal,
    iva: Math.round((totalConEnvio - subtotal) * 100) / 100,
    envio: costoEnvio,
    total: totalConEnvio,
    moneda,
    avisos,
  };
}

export function validarEntradas(cuerpo: unknown): LineaEntrada[] {
  if (!cuerpo || typeof cuerpo !== 'object') return [];
  const articulos = (cuerpo as { articulos?: unknown }).articulos;
  if (!Array.isArray(articulos)) return [];
  return articulos
    .map((a) => {
      if (!a || typeof a !== 'object') return null;
      const id = String((a as { id?: unknown }).id ?? '').trim();
      const cantidad = Math.trunc(Number((a as { cantidad?: unknown }).cantidad ?? 0));
      if (!/^\d{1,12}$/.test(id) || cantidad <= 0) return null;
      return { id, cantidad } satisfies LineaEntrada;
    })
    .filter((a): a is LineaEntrada => a !== null);
}
