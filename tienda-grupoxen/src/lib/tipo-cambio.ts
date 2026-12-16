import 'server-only';

import { cache as cacheConfig, tipoCambio as cfg } from '@/config/tienda';
import { tipoCambioProveedor } from '@/lib/syscom';

let enMemoria: { valor: number; expira: number; fuente: string } | null = null;

async function desdeBanxico(): Promise<number | null> {
  const token = process.env.BANXICO_TOKEN;
  if (!token) return null;
  // SF43718 = tipo de cambio FIX (pesos por dólar).
  const url =
    'https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/oportuno';
  const res = await fetch(url, {
    headers: { 'Bmx-Token': token, Accept: 'application/json' },
    next: { revalidate: cacheConfig.tipoCambio * 60 },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    bmx?: { series?: Array<{ datos?: Array<{ dato?: string }> }> };
  };
  const dato = data.bmx?.series?.[0]?.datos?.[0]?.dato;
  const valor = Number(dato);
  return Number.isFinite(valor) && valor > 0 ? valor : null;
}

async function desdeProveedor(): Promise<number | null> {
  try {
    const data = await tipoCambioProveedor({ revalidar: cacheConfig.tipoCambio * 60 });
    const valor = Number(data.normal ?? data.preferente);
    return Number.isFinite(valor) && valor > 0 ? valor : null;
  } catch {
    return null;
  }
}

/**
 * Pesos por dólar que usa la tienda, con el colchón de volatilidad aplicado.
 * Si la fuente elegida falla, cae a la otra y, al final, al valor fijo.
 */
export async function pesosPorDolar(): Promise<{ valor: number; fuente: string }> {
  const ahora = Date.now();
  if (enMemoria && enMemoria.expira > ahora) {
    return { valor: enMemoria.valor, fuente: enMemoria.fuente };
  }

  let crudo: number | null = null;
  let fuente = 'fijo';

  if (cfg.fuente === 'syscom') {
    crudo = await desdeProveedor();
    fuente = 'proveedor';
    if (crudo === null) {
      crudo = await desdeBanxico();
      fuente = crudo === null ? 'fijo' : 'banxico';
    }
  } else if (cfg.fuente === 'banxico') {
    crudo = await desdeBanxico();
    fuente = 'banxico';
    if (crudo === null) {
      crudo = await desdeProveedor();
      fuente = crudo === null ? 'fijo' : 'proveedor';
    }
  }

  if (crudo === null) {
    crudo = cfg.fijo;
    fuente = 'fijo';
  }

  const valor = crudo * (1 + cfg.margen);
  enMemoria = { valor, fuente, expira: ahora + cacheConfig.tipoCambio * 60_000 };
  return { valor, fuente };
}
