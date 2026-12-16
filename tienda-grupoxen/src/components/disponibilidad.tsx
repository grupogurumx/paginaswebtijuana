export function Disponibilidad({
  existencia,
  texto,
}: {
  existencia: number;
  texto: string;
}) {
  const estilo =
    existencia <= 0
      ? 'bg-slate-100 text-slate-600'
      : existencia <= 2
        ? 'bg-amber-100 text-amber-800'
        : 'bg-emerald-100 text-emerald-800';

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${estilo}`}>
      {texto}
    </span>
  );
}
