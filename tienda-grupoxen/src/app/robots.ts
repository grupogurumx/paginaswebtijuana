import type { MetadataRoute } from 'next';

import { marca } from '@/config/tienda';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // El Acuerdo de Uso del API prohíbe alimentar comparadores masivos de
        // precios: no se exponen rutas de datos ni el carrito a los rastreadores.
        disallow: ['/api/', '/carrito', '/checkout'],
      },
    ],
    sitemap: `${marca.url}/sitemap.xml`,
  };
}
