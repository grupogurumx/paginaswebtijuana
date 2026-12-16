import { MercadoPagoConfig, Preference } from 'mercadopago';
import { NextResponse } from 'next/server';

import { armarPedido, validarEntradas } from '@/lib/pedido';
import { urlBase, validarCliente } from '@/lib/pasarelas';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(peticion: Request) {
  const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: 'El pago con Mercado Pago no está configurado todavía.' },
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

  const base = urlBase(peticion);
  const preferencia = new Preference(new MercadoPagoConfig({ accessToken: token }));

  const respuesta = await preferencia.create({
    body: {
      items: [
        ...pedido.lineas.map((linea) => ({
          id: linea.sku,
          title: linea.titulo.slice(0, 120),
          quantity: linea.cantidad,
          unit_price: linea.precioUnitario,
          currency_id: pedido.moneda,
          picture_url: linea.imagen ?? undefined,
        })),
        ...(pedido.envio > 0
          ? [
              {
                id: 'envio',
                title: 'Envío',
                quantity: 1,
                unit_price: pedido.envio,
                currency_id: pedido.moneda,
              },
            ]
          : []),
      ],
      payer: {
        name: cliente.nombre,
        email: cliente.correo,
      },
      back_urls: {
        success: `${base}/checkout/gracias`,
        pending: `${base}/checkout/gracias?estado=pendiente`,
        failure: `${base}/carrito?pago=fallido`,
      },
      auto_return: 'approved',
      notification_url: `${base}/api/webhooks/mercadopago`,
      statement_descriptor: 'GRUPO XEN',
    },
  });

  return NextResponse.json({ url: respuesta.init_point ?? respuesta.sandbox_init_point });
}
