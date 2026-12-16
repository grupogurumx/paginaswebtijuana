import type { Metadata } from 'next';

import { VistaCarrito } from '@/components/vista-carrito';

export const metadata: Metadata = { title: 'Mi carrito' };

export default function Carrito() {
  return (
    <div className="contenedor py-10">
      <h1 className="text-2xl font-bold text-slate-900">Mi carrito</h1>
      <VistaCarrito />
    </div>
  );
}
