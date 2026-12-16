import type { Metadata } from 'next';

import { RejillaProductos } from '@/components/rejilla-productos';
import { buscar } from '@/lib/tienda';

export const metadata: Metadata = { title: 'Resultados de búsqueda' };

export default async function Buscar({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const texto = (q ?? '').trim();

  if (texto.length < 2) {
    return (
      <div className="contenedor py-16">
        <p className="text-sm text-slate-600">
          Escribe al menos dos letras para buscar en el catálogo.
        </p>
      </div>
    );
  }

  const listado = await buscar(texto, 36);

  return (
    <div className="contenedor py-10">
      <h1 className="text-2xl font-bold text-slate-900">
        Resultados para “{texto}”
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        {listado.productos.length.toLocaleString('es-MX')} productos
      </p>

      <div className="mt-6">
        <RejillaProductos
          productos={listado.productos}
          vacio="No encontramos nada con esas palabras. Intenta con el modelo exacto o describe lo que necesitas resolver."
        />
      </div>
    </div>
  );
}
