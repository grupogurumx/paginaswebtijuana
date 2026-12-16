'use client';

import Image from 'next/image';
import { useState } from 'react';

export function GaleriaProducto({
  imagenes,
  titulo,
}: {
  imagenes: string[];
  titulo: string;
}) {
  const [activa, setActiva] = useState(0);

  if (imagenes.length === 0) {
    return (
      <div className="tarjeta flex aspect-square items-center justify-center text-sm text-slate-400">
        Sin imagen
      </div>
    );
  }

  return (
    <div>
      <div className="tarjeta relative aspect-square bg-white">
        <Image
          src={imagenes[activa]}
          alt={titulo}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain p-8"
          priority
          unoptimized
        />
      </div>

      {imagenes.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {imagenes.slice(0, 10).map((url, indice) => (
            <button
              key={url}
              type="button"
              onClick={() => setActiva(indice)}
              aria-label={`Ver imagen ${indice + 1} de ${titulo}`}
              aria-current={indice === activa}
              className={`relative aspect-square rounded-xl border bg-white transition-colors ${
                indice === activa
                  ? 'border-marca-500 ring-2 ring-marca-200'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <Image
                src={url}
                alt=""
                fill
                sizes="20vw"
                className="object-contain p-2"
                unoptimized
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
