# Tienda Grupo Xen

Tienda en línea con la marca **Grupo Xen** (www.grupoxen.com) sobre el catálogo de
SYSCOM: productos, fotos, descripciones, precios y existencias, con precio final en
pesos y pago en línea.

Es una aplicación Next.js independiente del sitio estático que vive en la raíz de este
repositorio: se despliega por su cuenta y no toca el despliegue de Cloudflare Pages.

## Cómo funciona

```
Navegador  →  Next.js (servidor)  →  API REST de SYSCOM v1
                     ↓
            margen + IVA + tipo de cambio
                     ↓
            precio final en MXN
```

- **Las credenciales nunca salen del servidor.** El navegador jamás ve el token ni la
  URL del proveedor: solo recibe productos ya normalizados con la marca propia
  (`src/lib/catalogo.ts`). El carrito manda únicamente IDs y cantidades, y el servidor
  vuelve a cotizar antes de cobrar (`src/lib/pedido.ts`).
- **Precios.** `precio del proveedor (USD) → +25% de margen → piso MAP → tipo de cambio
  → +8% de IVA → redondeo al peso`. Todo configurable en `src/config/tienda.ts` o por
  variables de entorno.
- **Tipo de cambio.** Por omisión el que publica el propio proveedor
  (`/api/v1/tipocambio`), con un colchón del 2% por volatilidad. También acepta el FIX
  de Banxico o un valor fijo.
- **MAP.** El Acuerdo de Uso del API sujeta varias marcas a un precio mínimo anunciado.
  Con `RESPETAR_MAP=true` el sitio nunca publica por debajo de ese piso aunque el margen
  configurado dé un número menor.
- **Existencias.** El listado se cachea 30 minutos; la ficha, 10; el carrito y el
  checkout consultan la existencia en vivo.

## Correr en local

```bash
cd tienda-grupoxen
npm install
cp .env.example .env.local   # pon aquí tus credenciales
npm run dev                  # http://localhost:3000
```

Sin credenciales el sitio arranca en **modo demostración** con cuatro productos de
muestra, para revisar diseño y flujo sin tocar el API.

## Variables de entorno

Están documentadas una por una en `.env.example`. Las indispensables para producción:

| Variable | Para qué |
| --- | --- |
| `SYSCOM_CLIENT_ID` / `SYSCOM_CLIENT_SECRET` | Credenciales OAuth2 del API (el sitio renueva el token solo) |
| `MARGEN_BASE` | Margen sobre el precio de proveedor (`0.25` = 25%) |
| `TASA_IVA` | IVA aplicado (`0.08` = 8%, región fronteriza) |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Pago con tarjeta |
| `MERCADOPAGO_ACCESS_TOKEN` | Pago con OXXO y SPEI |
| `NEXT_PUBLIC_URL_SITIO` | URL pública, usada en los retornos de pago |

**Ninguna de estas variables se escribe en el repositorio.** Van en Vercel →
Settings → Environment Variables, o en un `.env.local` que ya está en `.gitignore`.

## Desplegar en Vercel

1. Importa el repositorio en Vercel y pon `tienda-grupoxen` como *Root Directory*.
2. Captura las variables de entorno (`.env.example` tiene la lista).
3. Apunta `www.grupoxen.com` al proyecto desde Vercel → Domains.
4. En Stripe, registra el webhook `https://www.grupoxen.com/api/webhooks/stripe` con el
   evento `checkout.session.completed` y copia el secreto en `STRIPE_WEBHOOK_SECRET`.
5. En Mercado Pago, el webhook es `https://www.grupoxen.com/api/webhooks/mercadopago`.

## Estructura

```
src/config/tienda.ts     Marca, márgenes, IVA, envío, secciones de portada
src/lib/syscom.ts        Cliente del API del proveedor (solo servidor)
src/lib/precios.ts       Margen, MAP, tipo de cambio, IVA, redondeo
src/lib/catalogo.ts      Producto del proveedor → producto de la tienda
src/lib/tienda.ts        Lo que consumen las páginas (y el modo demostración)
src/lib/pedido.ts        Recotización del carrito del lado servidor
src/app/                 Portada, catálogo, categoría, búsqueda, ficha, carrito, legales
src/app/api/             Cotización, checkout (Stripe y Mercado Pago) y webhooks
```

## Pendientes conocidos

- **Permiso de SYSCOM.** El uso de sus fotos y descripciones en un sitio propio debe
  estar autorizado para la cuenta de distribuidor. El Acuerdo de Uso además pide que sus
  marcas (HIKVISION entre ellas) aparezcan destacadas en la portada —ya está— y prohíbe
  alimentar comparadores masivos de precios.
- **Surtido automático.** Hoy el pago se cobra y se registra; generar la orden de compra
  con el proveedor (`POST /api/v1/carrito/generar`) queda para la siguiente fase.
- **Identidad visual.** Colores y tipografía son un punto de partida; falta el logotipo
  real y la paleta oficial de Grupo Xen.
- **Textos legales.** Envíos, devoluciones, privacidad y términos son borradores que
  necesitan revisión legal y los datos fiscales de la empresa.
