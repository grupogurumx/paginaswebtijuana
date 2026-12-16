import { MercadoPagoConfig, Payment } from 'mercadopago';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Aviso de pago de Mercado Pago. El aviso solo trae el ID: el estado se
 * consulta contra la API antes de dar el pago por bueno.
 */
export async function POST(peticion: Request) {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json({ error: 'Webhook no configurado.' }, { status: 503 });
  }

  const cuerpo = (await peticion.json().catch(() => null)) as {
    type?: string;
    data?: { id?: string };
  } | null;

  const id = cuerpo?.data?.id;
  if (cuerpo?.type !== 'payment' || !id) {
    return NextResponse.json({ recibido: true });
  }

  try {
    const pago = await new Payment(new MercadoPagoConfig({ accessToken: token })).get({
      id,
    });
    if (pago.status === 'approved') {
      console.info('[pedido pagado]', {
        id: pago.id,
        total: pago.transaction_amount,
        moneda: pago.currency_id,
        correo: pago.payer?.email,
      });
    }
  } catch {
    // Un aviso que no se pudo verificar no se da por bueno.
    return NextResponse.json({ error: 'No se pudo verificar el pago.' }, { status: 502 });
  }

  return NextResponse.json({ recibido: true });
}
