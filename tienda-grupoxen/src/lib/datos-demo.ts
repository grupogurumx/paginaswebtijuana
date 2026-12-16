import 'server-only';

import type { CategoriaProveedor, ProductoProveedor } from '@/lib/syscom';

/**
 * Catálogo de muestra para revisar el sitio sin credenciales del proveedor.
 * Solo se usa cuando MODO_DEMO=true y nunca cuando hay credenciales.
 */
export const productosDemo: ProductoProveedor[] = [
  {
    producto_id: '244936',
    modelo: 'DS-2CD1347G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 4 Megapixel, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE',
    img_portada: '/placeholder.svg',
    imagenes: ['/placeholder.svg', '/placeholder-2.svg'],
    total_existencia: 120,
    descripcion:
      '<p>Cámara turret con imagen a color las 24 horas, detección de personas y vehículos, y ranura microSD.</p>',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Lente fijo 2.8 mm',
      'IR 30 m y luz blanca 30 m',
      'WDR 120 dB',
    ],
    categorias: [
      { id: '22', nombre: 'Videovigilancia' },
      { id: '1587', nombre: 'Cámaras IP' },
    ],
    precios: { precio_lista: 120.5, precio_especial: 99.9, precio_descuento: 98.97 },
    unidad_de_medida: 'Pieza',
  },
  {
    producto_id: '257384',
    modelo: 'DS-2CD3347G3-LISUY/SL',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 4 Megapixel con estrobo y sirena de 110 dB, audio de 2 vías, alarmas I/O, IP67, PoE+',
    img_portada: '/placeholder.svg',
    imagenes: ['/placeholder.svg', '/placeholder-2.svg'],
    total_existencia: 2,
    descripcion: '<p>Disuasión activa: luz estroboscópica y sirena al detectar intrusos.</p>',
    caracteristicas: ['Estrobo y sirena 110 dB', 'Audio de 2 vías', 'Alarmas I/O'],
    categorias: [{ id: '22', nombre: 'Videovigilancia' }],
    precios: { precio_lista: 430, precio_especial: 400, precio_descuento: 393.12 },
    unidad_de_medida: 'Pieza',
  },
  {
    producto_id: '140322',
    modelo: 'UAP-AC-LITE',
    marca: 'UBIQUITI',
    titulo: 'Punto de acceso UniFi Wi-Fi 5 doble banda, 1317 Mbps, PoE pasivo',
    img_portada: '/placeholder.svg',
    imagenes: ['/placeholder.svg', '/placeholder-2.svg'],
    total_existencia: 45,
    descripcion: '<p>Punto de acceso para interiores, administrable desde el controlador UniFi.</p>',
    caracteristicas: ['Wi-Fi 5 doble banda', 'Hasta 1317 Mbps', 'PoE pasivo 24 V'],
    categorias: [{ id: '30', nombre: 'Redes y Telecomunicaciones' }],
    precios: { precio_lista: 99, precio_especial: 92, precio_descuento: 89.5 },
    unidad_de_medida: 'Pieza',
  },
  {
    producto_id: '183344',
    modelo: 'NVR-DS-7608NXI',
    marca: 'HIKVISION',
    titulo: 'NVR de 8 canales AcuSense, 1 bahía de disco duro, salida HDMI 4K',
    img_portada: '/placeholder.svg',
    imagenes: ['/placeholder.svg', '/placeholder-2.svg'],
    total_existencia: 0,
    descripcion: '<p>Grabador de video en red para hasta 8 cámaras IP.</p>',
    caracteristicas: ['8 canales IP', 'Salida HDMI 4K', 'Reconocimiento facial'],
    categorias: [{ id: '22', nombre: 'Videovigilancia' }],
    precios: { precio_lista: 230, precio_especial: 215, precio_descuento: 210 },
    unidad_de_medida: 'Pieza',
  },
];

export const categoriasDemo: CategoriaProveedor[] = [
  {
    id: '22',
    nombre: 'Videovigilancia',
    subcategorias: [
      { id: '1587', nombre: 'Cámaras IP y NVRs' },
      { id: '1588', nombre: 'Cámaras analógicas y DVRs' },
      { id: '1589', nombre: 'Almacenamiento' },
    ],
  },
  {
    id: '30',
    nombre: 'Redes y Telecomunicaciones',
    subcategorias: [
      { id: '1601', nombre: 'Enlaces inalámbricos' },
      { id: '1602', nombre: 'Switches' },
    ],
  },
  {
    id: '32',
    nombre: 'Control de Acceso',
    subcategorias: [{ id: '1610', nombre: 'Biométricos' }],
  },
  { id: '26', nombre: 'Energía', subcategorias: [{ id: '1620', nombre: 'Nobreaks' }] },
];
