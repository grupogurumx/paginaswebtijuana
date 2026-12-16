import Link from 'next/link';

import { marca } from '@/config/tienda';

export function Pie() {
  const anio = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="contenedor grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-black text-marca-700">{marca.nombre}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {marca.descripcion}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Tienda</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link href="/catalogo" className="hover:text-marca-700">
                Catálogo completo
              </Link>
            </li>
            <li>
              <Link href="/carrito" className="hover:text-marca-700">
                Mi carrito
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Legales</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link href="/envios" className="hover:text-marca-700">
                Envíos y entregas
              </Link>
            </li>
            <li>
              <Link href="/devoluciones" className="hover:text-marca-700">
                Garantías y devoluciones
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-marca-700">
                Aviso de privacidad
              </Link>
            </li>
            <li>
              <Link href="/terminos" className="hover:text-marca-700">
                Términos y condiciones
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <a href={`mailto:${marca.correoVentas}`} className="hover:text-marca-700">
                {marca.correoVentas}
              </a>
            </li>
            {marca.telefono && (
              <li>
                <a href={`tel:${marca.telefono}`} className="hover:text-marca-700">
                  {marca.telefono}
                </a>
              </li>
            )}
            {marca.whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${marca.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-marca-700"
                >
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="contenedor py-5 text-xs text-slate-500">
          © {anio} {marca.nombre}. Precios en pesos mexicanos con IVA incluido. Las
          imágenes y especificaciones son de referencia y pueden cambiar sin previo
          aviso.
        </div>
      </div>
    </footer>
  );
}
