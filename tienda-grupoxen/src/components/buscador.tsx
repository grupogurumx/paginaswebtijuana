'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export function Buscador({ className = '' }: { className?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [texto, setTexto] = useState(params.get('q') ?? '');

  return (
    <form
      role="search"
      className={`flex w-full items-center gap-2 ${className}`}
      onSubmit={(evento) => {
        evento.preventDefault();
        const limpio = texto.trim();
        if (limpio.length < 2) return;
        router.push(`/buscar?q=${encodeURIComponent(limpio)}`);
      }}
    >
      <label htmlFor="buscar" className="sr-only">
        Buscar productos
      </label>
      <input
        id="buscar"
        name="q"
        type="search"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Busca por modelo, marca o lo que necesitas resolver"
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200"
      />
      <button type="submit" className="boton-primario shrink-0">
        Buscar
      </button>
    </form>
  );
}
