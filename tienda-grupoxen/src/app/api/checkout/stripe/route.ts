import { NextResponse } from 'next/server';
import Stripe from 'stripe';

import { marca } from '@/config/tienda';
import { armarPedido, validarEntradas } from '@/lib/pedido';
import { urlBase, validarCliente } from '@/lib/pasarelas';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(peticion: Request) {
  const clave = process.env.STRIPE_SECRET_KEY;
  if (!clave) {
    return NextResponse.json(
      { error: 'El pago con tarjeta no está configurado todavía.' },
      { status: 503 },
    );
  }

  const cuerpo = await peticion.json().catch(() => null);
  const entradas = validarEntradas(cuerpo);
  const cliente = validarCliente(cuerpo);

  if (entradas.length === 0) {
    return NextResponse.json({ error: 'Carrito vacío o inválido.' }, { status: 400 });
  }
  if (!cliente) {
    return NextResponse.json(
      { error: 'Faltan tus datos de contacto o el correo no es válido.' },
      { status: 400 },
    );
  }

  const pedido = await armarPedido(entradas);
  if (pedido.lineas.length === 0) {
    return NextResponse.json(
      { error: 'Los productos del carrito ya no están disponibles.' },
      { status: 409 },
    );
  }

  const stripe = new Stripe(clave);
  const base = urlBase(peticion);

  const sesion = await stripe.checkout.sessions.create({
    mode: 'payment',
    locale: 'es',
    customer_email: cliente.correo,
    // Los precios ya incluyen IVA: se cobran tal cual se publicaron.
    line_items: [
      ...pedido.lineas.map((linea) => ({
        quantity: linea.cantidad,
        price_data: {
          currency: pedido.moneda.toLowerCase(),
          unit_amount: Math.round(linea.precioUnitario * 100),
          product_data: {
            name: linea.titulo.slice(0, 120),
            metadata: { sku: linea.sku, producto: linea.id },
          },
        },
      })),
      ...(pedido.envio > 0
        ? [
            {
              quantity: 1,
              price_data: {
                currency: pedido.moneda.toLowerCase(),
                unit_amount: Math.round(pedido.envio * 100),
                product_data: { name: 'Envío' },
              },
            },
          ]
        : []),
    ],
    metadata: {
      tienda: marca.nombre,
      cliente: cliente.nombre,
      telefono: cliente.telefono,
      articulos: pedido.lineas
        .map((l) => `${l.sku}x${l.cantidad}`)
        .join(',')
        .slice(0, 480),
    },
    success_url: `${base}/checkout/gracias?sesion={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/carrito?pago=cancelado`,
  });

  return NextResponse.json({ url: sesion.url });
}
