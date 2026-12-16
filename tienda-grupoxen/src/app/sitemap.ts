import type { MetadataRoute } from 'next';

import { marca, portada } from '@/config/tienda';

export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();
  const fijas = ['', '/catalogo', '/envios', '/devoluciones', '/privacidad', '/terminos'];

  return [
    ...fijas.map((ruta) => ({
      url: `${marca.url}${ruta}`,
      lastModified: ahora,
      changeFrequency: 'weekly' as const,
      priority: ruta === '' ? 1 : 0.6,
    })),
    ...portada.categoriasDestacadas.map((categoria) => ({
      url: `${marca.url}/categoria/${categoria.id}`,
      lastModified: ahora,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
  ];
}
