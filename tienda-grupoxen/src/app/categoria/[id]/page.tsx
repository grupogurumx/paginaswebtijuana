import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Orden } from '@/components/orden';
import { Paginacion } from '@/components/paginacion';
import { RejillaProductos } from '@/components/rejilla-productos';
import { categoriasPrincipales, listarProductos } from '@/lib/tienda';

export const revalidate = 1800;

async function nombreCategoria(id: string): Promise<string> {
  const categorias = await categoriasPrincipales();
  const encontrada = categorias.find((c) => String(c.id) === id);
  return encontrada?.nombre ? String(encontrada.nombre) : 'Categoría';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: await nombreCategoria(id) };
}

export default async function Categoria({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const consulta = await searchParams;
  const unico = (clave: string) => {
    const valor = consulta[clave];
    return Array.isArray(valor) ? valor[0] : valor;
  };

  const pagina = Number(unico('pagina') ?? 1) || 1;
  const orden = unico('orden');

  const [nombre, listado] = await Promise.all([
    nombreCategoria(id),
    listarProductos({ categoria: id, orden, pagina, porPagina: 24 }),
  ]);

  return (
    <div className="contenedor py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{nombre}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {listado.cantidad.toLocaleString('es-MX')} productos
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
        base={`/categoria/${id}${orden ? `?orden=${orden}` : ''}`}
      />
    </div>
  );
}
