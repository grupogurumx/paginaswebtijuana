import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Orden } from '@/components/orden';
import { Paginacion } from '@/components/paginacion';
import { RejillaProductos } from '@/components/rejilla-productos';
import { listarProductos } from '@/lib/tienda';

export const metadata: Metadata = { title: 'Catálogo' };
export const revalidate = 1800;

export default async function Catalogo({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const unico = (clave: string) => {
    const valor = params[clave];
    return Array.isArray(valor) ? valor[0] : valor;
  };

  const pagina = Number(unico('pagina') ?? 1) || 1;
  const marcaFiltro = unico('marca');
  const categoria = unico('categoria');

  const listado = await listarProductos({
    marca: marcaFiltro,
    categoria: categoria ?? (marcaFiltro ? undefined : '22'),
    orden: unico('orden'),
    pagina,
    porPagina: 24,
  });

  const filtros = new URLSearchParams();
  if (marcaFiltro) filtros.set('marca', marcaFiltro);
  if (categoria) filtros.set('categoria', categoria);
  if (unico('orden')) filtros.set('orden', String(unico('orden')));

  return (
    <div className="contenedor py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Catálogo</h1>
          <p className="mt-1 text-sm text-slate-600">
            {listado.cantidad.toLocaleString('es-MX')} productos
            {marcaFiltro ? ` de ${marcaFiltro.toUpperCase()}` : ''}
          </p>
        </div>
        <Suspense fallback={null}>
          <Orden />
        </Suspense>
      </div>

      <div className="mt-6">
        <RejillaProductos productos={listado.productos} />
      </div>

      <Paginacion
        pagina={listado.pagina}
        paginas={listado.paginas}
        base={`/catalogo${filtros.toString() ? `?${filtros.toString()}` : ''}`}
      />
    </div>
  );
}
