import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Confirmación de pago de Stripe.
 *
 * Aquí se registra el pedido pagado. El surtido con el proveedor (generar la
 * orden de compra) se hace en la siguiente fase; por ahora queda el registro en
 * el log de Vercel y el correo automático de Stripe al cliente.
 */
export async function POST(peticion: Request) {
  const clave = process.env.STRIPE_SECRET_KEY;
  const firmaSecreta = process.env.STRIPE_WEBHOOK_SECRET;
  if (!clave || !firmaSecreta) {
    return NextResponse.json({ error: 'Webhook no configurado.' }, { status: 503 });
  }

  const firma = peticion.headers.get('stripe-signature');
  if (!firma) {
    return NextResponse.json({ error: 'Falta la firma.' }, { status: 400 });
  }

  const cuerpo = await peticion.text();
  const stripe = new Stripe(clave);

  let evento: Stripe.Event;
  try {
    evento = stripe.webhooks.constructEvent(cuerpo, firma, firmaSecreta);
  } catch {
    return NextResponse.json({ error: 'Firma inválida.' }, { status: 400 });
  }

  if (evento.type === 'checkout.session.completed') {
    const sesion = evento.data.object as Stripe.Checkout.Session;
    console.info('[pedido pagado]', {
      id: sesion.id,
      total: sesion.amount_total,
      moneda: sesion.currency,
      correo: sesion.customer_details?.email,
      articulos: sesion.metadata?.articulos,
    });
  }

  return NextResponse.json({ recibido: true });
}
