'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';

import type { SlidePortada } from '@/lib/tienda';

const SEGUNDOS = 6;

export function Carrusel({ slides }: { slides: SlidePortada[] }) {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = slides.length;

  const ir = useCallback(
    (indice: number) => setActivo(((indice % total) + total) % total),
    [total],
  );

  useEffect(() => {
    if (pausado || total <= 1) return;
    const temporizador = window.setInterval(
      () => setActivo((previo) => (previo + 1) % total),
      SEGUNDOS * 1000,
    );
    return () => window.clearInterval(temporizador);
  }, [pausado, total]);

  if (total === 0) return null;

  return (
    <section
      aria-label="Destacados"
      aria-roledescription="carrusel"
      className="relative overflow-hidden bg-marca-900"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
    >
      <div className="relative aspect-[4/3] sm:aspect-[21/9] lg:aspect-[32/9]">
        {slides.map((slide, indice) => (
          <div
            key={slide.titulo}
            aria-hidden={indice !== activo}
            className={`absolute inset-0 transition-opacity duration-700 ${
              indice === activo ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            {/* Foto del catálogo, a la derecha en pantallas anchas. */}
            {slide.imagen && (
              <div className="absolute inset-y-0 right-0 z-0 flex w-full items-center justify-center p-6 sm:w-1/2 sm:p-10">
                {/* Las fotos del catálogo vienen sobre fondo blanco: se montan
                    en una tarjeta clara para que no se corten contra el azul. */}
                <div className="relative h-full w-full max-w-md overflow-hidden rounded-2xl bg-white/95 shadow-2xl">
                  <Image
                    src={slide.imagen}
                    alt={slide.producto?.titulo ?? slide.titulo}
                    fill
                    sizes="(min-width: 640px) 40vw, 90vw"
                    className="object-contain p-5"
                    priority={indice === 0}
                    unoptimized
                  />
                </div>
              </div>
            )}

            {/* En móvil el velo cubre la foto para que se lea el texto; en pantalla
                ancha solo cubre la mitad izquierda y la foto queda limpia. */}
            <div className="absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-marca-900 via-marca-900/90 to-marca-900/60 sm:w-3/5 sm:to-transparent" />

            <div className="contenedor relative z-10 flex h-full items-center">
              <div className="max-w-xl py-8">
                {slide.etiqueta && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento-400">
                    {slide.etiqueta}
                  </p>
                )}
                <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-4xl">
                  {slide.titulo}
                </h2>
                {slide.texto && (
                  <p className="mt-3 hidden text-sm leading-relaxed text-marca-100 sm:block sm:text-base">
                    {slide.texto}
                  </p>
                )}
                <Link
                  href={slide.enlace}
                  tabIndex={indice === activo ? 0 : -1}
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-marca-800 transition-colors hover:bg-marca-50"
                >
                  {slide.textoEnlace}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => ir(activo - 1)}
            className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-xl text-white ring-1 ring-white/40 backdrop-blur transition-colors hover:bg-white/35 sm:flex"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => ir(activo + 1)}
            className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-xl text-white ring-1 ring-white/40 backdrop-blur transition-colors hover:bg-white/35 sm:flex"
          >
            ›
          </button>

          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {slides.map((slide, indice) => (
              <button
                key={slide.titulo}
                type="button"
                aria-label={`Ir al slide ${indice + 1}`}
                aria-current={indice === activo}
                onClick={() => ir(indice)}
                className={`h-2 rounded-full transition-all ${
                  indice === activo ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
