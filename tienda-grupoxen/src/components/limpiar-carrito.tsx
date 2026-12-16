'use client';

import { useEffect } from 'react';

import { useCarrito } from '@/components/carrito-contexto';

/** Vacía el carrito al llegar a la página de agradecimiento. */
export function LimpiarCarrito() {
  const { vaciar } = useCarrito();

  useEffect(() => {
    vaciar();
  }, [vaciar]);

  return null;
}
