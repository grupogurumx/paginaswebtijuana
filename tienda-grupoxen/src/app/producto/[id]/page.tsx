import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { AgregarAlCarrito } from '@/components/agregar-al-carrito';
import { Disponibilidad } from '@/components/disponibilidad';
import { Precio } from '@/components/precio';
import { envio, marca } from '@/config/tienda';
import { formatearPrecio } from '@/lib/precios';
import { obtenerProducto } from '@/lib/tienda';

export const revalidate = 600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProducto(id);
  if (!producto) return { title: 'Producto no disponible' };
  return {
    title: producto.titulo,
    description: producto.descripcion.slice(0, 160) || marca.descripcion,
    openGraph: {
      title: producto.titulo,
      images: producto.imagen ? [producto.imagen] : undefined,
    },
  };
}

export default async function FichaProducto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const producto = await obtenerProducto(id);
  if (!producto) notFound();

  return (
    <div className="contenedor py-10">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-marca-700">
          Inicio
        </Link>
        {producto.categorias.slice(0, 2).map((categoria) => (
          <span key={categoria.id} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            <Link href={`/categoria/${categoria.id}`} className="hover:text-marca-700">
              {categoria.nombre}
            </Link>
          </span>
        ))}
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="tarjeta relative aspect-square bg-white">
            {producto.imagen ? (
              <Image
                src={producto.imagen}
                alt={producto.titulo}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain p-8"
                priority
                unoptimized
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                Sin imagen
              </div>
            )}
          </div>

          {producto.imagenes.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3">
              {producto.imagenes.slice(1, 6).map((url) => (
                <div key={url} className="tarjeta relative aspect-square bg-white">
                  <Image
                    src={url}
                    alt={producto.titulo}
                    fill
                    sizes="20vw"
                    className="object-contain p-2"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-marca-700">
            {producto.marca}
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-snug text-slate-900">
            {producto.titulo}
          </h1>
          <p className="mt-2 font-mono text-sm text-slate-500">
            SKU {producto.sku} · Modelo {producto.modelo}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <Precio
              total={producto.precio.total}
              moneda={producto.precio.moneda}
              tamano="lg"
            />
            <Disponibilidad
              existencia={producto.existencia}
              texto={producto.disponibilidad}
            />
          </div>

          <div className="mt-6">
            <AgregarAlCarrito
              id={producto.id}
              sku={producto.sku}
              titulo={producto.titulo}
              imagen={producto.imagen}
              precio={producto.precio.total}
              existencia={producto.existencia}
            />
          </div>

          <ul className="mt-6 space-y-1.5 text-sm text-slate-600">
            <li>
              Envío a todo México ·{' '}
              {envio.gratisDesde > 0
                ? `gratis en compras desde ${formatearPrecio(envio.gratisDesde)}`
                : `desde ${formatearPrecio(envio.costoFijo)}`}
            </li>
            <li>Facturación electrónica disponible</li>
            <li>Garantía directa con el fabricante</li>
          </ul>

          {producto.caracteristicas.length > 0 && (
            <div className="mt-8">
              <h2 className="text-sm font-semibold text-slate-900">
                Características principales
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
                {producto.caracteristicas.slice(0, 12).map((caracteristica) => (
                  <li key={caracteristica}>{caracteristica}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {producto.descripcion && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-lg font-bold text-slate-900">Descripción</h2>
          <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {producto.descripcion}
          </div>
        </section>
      )}

      {producto.documentos.length > 0 && (
        <section className="mt-10 max-w-3xl">
          <h2 className="text-lg font-bold text-slate-900">Documentos</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {producto.documentos.map((documento) => (
              <li key={documento.url}>
                <a
                  href={documento.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-marca-700 hover:text-marca-900"
                >
                  {documento.nombre}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
