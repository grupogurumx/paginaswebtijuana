import Link from 'next/link';

export function Paginacion({
  pagina,
  paginas,
  base,
}: {
  pagina: number;
  paginas: number;
  /** Ruta con sus filtros, sin el parámetro de página. Ej: /catalogo?marca=hikvision */
  base: string;
}) {
  if (paginas <= 1) return null;

  const enlace = (n: number) =>
    base.includes('?') ? `${base}&pagina=${n}` : `${base}?pagina=${n}`;

  return (
    <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Paginación">
      {pagina > 1 ? (
        <Link href={enlace(pagina - 1)} className="boton-secundario">
          Anterior
        </Link>
      ) : (
        <span className="boton-secundario pointer-events-none opacity-40">Anterior</span>
      )}

      <span className="text-sm text-slate-600">
        Página {pagina} de {paginas}
      </span>

      {pagina < paginas ? (
        <Link href={enlace(pagina + 1)} className="boton-secundario">
          Siguiente
        </Link>
      ) : (
        <span className="boton-secundario pointer-events-none opacity-40">Siguiente</span>
      )}
    </nav>
  );
}
