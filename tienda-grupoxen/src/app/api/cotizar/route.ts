import { NextResponse } from 'next/server';

import { armarPedido, validarEntradas } from '@/lib/pedido';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Recalcula el carrito con precios y existencias vigentes. */
export async function POST(peticion: Request) {
  const entradas = validarEntradas(await peticion.json().catch(() => null));
  if (entradas.length === 0) {
    return NextResponse.json({ error: 'Carrito vacío o inválido.' }, { status: 400 });
  }
  const pedido = await armarPedido(entradas);
  return NextResponse.json(pedido);
}
