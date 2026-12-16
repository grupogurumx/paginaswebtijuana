'use client';

import { useState } from 'react';

import { useCarrito } from '@/components/carrito-contexto';

export function AgregarAlCarrito({
  id,
  sku,
  titulo,
  imagen,
  precio,
  existencia,
}: {
  id: string;
  sku: string;
  titulo: string;
  imagen: string | null;
  precio: number;
  existencia: number;
}) {
  const { agregar } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const maximo = existencia > 0 ? existencia : 99;

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div>
        <label
          htmlFor="cantidad"
          className="mb-1 block text-xs font-medium text-slate-600"
        >
          Cantidad
        </label>
        <input
          id="cantidad"
          type="number"
          min={1}
          max={maximo}
          value={cantidad}
          onChange={(evento) =>
            setCantidad(Math.max(1, Math.min(maximo, Number(evento.target.value) || 1)))
          }
          className="w-24 rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200"
        />
      </div>

      <button
        type="button"
        className="boton-primario"
        onClick={() => {
          agregar({ id, sku, titulo, imagen, precio }, cantidad);
          setAgregado(true);
          window.setTimeout(() => setAgregado(false), 2500);
        }}
      >
        {agregado ? 'Agregado ✓' : 'Agregar al carrito'}
      </button>

      {existencia <= 0 && (
        <p className="w-full text-xs text-slate-500">
          Sin existencia inmediata: lo surtimos bajo pedido y te confirmamos el tiempo de
          entrega antes de cobrar.
        </p>
      )}
    </div>
  );
}
