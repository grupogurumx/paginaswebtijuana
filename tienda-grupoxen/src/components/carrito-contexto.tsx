'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ArticuloCarrito = {
  id: string;
  sku: string;
  titulo: string;
  imagen: string | null;
  /** Precio con IVA al momento de agregarlo; el servidor lo vuelve a calcular. */
  precio: number;
  cantidad: number;
};

type Contexto = {
  articulos: ArticuloCarrito[];
  piezas: number;
  total: number;
  listo: boolean;
  agregar: (articulo: Omit<ArticuloCarrito, 'cantidad'>, cantidad?: number) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
};

const CarritoContexto = createContext<Contexto | null>(null);
const LLAVE = 'xen.carrito.v1';

export function ProveedorCarrito({ children }: { children: ReactNode }) {
  const [articulos, setArticulos] = useState<ArticuloCarrito[]>([]);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    try {
      const guardado = window.localStorage.getItem(LLAVE);
      if (guardado) setArticulos(JSON.parse(guardado) as ArticuloCarrito[]);
    } catch {
      // Carrito ilegible: se empieza vacío.
    }
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo) return;
    window.localStorage.setItem(LLAVE, JSON.stringify(articulos));
  }, [articulos, listo]);

  const agregar: Contexto['agregar'] = useCallback((articulo, cantidad = 1) => {
    setArticulos((previos) => {
      const existente = previos.find((a) => a.id === articulo.id);
      if (existente) {
        return previos.map((a) =>
          a.id === articulo.id ? { ...a, cantidad: a.cantidad + cantidad } : a,
        );
      }
      return [...previos, { ...articulo, cantidad }];
    });
  }, []);

  const cambiarCantidad = useCallback((id: string, cantidad: number) => {
    setArticulos((previos) =>
      cantidad <= 0
        ? previos.filter((a) => a.id !== id)
        : previos.map((a) => (a.id === id ? { ...a, cantidad } : a)),
    );
  }, []);

  const quitar = useCallback((id: string) => {
    setArticulos((previos) => previos.filter((a) => a.id !== id));
  }, []);

  const vaciar = useCallback(() => setArticulos([]), []);

  const valor = useMemo<Contexto>(
    () => ({
      articulos,
      piezas: articulos.reduce((suma, a) => suma + a.cantidad, 0),
      total: articulos.reduce((suma, a) => suma + a.precio * a.cantidad, 0),
      listo,
      agregar,
      cambiarCantidad,
      quitar,
      vaciar,
    }),
    [articulos, listo, agregar, cambiarCantidad, quitar, vaciar],
  );

  return <CarritoContexto.Provider value={valor}>{children}</CarritoContexto.Provider>;
}

export function useCarrito(): Contexto {
  const contexto = useContext(CarritoContexto);
  if (!contexto) {
    throw new Error('useCarrito debe usarse dentro de <ProveedorCarrito>.');
  }
  return contexto;
}
