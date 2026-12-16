import 'server-only';

export function urlBase(peticion: Request): string {
  const configurada = process.env.NEXT_PUBLIC_URL_SITIO;
  if (configurada) return configurada.replace(/\/$/, '');
  const url = new URL(peticion.url);
  return `${url.protocol}//${url.host}`;
}

export type DatosCliente = {
  nombre: string;
  correo: string;
  telefono: string;
};

export function validarCliente(cuerpo: unknown): DatosCliente | null {
  if (!cuerpo || typeof cuerpo !== 'object') return null;
  const c = cuerpo as Record<string, unknown>;
  const nombre = String(c.nombre ?? '').trim().slice(0, 120);
  const correo = String(c.correo ?? '').trim().slice(0, 160);
  const telefono = String(c.telefono ?? '').trim().slice(0, 30);
  if (nombre.length < 3) return null;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(correo)) return null;
  return { nombre, correo, telefono };
}
