'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { useCarrito } from '@/components/carrito-contexto';
import { formatearPrecio } from '@/lib/precios';

type Pasarela = 'stripe' | 'mercadopago';

export function VistaCarrito() {
  const { articulos, total, piezas, listo, cambiarCantidad, quitar } = useCarrito();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [enviando, setEnviando] = useState<Pasarela | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function pagar(pasarela: Pasarela) {
    setError(null);
    setEnviando(pasarela);
    try {
      const respuesta = await fetch(`/api/checkout/${pasarela}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articulos: articulos.map((a) => ({ id: a.id, cantidad: a.cantidad })),
          nombre,
          correo,
          telefono,
        }),
      });
      const datos = (await respuesta.json()) as { url?: string; error?: string };
      if (!respuesta.ok || !datos.url) {
        setError(datos.error ?? 'No pudimos iniciar el pago. Intenta de nuevo.');
        setEnviando(null);
        return;
      }
      window.location.href = datos.url;
    } catch {
      setError('No pudimos conectar con la pasarela de pago.');
      setEnviando(null);
    }
  }

  if (!listo) {
    return <p className="mt-6 text-sm text-slate-500">Cargando tu carrito…</p>;
  }

  if (articulos.length === 0) {
    return (
      <div className="tarjeta mt-6 p-10 text-center">
        <p className="text-sm text-slate-600">Tu carrito está vacío.</p>
        <Link href="/catalogo" className="boton-primario mt-5">
          Ver catálogo
        </Link>
      </div>
    );
  }

  const datosListos = nombre.trim().length >= 3 && /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(correo);

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
      <ul className="space-y-4">
        {articulos.map((articulo) => (
          <li key={articulo.id} className="tarjeta flex gap-4 p-4">
            <div className="relative h-24 w-24 shrink-0 bg-white">
              {articulo.imagen ? (
                <Image
                  src={articulo.imagen}
                  alt={articulo.titulo}
                  fill
                  sizes="96px"
                  className="object-contain"
                  unoptimized
                />
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <Link
                href={`/producto/${articulo.id}`}
                className="line-clamp-2 text-sm font-medium text-slate-800 hover:text-marca-700"
              >
                {articulo.titulo}
              </Link>
              <p className="mt-1 font-mono text-xs text-slate-500">{articulo.sku}</p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={articulo.cantidad}
                  onChange={(evento) =>
                    cambiarCantidad(articulo.id, Number(evento.target.value) || 1)
                  }
                  aria-label={`Cantidad de ${articulo.titulo}`}
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => quitar(articulo.id)}
                  className="text-xs font-medium text-slate-500 hover:text-red-600"
                >
                  Quitar
                </button>
              </div>
            </div>

            <p className="shrink-0 text-sm font-bold text-slate-900">
              {formatearPrecio(articulo.precio * articulo.cantidad)}
            </p>
          </li>
        ))}
      </ul>

      <aside className="tarjeta h-fit p-5">
        <h2 className="text-lg font-bold text-slate-900">Resumen</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-600">Productos ({piezas})</dt>
            <dd className="font-medium text-slate-900">{formatearPrecio(total)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-600">Envío</dt>
            <dd className="text-slate-600">Se calcula al pagar</dd>
          </div>
        </dl>

        <p className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-500">
          Precios con IVA incluido. Al continuar confirmamos existencias y el precio
          vigente antes de cobrarte.
        </p>

        <div className="mt-5 space-y-3">
          <input
            type="text"
            placeholder="Nombre o razón social"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(evento) => setCorreo(evento.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
          <input
            type="tel"
            placeholder="Teléfono (opcional)"
            value={telefono}
            onChange={(evento) => setTelefono(evento.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
          />
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <div className="mt-5 space-y-3">
          <button
            type="button"
            className="boton-primario w-full"
            disabled={!datosListos || enviando !== null}
            onClick={() => pagar('stripe')}
          >
            {enviando === 'stripe' ? 'Abriendo pago…' : 'Pagar con tarjeta'}
          </button>
          <button
            type="button"
            className="boton-secundario w-full"
            disabled={!datosListos || enviando !== null}
            onClick={() => pagar('mercadopago')}
          >
            {enviando === 'mercadopago'
              ? 'Abriendo pago…'
              : 'Pagar con Mercado Pago (OXXO / SPEI)'}
          </button>
        </div>

        {!datosListos && (
          <p className="mt-3 text-xs text-slate-500">
            Escribe tu nombre y un correo válido para continuar.
          </p>
        )}
      </aside>
    </div>
  );
}
