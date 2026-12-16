'use client';

import Link from 'next/link';

import { useCarrito } from '@/components/carrito-contexto';

export function BotonCarrito() {
  const { piezas, listo } = useCarrito();

  return (
    <Link
      href="/carrito"
      className="relative inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
    >
      Carrito
      {listo && piezas > 0 && (
        <span className="inline-flex min-w-[1.5rem] items-center justify-center rounded-full bg-marca-600 px-1.5 text-xs font-bold text-white">
          {piezas}
        </span>
      )}
    </Link>
  );
}
