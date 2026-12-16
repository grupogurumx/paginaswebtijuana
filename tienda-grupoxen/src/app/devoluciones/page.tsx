import type { Metadata } from 'next';

import { PaginaLegal } from '@/components/pagina-legal';
import { marca } from '@/config/tienda';

export const metadata: Metadata = { title: 'Garantías y devoluciones' };

export default function Devoluciones() {
  return (
    <PaginaLegal titulo="Garantías y devoluciones">
      <h2>Garantía</h2>
      <p>
        Todos los productos cuentan con la garantía del fabricante. El plazo y la
        cobertura dependen de cada marca y vienen indicados en la ficha técnica del
        producto o en su póliza.
      </p>

      <h2>Producto con falla</h2>
      <p>
        Si el equipo llega con una falla, repórtalo dentro de los primeros 5 días
        naturales a {marca.correoVentas} con tu número de pedido, el número de serie y
        una descripción o video de la falla. Nosotros iniciamos el trámite de garantía.
      </p>

      <h2>Cancelaciones y cambios</h2>
      <ul>
        <li>Puedes cancelar sin costo mientras el pedido no haya salido del almacén.</li>
        <li>
          Los productos deben devolverse completos, sin uso y en su empaque original.
        </li>
        <li>
          El producto sobre pedido o configurado a solicitud no admite devolución por
          arrepentimiento.
        </li>
      </ul>

      <h2>Reembolsos</h2>
      <p>
        Los reembolsos se hacen por el mismo medio de pago, dentro de los 10 días hábiles
        siguientes a que recibimos el producto y se autoriza la devolución.
      </p>
    </PaginaLegal>
  );
}
