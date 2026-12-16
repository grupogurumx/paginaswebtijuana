import Link from 'next/link';

export default function NoEncontrado() {
  return (
    <div className="contenedor py-24 text-center">
      <h1 className="text-2xl font-bold text-slate-900">No encontramos esta página</h1>
      <p className="mt-3 text-sm text-slate-600">
        El producto pudo haber salido del catálogo o la dirección está mal escrita.
      </p>
      <Link href="/catalogo" className="boton-primario mt-8">
        Ir al catálogo
      </Link>
    </div>
  );
}
