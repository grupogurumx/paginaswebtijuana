'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="contenedor py-24 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Algo falló de nuestro lado</h1>
      <p className="mt-3 text-sm text-slate-600">
        No pudimos cargar esta sección. Vuelve a intentarlo en unos segundos.
      </p>
      <button type="button" className="boton-primario mt-8" onClick={reset}>
        Reintentar
      </button>
    </div>
  );
}
