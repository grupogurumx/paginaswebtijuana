import type { Metadata } from 'next';

import { PaginaLegal } from '@/components/pagina-legal';
import { envio, marca } from '@/config/tienda';
import { formatearPrecio } from '@/lib/precios';

export const metadata: Metadata = { title: 'Envíos y entregas' };

export default function Envios() {
  return (
    <PaginaLegal titulo="Envíos y entregas">
      <h2>Cobertura</h2>
      <p>
        Enviamos a toda la República Mexicana por paquetería. Los pedidos que incluyen
        producto en existencia salen el mismo día si se pagan antes de las 14:00 h
        (hora del Pacífico), de lunes a viernes.
      </p>

      <h2>Costo</h2>
      <p>
        {envio.gratisDesde > 0
          ? `El envío es gratis en compras desde ${formatearPrecio(envio.gratisDesde)}. Abajo de ese monto el costo es de ${formatearPrecio(envio.costoFijo)}.`
          : `El costo de envío es de ${formatearPrecio(envio.costoFijo)}.`}{' '}
        En equipo voluminoso o entregas fuera de zona de cobertura te confirmamos el
        costo real antes de cobrarte.
      </p>

      <h2>Tiempo de entrega</h2>
      <ul>
        <li>Zona metropolitana de Tijuana: 1 a 2 días hábiles.</li>
        <li>Resto del país: 2 a 5 días hábiles.</li>
        <li>Producto bajo pedido: te confirmamos la fecha por correo antes de surtir.</li>
      </ul>

      <h2>Seguimiento</h2>
      <p>
        En cuanto el pedido sale del almacén te mandamos el número de guía al correo con
        el que compraste. Cualquier aclaración, escríbenos a {marca.correoVentas}.
      </p>
    </PaginaLegal>
  );
}
