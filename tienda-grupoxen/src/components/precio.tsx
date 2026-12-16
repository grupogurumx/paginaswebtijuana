import { IVA } from '@/config/tienda';
import { formatearPrecio } from '@/lib/precios';

export function Precio({
  total,
  moneda,
  tamano = 'md',
}: {
  total: number;
  moneda: 'MXN' | 'USD';
  tamano?: 'sm' | 'md' | 'lg';
}) {
  const clases = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-3xl',
  }[tamano];

  return (
    <div>
      <p className={`font-bold text-slate-900 ${clases}`}>
        {formatearPrecio(total, moneda)}
      </p>
      <p className="text-xs text-slate-500">
        IVA {Math.round(IVA * 100)}% incluido · {moneda}
      </p>
    </div>
  );
}
