import type { Metadata } from 'next';

import './globals.css';

import { ProveedorCarrito } from '@/components/carrito-contexto';
import { Encabezado } from '@/components/encabezado';
import { Pie } from '@/components/pie';
import { marca } from '@/config/tienda';
import { categoriasPrincipales } from '@/lib/tienda';

export const metadata: Metadata = {
  metadataBase: new URL(marca.url),
  title: {
    default: `${marca.nombre} | Videovigilancia, redes y control de acceso`,
    template: `%s | ${marca.nombre}`,
  },
  description: marca.descripcion,
  openGraph: {
    type: 'website',
    siteName: marca.nombre,
    locale: 'es_MX',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categorias = (await categoriasPrincipales())
    .filter((c) => c?.nombre)
    .map((c) => ({ id: String(c.id), nombre: String(c.nombre) }));

  return (
    <html lang="es-MX">
      <body className="flex min-h-screen flex-col">
        <ProveedorCarrito>
          <Encabezado categorias={categorias} />
          <main className="flex-1">{children}</main>
          <Pie />
        </ProveedorCarrito>
      </body>
    </html>
  );
}
