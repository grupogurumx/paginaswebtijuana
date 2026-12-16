import Image from 'next/image';
import Link from 'next/link';

import { Disponibilidad } from '@/components/disponibilidad';
import { Precio } from '@/components/precio';
import type { Producto } from '@/lib/catalogo';

export function TarjetaProducto({ producto }: { producto: Producto }) {
  return (
    <article className="tarjeta group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link
        href={`/producto/${producto.id}`}
        className="relative block aspect-square bg-white p-4"
      >
        {producto.imagen ? (
          <Image
            src={producto.imagen}
            alt={producto.titulo}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-4 transition-transform group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            Sin imagen
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 border-t border-slate-100 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-marca-700">
          {producto.marca}
        </p>
        <Link
          href={`/producto/${producto.id}`}
          className="line-clamp-3 text-sm font-medium text-slate-800 hover:text-marca-700"
        >
          {producto.titulo}
        </Link>
        <p className="font-mono text-xs text-slate-500">{producto.sku}</p>
        <div className="mt-auto space-y-2 pt-2">
          <Disponibilidad
            existencia={producto.existencia}
            texto={producto.disponibilidad}
          />
          <Precio total={producto.precio.total} moneda={producto.precio.moneda} />
        </div>
      </div>
    </article>
  );
}
