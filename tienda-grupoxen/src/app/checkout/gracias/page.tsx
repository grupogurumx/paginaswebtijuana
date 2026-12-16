import type { Metadata } from 'next';
import Link from 'next/link';

import { LimpiarCarrito } from '@/components/limpiar-carrito';
import { marca } from '@/config/tienda';

export const metadata: Metadata = { title: 'Gracias por tu compra' };

export default async function Gracias({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  const { estado } = await searchParams;
  const pendiente = estado === 'pendiente';

  return (
    <div className="contenedor py-20">
      <LimpiarCarrito />
      <div className="tarjeta mx-auto max-w-xl p-10 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          {pendiente ? 'Tu pago está en proceso' : '¡Gracias por tu compra!'}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {pendiente
            ? 'En cuanto el banco o la tienda confirmen el pago te mandamos el comprobante y los datos de envío por correo.'
            : 'Recibimos tu pago. En breve te llega el comprobante por correo y nos ponemos en contacto para confirmar la fecha de entrega y tus datos de facturación.'}
        </p>
        <p className="mt-4 text-sm text-slate-600">
          ¿Dudas? Escríbenos a{' '}
          <a className="text-marca-700" href={`mailto:${marca.correoVentas}`}>
            {marca.correoVentas}
          </a>
          .
        </p>
        <Link href="/catalogo" className="boton-primario mt-8">
          Seguir comprando
        </Link>
      </div>
    </div>
  );
}
