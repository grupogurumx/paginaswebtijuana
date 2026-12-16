'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const OPCIONES = [
  { valor: 'relevancia', texto: 'Relevancia' },
  { valor: 'precio-asc', texto: 'Precio: menor a mayor' },
  { valor: 'precio-desc', texto: 'Precio: mayor a menor' },
  { valor: 'mas-vendidos', texto: 'Más vendidos' },
];

export function Orden() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600">
      Ordenar por
      <select
        value={params.get('orden') ?? 'relevancia'}
        onChange={(evento) => {
          const nuevos = new URLSearchParams(params.toString());
          nuevos.set('orden', evento.target.value);
          nuevos.delete('pagina');
          router.push(`${pathname}?${nuevos.toString()}`);
        }}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-marca-500 focus:outline-none focus:ring-2 focus:ring-marca-200"
      >
        {OPCIONES.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.texto}
          </option>
        ))}
      </select>
    </label>
  );
}
