import Link from 'next/link';
import { Suspense } from 'react';

import { Buscador } from '@/components/buscador';
import { RejillaProductos } from '@/components/rejilla-productos';
import { marca, portada } from '@/config/tienda';
import { listarProductos, modoDemo } from '@/lib/tienda';

export const revalidate = 1800;

export default async function Inicio() {
  // El Acuerdo de Uso del API pide que los productos del proveedor —HIKVISION
  // entre ellos— tengan un lugar destacado en la portada.
  const [destacados, videovigilancia] = await Promise.all([
    listarProductos({ marca: portada.marcasDestacadas[0], porPagina: 8, soloConStock: true }),
    listarProductos({ categoria: '22', porPagina: 8, soloConStock: true }),
  ]);

  return (
    <>
      {modoDemo && (
        <div className="bg-amber-50 py-2 text-center text-xs text-amber-900">
          Modo demostración: catálogo de muestra. Configura las credenciales del
          proveedor para ver el catálogo real.
        </div>
      )}

      <section className="bg-marca-900 text-white">
        <div className="contenedor py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marca-200">
            {marca.dominio}
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Equipo de seguridad electrónica y redes, con entrega en todo México
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-marca-100">
            Más de 40 mil productos de las marcas líderes en videovigilancia, control de
            acceso, redes y energía. Precios con IVA incluido y existencias actualizadas.
          </p>
          <div className="mt-8 max-w-2xl rounded-xl bg-white p-2 shadow-lg">
            <Suspense fallback={null}>
              <Buscador />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="contenedor py-12">
        <h2 className="text-xl font-bold text-slate-900">Compra por categoría</h2>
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
            href={`/catalogo?marca=${portada.marcasDestacadas[0]}`}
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
