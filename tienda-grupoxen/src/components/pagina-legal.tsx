export function PaginaLegal({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="contenedor py-12">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-slate-900">{titulo}</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 [&_h2]:mt-8 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-slate-900 [&_li]:ml-5 [&_li]:list-disc">
          {children}
        </div>
        <p className="mt-10 rounded-lg bg-amber-50 p-4 text-xs text-amber-900">
          Borrador pendiente de revisión legal. Ajusta plazos, domicilio fiscal y datos de
          contacto antes de publicar.
        </p>
      </article>
    </div>
  );
}
