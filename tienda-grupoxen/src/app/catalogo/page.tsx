import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { Orden } from '@/components/orden';
import { Paginacion } from '@/components/paginacion';
import { RejillaProductos } from '@/components/rejilla-productos';
import { slugMarca } from '@/lib/catalogo';
import { arbolCategorias, listarProductos, marcas } from '@/lib/tienda';

export const metadata: Metadata = { title: 'Catálogo completo' };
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

  const marcaFiltro = unico('marca');
  const categoria = unico('categoria');
  const orden = unico('orden');
  const pagina = Number(unico('pagina') ?? 1) || 1;

  // Sin filtros, el catálogo es el índice completo: todas las categorías con
  // sus subcategorías y todas las marcas.
  if (!marcaFiltro && !categoria) {
    const [categorias, listaMarcas] = await Promise.all([arbolCategorias(), marcas()]);

    return (
      <div className="contenedor py-10">
        <h1 className="text-2xl font-bold text-slate-900">Catálogo completo</h1>
        <p className="mt-1 text-sm text-slate-600">
          {categorias.length} categorías y {listaMarcas.length} marcas.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map((categoriaItem) => (
            <section key={categoriaItem.id} className="tarjeta p-5">
              <h2 className="text-base font-bold text-slate-900">
                <Link
                  href={`/categoria/${categoriaItem.id}`}
                  className="hover:text-marca-700"
                >
                  {categoriaItem.nombre}
                </Link>
              </h2>
              {categoriaItem.subcategorias.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {categoriaItem.subcategorias.slice(0, 8).map((sub) => (
                    <li key={sub.id}>
                      <Link
                        href={`/categoria/${sub.id}`}
                        className="hover:text-marca-700"
                      >
                        {sub.nombre}
                      </Link>
                    </li>
                  ))}
                  {categoriaItem.subcategorias.length > 8 && (
                    <li>
                      <Link
                        href={`/categoria/${categoriaItem.id}`}
                        className="font-medium text-marca-700 hover:text-marca-900"
                      >
                        y {categoriaItem.subcategorias.length - 8} más
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </section>
          ))}
        </div>

        {listaMarcas.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-slate-900">Marcas</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {listaMarcas.map((marcaItem) => {
                const nombre = String(marcaItem.nombre);
                return (
                  <Link
                    key={nombre}
                    href={`/marca/${slugMarca(nombre)}`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-marca-300 hover:text-marca-700"
                  >
                    {nombre}
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  const listado = await listarProductos({
    marca: marcaFiltro,
    categoria,
    orden,
    pagina,
    porPagina: 24,
  });

  const filtros = new URLSearchParams();
  if (marcaFiltro) filtros.set('marca', marcaFiltro);
  if (categoria) filtros.set('categoria', categoria);
  if (orden) filtros.set('orden', orden);

  return (
    <div className="contenedor py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {marcaFiltro ? marcaFiltro.toUpperCase() : 'Catálogo'}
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
