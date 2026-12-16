import { TarjetaProducto } from '@/components/tarjeta-producto';
import type { Producto } from '@/lib/catalogo';

export function RejillaProductos({
  productos,
  vacio = 'No encontramos productos con esos filtros.',
}: {
  productos: Producto[];
  vacio?: string;
}) {
  if (productos.length === 0) {
    return (
      <div className="tarjeta p-10 text-center text-sm text-slate-500">{vacio}</div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {productos.map((producto) => (
        <TarjetaProducto key={producto.id} producto={producto} />
      ))}
    </div>
  );
}
