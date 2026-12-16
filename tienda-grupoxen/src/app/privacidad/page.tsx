import type { Metadata } from 'next';

import { PaginaLegal } from '@/components/pagina-legal';
import { marca } from '@/config/tienda';

export const metadata: Metadata = { title: 'Aviso de privacidad' };

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Aviso de privacidad">
      <p>
        {marca.nombre}, con domicilio en Tijuana, Baja California, es responsable del
        tratamiento de tus datos personales conforme a la Ley Federal de Protección de
        Datos Personales en Posesión de los Particulares.
      </p>

      <h2>Datos que recabamos</h2>
      <ul>
        <li>Nombre o razón social, correo electrónico y teléfono.</li>
        <li>Domicilio de entrega y datos de facturación.</li>
        <li>
          Los datos de tu tarjeta los procesa directamente la pasarela de pago; nosotros
          no los almacenamos.
        </li>
      </ul>

      <h2>Para qué los usamos</h2>
      <p>
        Para procesar tu pedido, facturarlo, enviarlo, dar seguimiento a garantías y
        atender aclaraciones. Con tu consentimiento, también para enviarte promociones.
      </p>

      <h2>Derechos ARCO</h2>
      <p>
        Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento
        de tus datos escribiendo a {marca.correoVentas}. Respondemos en un plazo máximo
        de 20 días hábiles.
      </p>
    </PaginaLegal>
  );
}
