import Link from 'next/link';
import { Suspense } from 'react';

import { BotonCarrito } from '@/components/boton-carrito';
import { Buscador } from '@/components/buscador';
import { marca } from '@/config/tienda';

export function Encabezado({
  categorias,
}: {
  categorias: Array<{ id: string; nombre: string }>;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="contenedor flex h-16 items-center gap-4">
        <Link href="/" className="shrink-0 text-lg font-black tracking-tight text-marca-700">
          {marca.nombre}
        </Link>

        <div className="hidden flex-1 md:block">
          <Suspense fallback={null}>
            <Buscador />
          </Suspense>
        </div>

        <nav className="ml-auto flex items-center gap-2">
          <Link
            href="/catalogo"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          >
            Catálogo
          </Link>
          <BotonCarrito />
        </nav>
      </div>

      <div className="border-t border-slate-100 bg-white md:hidden">
        <div className="contenedor py-3">
          <Suspense fallback={null}>
            <Buscador />
          </Suspense>
        </div>
      </div>

      {categorias.length > 0 && (
        <div className="hidden border-t border-slate-100 bg-white lg:block">
          <div className="contenedor flex items-center gap-1 overflow-x-auto py-2">
            {categorias.slice(0, 9).map((categoria) => (
              <Link
                key={categoria.id}
                href={`/categoria/${categoria.id}`}
                className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-marca-700"
              >
                {categoria.nombre}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
