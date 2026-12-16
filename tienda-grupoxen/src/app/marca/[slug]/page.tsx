import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Orden } from '@/components/orden';
import { Paginacion } from '@/components/paginacion';
import { RejillaProductos } from '@/components/rejilla-productos';
import { listarProductos } from '@/lib/tienda';

export const revalidate = 1800;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: slug.replace(/-/g, ' ').toUpperCase() };
}

export default async function Marca({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const consulta = await searchParams;
  const unico = (clave: string) => {
    const valor = consulta[clave];
    return Array.isArray(valor) ? valor[0] : valor;
  };

  const orden = unico('orden');
  const pagina = Number(unico('pagina') ?? 1) || 1;
  const listado = await listarProductos({ marca: slug, orden, pagina, porPagina: 24 });

  return (
    <div className="contenedor py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {slug.replace(/-/g, ' ').toUpperCase()}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {listado.cantidad.toLocaleString('es-MX')} productos
          </p>
        </div>
        <Suspense fallback={null}>
          <Orden />
        </Suspense>
      </div>

      <div className="mt-6">
        <RejillaProductos
          productos={listado.productos}
          vacio="No encontramos productos de esta marca."
        />
      </div>

      <Paginacion
        pagina={listado.pagina}
        paginas={listado.paginas}
        base={`/marca/${slug}${orden ? `?orden=${orden}` : ''}`}
      />
    </div>
  );
}
