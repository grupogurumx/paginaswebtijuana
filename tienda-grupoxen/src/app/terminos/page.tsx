import type { Metadata } from 'next';

import { PaginaLegal } from '@/components/pagina-legal';
import { marca } from '@/config/tienda';

export const metadata: Metadata = { title: 'Términos y condiciones' };

export default function Terminos() {
  return (
    <PaginaLegal titulo="Términos y condiciones">
      <h2>Precios</h2>
      <p>
        Los precios se publican en pesos mexicanos con IVA incluido y pueden cambiar sin
        previo aviso por variaciones del tipo de cambio o del costo de reposición. El
        precio que aplica es el vigente al momento de confirmar el pago.
      </p>

      <h2>Disponibilidad</h2>
      <p>
        La existencia mostrada es de referencia y se actualiza varias veces al día. Si un
        producto se agota después de tu compra, te avisamos para ofrecerte un sustituto o
        reembolsarte el importe completo.
      </p>

      <h2>Imágenes y especificaciones</h2>
      <p>
        Las fotos y fichas técnicas son proporcionadas por los fabricantes y
        distribuidores autorizados; son de referencia y pueden diferir del producto
        físico en accesorios o presentación.
      </p>

      <h2>Facturación</h2>
      <p>
        Emitimos factura electrónica con los datos fiscales que nos proporciones dentro
        del mes en curso de la compra.
      </p>

      <h2>Contacto</h2>
      <p>Para cualquier aclaración: {marca.correoVentas}.</p>
    </PaginaLegal>
  );
}
