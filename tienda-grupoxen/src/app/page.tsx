import Link from 'next/link';
import { Suspense } from 'react';

import { Buscador } from '@/components/buscador';
import { Carrusel } from '@/components/carrusel';
import { RejillaProductos } from '@/components/rejilla-productos';
import { portada } from '@/config/tienda';
import { catalogoTomadoEl, listarProductos, modoDemo, slidesPortada } from '@/lib/tienda';

export const revalidate = 1800;

export default async function Inicio() {
  // El Acuerdo de Uso del API pide que los productos del proveedor —HIKVISION
  // entre ellos— tengan un lugar destacado en la portada.
  const [slides, destacados, videovigilancia] = await Promise.all([
    slidesPortada(),
    listarProductos({
      marca: portada.marcasDestacadas[0],
      porPagina: 8,
      soloConStock: true,
    }),
    listarProductos({ categoria: 'videovigilancia', porPagina: 8, soloConStock: true }),
  ]);

  return (
    <>
      {modoDemo && (
        <div className="bg-amber-50 py-2 text-center text-xs text-amber-900">
          Catálogo y existencias al {catalogoTomadoEl}. Confirmamos disponibilidad al
          momento de tu pedido.
        </div>
      )}

      <Carrusel slides={slides} />

      <section className="border-b border-slate-200 bg-white">
        <div className="contenedor py-6">
          <Suspense fallback={null}>
            <Buscador />
          </Suspense>
        </div>
      </section>

      <section className="contenedor py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">Compra por categoría</h2>
          <Link
            href="/catalogo"
            className="text-sm font-semibold text-marca-700 hover:text-marca-900"
          >
            Ver todas
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {portada.categoriasDestacadas.map((categoria) => (
            <Link
              key={categoria.id}
              href={`/categoria/${categoria.id}`}
              className="tarjeta flex items-center justify-between p-5 transition-shadow hover:shadow-md"
            >
              <span className="text-sm font-semibold text-slate-800">
                {categoria.nombre}
              </span>
              <span aria-hidden className="text-marca-600">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="contenedor pb-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">
            Destacados {portada.marcasDestacadas[0].toUpperCase()}
          </h2>
          <Link
            href={`/marca/${portada.marcasDestacadas[0]}`}
            className="text-sm font-semibold text-marca-700 hover:text-marca-900"
          >
            Ver todo
          </Link>
        </div>
        <div className="mt-5">
          <RejillaProductos productos={destacados.productos.slice(0, 8)} />
        </div>
      </section>

      <section className="contenedor pb-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">Videovigilancia</h2>
          <Link
            href="/categoria/22"
            className="text-sm font-semibold text-marca-700 hover:text-marca-900"
          >
            Ver todo
          </Link>
        </div>
        <div className="mt-5">
          <RejillaProductos productos={videovigilancia.productos.slice(0, 8)} />
        </div>
      </section>
    </>
  );
}
