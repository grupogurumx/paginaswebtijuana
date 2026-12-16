/**
 * Instantánea del catálogo del proveedor.
 *
 * Se usa mientras la tienda no tiene credenciales del API de distribuidores.
 * Los precios son el costo en USD sin IVA; la tienda les aplica margen, tipo de
 * cambio e IVA igual que con el catálogo en vivo. Las existencias son del día en
 * que se tomó la instantánea, por eso la ficha de producto las presenta como
 * referencia y el checkout vuelve a cotizar.
 */

export type RegistroCatalogo = {
  /** Identificador del producto en el catálogo del proveedor. */
  id: string;
  modelo: string;
  marca: string;
  titulo: string;
  imagen: string;
  existencia: number;
  /** Costo en dólares, sin IVA. */
  precioUsd: number;
  descripcion: string;
  caracteristicas: string[];
  /** Nombres de categoría; el id se deriva del nombre. */
  categorias: string[];
};

/** Fecha de la instantánea, en ISO. */
export const tomadoEl = '2026-12-16';

export const catalogoSyscom: RegistroCatalogo[] = [
  {
    id: '244935',
    modelo: 'DS-2CD1327G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 2 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, dWDR, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244935/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 65.12,
    descripcion:
      'ColorVu 3.0 captura imagen a color las 24 horas gracias al lente de gran apertura f/1.0 y un sensor de alto rendimiento, que recogen mucha más luz en entornos casi a oscuras. Motion Detection 3.0 distingue personas, vehículos y objetos para evitar falsas alarmas.',
    caracteristicas: [
      'Resolución 2 MP Full HD (1920 x 1080)',
      'Iluminación mínima 0.0005 lux @ F1.0',
      'Dual Light: IR + luz blanca inteligente',
      'Almacenamiento microSD hasta 512 GB',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244936',
    modelo: 'DS-2CD1347G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 4 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244936/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 98.97,
    descripcion:
      'Cámara turret de 4 MP con imagen a color las 24 horas. El lente de 2.8 mm abre 101.5° y el WDR de 120 dB resuelve los contraluces. Motion Detection 3.0 filtra personas y vehículos.',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Lente fijo 2.8 mm con FOV 101.5°',
      'IR EXIR 30 m + luz blanca 30 m',
      'WDR 120 dB y micro SD hasta 512 GB',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '246339',
    modelo: 'DS-2CD1367G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 6 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/246339/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 102.77,
    descripcion:
      'Turret de 6 MP (3200 x 1800) con iluminación mínima de 0.0005 lux y 0 lux con luz blanca. Compresión H.265+ y compatibilidad con la plataforma Hik-Connect.',
    caracteristicas: [
      'Resolución 6 MP (3200 x 1800)',
      'Dual Light: IR 30 m + luz blanca 30 m',
      'Motion Detection 3.0 por IA',
      'WDR 120 dB para contraluces extremos',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244927',
    modelo: 'DS-2CD1027G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 2 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244927/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 67.14,
    descripcion:
      'Bala de 2 MP con ColorVu 3.0 y Motion Detection 3.0. Lente de 2.8 mm con ángulo de visión de 115° y compresión H.265+ para reducir el ancho de banda.',
    caracteristicas: [
      'Resolución 2 MP (1920 x 1080)',
      'Lente 2.8 mm con ángulo de 115°',
      'Luz blanca e IR hasta 30 metros',
      'Detección de humanos y vehículos',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244928',
    modelo: 'DS-2CD1047G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 4 Megapixel ColorVu 3.0, lente 2.8 mm, Dual Light 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244928/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 99.89,
    descripcion:
      'Bala de 4 MP con Dual Light, micro SD hasta 512 GB y WDR de 120 dB. Iluminación mínima a color de 0.0005 lux.',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Dual Light: IR y luz blanca 30 m',
      'Micro SD hasta 512 GB',
      'WDR 120 dB',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '205721',
    modelo: 'DS-2CD2387G2P-LSU/SL(C)',
    marca: 'HIKVISION',
    titulo:
      'Turret IP panorámica 8 Megapixel, 2 lentes de 4 mm (180°), imagen a color 24/7, PoE, WDR 130 dB, IP67, AcuSense, luz estroboscópica y alarma audible',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/205721/portada_0S160.PNG',
    existencia: 394,
    precioUsd: 259.87,
    descripcion:
      'Protección activa con dos lentes de 4 mm que cubren 180° en 8 MP (5120 x 1440). 30 metros de luz blanca y AcuSense para detectar personas y vehículos.',
    caracteristicas: [
      'Resolución 8 MP (5120 x 1440)',
      'Lente dual 4 mm con ángulo de 180°',
      'WDR 130 dB',
      'Luz estroboscópica y alarma audible',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Fisheye y Hemisféricas'],
  },
  {
    id: '244938',
    modelo: 'DS-2CD1T27G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 2 Megapixel ColorVu 3.0, lente 4 mm, 50 m IR + 50 m luz blanca, micrófono integrado, exterior IP67, dWDR, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244938/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 73.85,
    descripcion:
      'Bala de largo alcance: 50 metros de IR y 50 de luz blanca con lente de 4 mm. ColorVu 3.0 mantiene el color de noche y Motion Detection 3.0 filtra personas y vehículos.',
    caracteristicas: [
      'Resolución 2 MP Full HD',
      'Dual Light: IR 50 m + luz blanca 50 m',
      'Iluminación mínima 0.0005 lux @ F1.0',
      'Compresión H.265+',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '246332',
    modelo: 'DS-2CD1067G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 6 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/246332/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 100.85,
    descripcion:
      'Bala de 6 MP (3200 x 1800) con lente de 2.8 mm y ángulo de 115°. Dual Light de 30 metros y WDR de 120 dB para escenas de alto contraste.',
    caracteristicas: [
      'Resolución 6 MP (3200 x 1800)',
      'Lente 2.8 mm con ángulo de 115°',
      'Dual Light: IR + luz blanca 30 m',
      'Soporta micro SD hasta 512 GB',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244929',
    modelo: 'DS-2CD1127G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Domo IP 2 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, IK08, dWDR, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244929/portada_0S160.PNG',
    existencia: 168,
    precioUsd: 71.12,
    descripcion:
      'Domo antivandálico IK08 de 2 MP con 30 metros de luz blanca y compresión H.265+. Detecta personas y vehículos para reducir falsas alarmas.',
    caracteristicas: [
      'Resolución 2 MP Full HD',
      'Lente 2.8 mm con ángulo de 106°',
      'Luz blanca hasta 30 metros',
      'Carcasa antivandálica IK08',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244932',
    modelo: 'DS-2CD1147G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Domo IP 4 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, IK08, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244932/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 102.77,
    descripcion:
      'Domo de 4 MP con Dual Light de 30 metros, WDR de 120 dB y Motion Detection 3.0. Soporta microSD de hasta 512 GB.',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Iluminación mínima 0.0005 lux',
      'Dual Light hasta 30 metros',
      'Carcasa IP67 e IK08',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244941',
    modelo: 'DS-2CD1T67G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 6 Megapixel ColorVu 3.0, lente 4 mm, 50 m IR + 50 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244941/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 112.14,
    descripcion:
      'Bala de 6 MP para exteriores exigentes: Dual Light de 50 metros y operación de -30 °C a 60 °C. La luz blanca se activa por movimiento.',
    caracteristicas: [
      'Resolución 6 MP (3200 x 1800)',
      'IR y luz blanca de 50 metros',
      'Operación exterior IP67, -30 a 60 °C',
      'Compresión H.265+',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '249955',
    modelo: 'DS-2CD1T47G3-LIUF/LSRB',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 4 Megapixel ColorVu 3.0 + SoundMax, lente 4 mm, Dual Light 50 m, bocina y micrófono integrados, luz estroboscópica rojo-azul, IP67, WDR 120 dB, PoE',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/249955/portada_0S160.PNG',
    existencia: 214,
    precioUsd: 125.46,
    descripcion:
      'Disuasión activa: bocina SoundMax de alto alcance, micrófono de alta sensibilidad y luz estroboscópica roja y azul. El audio viaja por el mismo cable de red.',
    caracteristicas: [
      'Bocina SoundMax de mayor alcance',
      'Luz estroboscópica roja y azul',
      'ColorVu 3.0: color las 24 horas',
      'Dual Light: IR 50 m + luz blanca 50 m',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244940',
    modelo: 'DS-2CD1T47G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Bala IP 4 Megapixel ColorVu 3.0, lente 4 mm, 50 m IR + 50 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244940/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 107.39,
    descripcion:
      'Bala de 4 MP con Dual Light de 50 metros y WDR de 120 dB. Alimentación por PoE y detección inteligente de personas y vehículos.',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Dual Light: IR 50 m + luz blanca 50 m',
      'WDR 120 dB',
      'Alimentación PoE',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '218943',
    modelo: 'XD-14CSL',
    marca: 'EPCOM',
    titulo:
      'Domo IP 4 Megapixel, lente 2.8 mm, imagen a color, detección de personas y vehículos, PoE, H.265+, IP67, IK08, WDR 120 dB',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/218943/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 68.29,
    descripcion:
      'Domo de 4 MP con día/noche real por filtro ICR, 30 metros de luz blanca y compresión H.265+ para reducir el consumo de ancho de banda y almacenamiento.',
    caracteristicas: [
      'Sensor 4 MP (2560 x 1440)',
      'Lente 2.8 mm con ángulo de 96°',
      'Luz blanca de 30 metros',
      'Compresión H.265+',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244933',
    modelo: 'DS-2CD1167G3-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Domo IP 6 Megapixel ColorVu 3.0, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, IK08, dWDR, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244933/portada_0S160.PNG',
    existencia: 139,
    precioUsd: 109.17,
    descripcion:
      'Domo de 6 MP con Dual Light automática de 30 metros y Motion Detection 3.0. Carcasa IP67 e IK08 resistente a intemperie y golpes.',
    caracteristicas: [
      'Resolución 6 MP (3200 x 1800)',
      'Dual Light automática de 30 m',
      'Detección de humanos y vehículos',
      'Carcasa IP67 e IK08',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '209195',
    modelo: 'KIPCV2M/4T',
    marca: 'HIKVISION',
    titulo:
      'Kit IP 1080p: NVR de 4 canales con 4 puertos PoE y 4 cámaras IP turret con micrófono integrado, imagen a color e IA',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/209195/portada_0S160.PNG',
    existencia: 207,
    precioUsd: 304.66,
    descripcion:
      'Sistema completo de 4 cámaras de 2 MP con grabador de 4 canales PoE+, 36 W totales y soporte para un disco de hasta 6 TB. Acceso móvil iOS y Android por P2P.',
    caracteristicas: [
      '4 puertos PoE+ con 36 W totales',
      'Cámaras de 2 MP (1920 x 1080)',
      '20 metros de luz blanca',
      'Compresión H.265+ y WDR 120 dB',
    ],
    categorias: ['Videovigilancia', 'Kits- Sistemas Completos', 'IP Megapixel'],
  },
  {
    id: '228726',
    modelo: 'DS-2CD1347G2H-LIUF',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 4 Megapixel Dual Light, lente 2.8 mm, 30 m IR + 30 m luz blanca, micrófono integrado, exterior IP67, WDR 120 dB, PoE, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE-V2/228726/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 91.17,
    descripcion:
      'Turret de 4 MP con lente de 2.8 mm y FOV horizontal de 96°, IR EXIR y luz blanca de 30 metros, WDR de 120 dB y detección de personas y vehículos.',
    caracteristicas: [
      'Resolución 4 MP (2560 x 1440)',
      'Lente 2.8 mm con FOV 96°',
      'IR EXIR y luz blanca de 30 m',
      'Diseño exterior IP67 con PoE',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '189986',
    modelo: 'DS-2CD2347G2-LU',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 4 Megapixel, imagen a color 24/7, lente 4 mm, luz blanca 30 m, WDR 130 dB, exterior IP67, micrófono integrado, captura facial, micro SD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/HIKVISION/DS2CD2347G2LU/DS2CD2347G2LU-g.PNG',
    existencia: 0,
    precioUsd: 136.97,
    descripcion:
      'Turret con sensor de 4 MP (2688 x 1520), WDR de 130 dB y videoanalíticos que filtran falsas alarmas distinguiendo personas y vehículos.',
    caracteristicas: [
      'Imagen a color 24/7 con luz blanca',
      'Sensor 4 MP (2688 x 1520)',
      'WDR 130 dB',
      'Exterior IP67, -30 a 60 °C',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '220947',
    modelo: 'DS-2CD2387G2H-LIU',
    marca: 'HIKVISION',
    titulo:
      'Turret IP 8 Megapixel Dual Light, lente 2.8 mm, 40 m IR + 40 m luz blanca, micrófono integrado, exterior IP67, WDR 130 dB, videoanalíticos y captura facial',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/HIKVISION/DS2CD2387G2HLIU/DS2CD2387G2HLIU-g.PNG',
    existencia: 0,
    precioUsd: 243.3,
    descripcion:
      'Turret de 8 MP (3840 x 2160) con 40 metros de IR y de luz blanca, WDR de 130 dB y detección de cruce de línea e intrusión.',
    caracteristicas: [
      'Resolución 8 MP (3840 x 2160)',
      'Lente 2.8 mm con apertura de 108°',
      '40 m de IR + 40 m de luz blanca',
      'WDR 130 dB',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs'],
  },
  {
    id: '239332',
    modelo: 'DS-2CD2387G2P-LSU/SL(C)/BLACK',
    marca: 'HIKVISION',
    titulo:
      'Turret IP panorámica 8 Megapixel en negro, 2 lentes de 4 mm (180°), imagen a color 24/7, PoE, WDR 130 dB, IP67, AcuSense, estrobo y alarma audible',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE-HIK/239332/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 284.03,
    descripcion:
      'Versión en negro de la turret panorámica de 8 MP con dos lentes de 4 mm que cubren 180°, 30 metros de luz blanca y detección AcuSense.',
    caracteristicas: [
      'Resolución 8 MP (5120 x 1440)',
      'Lente dual 4 mm (180°)',
      'MicroSD hasta 512 GB',
      'Protección IP67',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'Domo / Eyeball / Turret'],
  },
  {
    id: '244969',
    modelo: 'DS-7608NI-Q1/8P(E)',
    marca: 'HIKVISION',
    titulo:
      'NVR 8 Megapixel (4K), 8 canales IP, 8 puertos PoE+, 1 bahía de disco duro, salida de video en 4K, PoE en modo extendido hasta 300 metros',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/244969/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 156.88,
    descripcion:
      'Grabador de 8 canales que con el firmware más reciente libera dos canales adicionales. Graba 4K en los 8 puertos PoE+ y alcanza 300 metros con un solo cable de red.',
    caracteristicas: [
      'Hasta 10 canales de video con el firmware nuevo',
      '8 puertos PoE+ para cámaras IP',
      'Grabación 4K (8 MP) a 30 IPS',
      'H.265+ reduce hasta 80 % el almacenamiento',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '226821',
    modelo: 'DS-E08NI-Q1/8P/1T',
    marca: 'HIKVISION',
    titulo:
      'NVR con eSSD de 1 TB, 4 Megapixel, 8 canales IP, 8 puertos PoE+, detección de personas y vehículos, diseño compacto y silencioso',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/226821/portada_0S160.PNG',
    existencia: 158,
    precioUsd: 233.41,
    descripcion:
      'Grabador con almacenamiento de estado sólido integrado de 1 TB: sin disco mecánico, sin vibraciones y sin ventilador. 58 W totales en sus puertos PoE+.',
    caracteristicas: [
      '8 puertos PoE+ con 58 W totales',
      'eSSD integrado de 1 TB',
      'Detección de humanos y vehículos',
      'Diseño compacto sin ventilador',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '228192',
    modelo: 'ARN-810S',
    marca: 'HANWHA VISION',
    titulo: 'NVR 8 canales hasta 8 MP, H.265, 8 puertos PoE plug and play, salida HDMI 4K',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/228192/portada_0S160.PNG',
    existencia: 25,
    precioUsd: 325.63,
    descripcion:
      'Grabador de 8 canales con switch PoE integrado, compresión H.265 y throughput de grabación de 60 Mbps. Soporta un disco de hasta 6 TB y acceso móvil iOS y Android.',
    caracteristicas: [
      'Soporta 8 cámaras de hasta 8 MP',
      'Switch PoE integrado de 8 puertos',
      'Throughput de grabación de 60 Mbps',
      'Salida HDMI 4K',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '241745',
    modelo: 'ARN-810S-4TB',
    marca: 'HANWHA VISION',
    titulo: 'NVR 8 canales hasta 8 MP, H.265, 8 puertos PoE, incluye disco de 4 TB, NDAA',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/241745/portada_0S160.PNG',
    existencia: 34,
    precioUsd: 817.15,
    descripcion:
      'Grabador de 8 canales que ya incluye un disco de 4 TB para grabación. 8 puertos PoE 802.3af con 65 W máximos y salida HDMI en 4K.',
    caracteristicas: [
      'Incluye disco de 4 TB',
      '8 puertos PoE con 65 W máximos',
      'Throughput de grabación de 60 Mbps',
      'Cumple NDAA',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '223657',
    modelo: 'DR-2508P/A',
    marca: 'IDIS',
    titulo: 'NVR 4K, 8 canales IP, 8 puertos PoE, códec inteligente, incluye disco de 2 TB',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/223657/portada_0S160.PNG',
    existencia: 4,
    precioUsd: 638.53,
    descripcion:
      'Grabador de 8 canales hasta 4K con dos bahías internas de hasta 10 TB cada una y soporte eSATA, para un total de 52 TB. Procesa hasta 140 Mbps y 240 IPS en UHD.',
    caracteristicas: [
      'Hasta 4K en 8 canales',
      'Dos discos internos de hasta 10 TB',
      'Hasta 52 TB de almacenamiento total',
      'Audio bidireccional y salida HDMI 4K',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs'],
  },
  {
    id: '222159',
    modelo: 'HN35160200',
    marca: 'HONEYWELL',
    titulo:
      'NVR 4K (8 MP), 16 canales IP, 16 puertos PoE+, P2P, H.265 Smart Codec, 2 bahías de disco duro, ONVIF, NDAA',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/222159/portada_0S160.PNG',
    existencia: 20,
    precioUsd: 760.39,
    descripcion:
      'Grabador de 16 canales con PoE+ integrado, hasta 130 W totales y dos bahías para discos de 10 TB. Conexión P2P sin abrir puertos ni IP pública fija.',
    caracteristicas: [
      'Grabación 4K en 16 canales',
      '16 puertos PoE+ con 130 W totales',
      'Hasta 20 TB en dos bahías',
      'Cumple NDAA y ONVIF perfil S',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '228797',
    modelo: 'HN35320400',
    marca: 'HONEYWELL',
    titulo:
      'NVR 4K (8 MP), 32 canales IP, 16 puertos PoE+ (140 W), P2P, H.265 Smart Codec, 4 bahías de disco duro, ONVIF, NDAA',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/228797/portada_0S160.PNG',
    existencia: 7,
    precioUsd: 1832.09,
    descripcion:
      'Grabador de 32 canales en 4K con 320 Mbps de throughput y cuatro bahías SATA de hasta 40 TB con RAID 1, 5 y 6. Incluye corrección de fisheye y cifrado TPM.',
    caracteristicas: [
      '32 canales IP en 4K',
      '16 puertos PoE+ con 140 W',
      '40 TB máximos con RAID 1/5/6',
      '320 Mbps de throughput',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '212623',
    modelo: 'QRN-830S',
    marca: 'HANWHA VISION',
    titulo: 'NVR 8 Megapixel, 8 canales, H.265, 8 puertos PoE, salida HDMI 4K',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/212623/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 565.24,
    descripcion:
      'Grabador de 8 canales de hasta 8 MP con switch PoE integrado, throughput de grabación de 80 Mbps y soporte para un disco de hasta 6 TB.',
    caracteristicas: [
      'Soporta 8 cámaras de hasta 8 MP',
      'Switch PoE de 8 puertos',
      'Throughput de hasta 80 Mbps',
      'Salida HDMI 4K',
    ],
    categorias: ['Videovigilancia', 'Cámaras IP y NVRs', 'NVRs Network Video Recorders'],
  },
  {
    id: '239403',
    modelo: 'IDS-7208HUHI-M1/T',
    marca: 'HIKVISION',
    titulo:
      'DVR 8 canales TurboHD + 8 canales IP, 8 Megapixel (4K), audio bidireccional, detección de personas y vehículos, 1 bahía de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/239403/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 158.74,
    descripcion:
      'Grabador pentahíbrido que acepta HD-TVI, HD-CVI, analógico, AHD e IP: 16 canales en total. Audio por el mismo cable coaxial y acceso remoto desde PC y celular.',
    caracteristicas: [
      'Audio por coaxitron en todos los canales',
      'Pentahíbrido: HD-TVI/HD-CVI/analógico/IP/AHD',
      '8 canales TurboHD + 8 IP',
      'Compresión H.265+',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '240040',
    modelo: 'IDS-7216HQHI-M1/T',
    marca: 'HIKVISION',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K Lite, audio de dos vías por coaxitron, detección de personas y vehículos, 1 bahía de disco duro',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/240040/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 151.72,
    descripcion:
      'Grabador de 24 canales en total (16 TurboHD y 8 IP) con resolución 3K Lite, audio bidireccional en todos los canales y soporte para un disco de hasta 10 TB.',
    caracteristicas: [
      '24 canales: 16 TurboHD + 8 IP',
      'Audio bidireccional en todos los canales',
      'Resolución 3K Lite (2560 x 1440)',
      'Soporta hasta 10 TB',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '230034',
    modelo: 'IDS-7216HQHI-M1/XT',
    marca: 'HIKVISION',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K Lite, audio de dos vías por coaxitron, reconocimiento facial, 1 bahía de disco duro, salida Full HD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/230034/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 142.36,
    descripcion:
      'Grabador pentahíbrido de 24 canales con reconocimiento facial en cuatro canales y detección de personas y vehículos en ocho. Acceso remoto desde Windows, Mac, iOS y Android.',
    caracteristicas: [
      'Reconocimiento facial en 4 canales',
      'Detección de personas y vehículos en 8 canales',
      '24 canales: 16 TurboHD + 8 IP',
      'Salida Full HD por HDMI y VGA',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '233250',
    modelo: 'IDS-7208HUHI-M1/XT',
    marca: 'HIKVISION',
    titulo:
      'DVR 8 canales TurboHD + 8 canales IP, 8 Megapixel (4K), audio de dos vías, reconocimiento facial, 1 bahía de disco duro, salida en 4K, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/233250/portada_0S160.PNG',
    existencia: 26,
    precioUsd: 161.14,
    descripcion:
      'Grabador de 16 canales con salida de video en 4K, interfaz RS-485 y reconocimiento facial en cuatro canales. Compatible con acceso remoto P2P y DDNS.',
    caracteristicas: [
      '16 canales: 8 TurboHD + 8 IP',
      'Reconocimiento facial en 4 canales',
      'Interfaz RS-485',
      'Soporta disco de hasta 10 TB',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '255330',
    modelo: 'DS-7208HUHI-S1/XT',
    marca: 'HIKVISION',
    titulo:
      'DVR 8 canales TurboHD + 8 canales IP, 8 Megapixel (4K), audio bidireccional, reconocimiento facial, búsqueda inteligente, 1 bahía de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/HIKVISION/DS7208HUHIS1/XT/portada_0S160.PNG',
    existencia: 89,
    precioUsd: 209.9,
    descripcion:
      'Grabador pentahíbrido de 8 canales 4K con codificación por IA: graba con máxima nitidez a personas y vehículos y comprime el fondo, hasta 50 % menos disco duro.',
    caracteristicas: [
      'Hasta 50 % menos disco duro con codificación por IA',
      '8 canales TurboHD 4K + hasta 16 IP',
      'Búsqueda inteligente en 8 canales',
      'Salida HDMI 4K y VGA 1080p',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '245052',
    modelo: 'EX-8008TURBO-L',
    marca: 'EPCOM PROFESSIONAL',
    titulo:
      'DVR 8 canales TurboHD + 8 canales IP, 8 Megapixel (4K), audio bidireccional por coaxitron, detección de personas y vehículos, salida en 4K, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/245052/portada_0S160.PNG',
    existencia: 207,
    precioUsd: 159.34,
    descripcion:
      'Grabador pentahíbrido de 16 canales con videoanalíticos por cruce de línea e intrusión de área y visualización en 4K por HDMI y VGA al mismo tiempo.',
    caracteristicas: [
      'Audio bidireccional por coaxitron',
      'Pentahíbrido: HD-TVI/HD-CVI/analógico/IP/AHD',
      '16 canales en total',
      'Soporta disco de hasta 10 TB',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '242465',
    modelo: 'EX-5016-TURBO-L',
    marca: 'EPCOM PROFESSIONAL',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K Lite, audio bidireccional por coaxitron, detección de personas y vehículos, 1 bahía de disco duro',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/242465/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 145.07,
    descripcion:
      'Grabador de 24 canales en total con compresión H.265+ y acceso remoto desde PC y celular. Pentahíbrido para mezclar cámaras analógicas e IP en la misma instalación.',
    caracteristicas: [
      '16 canales TurboHD + 8 IP',
      'Compresión H.265+',
      'Pentahíbrido HD-TVI/HD-CVI/analógico/IP/AHD',
      'Soporta disco de hasta 10 TB',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '234382',
    modelo: 'EX-5032-TURBO',
    marca: 'EPCOM PROFESSIONAL',
    titulo:
      'DVR 32 canales TurboHD + 8 canales IP, 3K Lite, reconocimiento facial, audio bidireccional, 2 bahías de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/234382/portada_0S160.PNG',
    existencia: 232,
    precioUsd: 356.44,
    descripcion:
      'Grabador de 40 canales en total con reconocimiento facial en cuatro canales y protección perimetral en ocho. Permite apagar canales analógicos para sumar canales IP de hasta 6 MP.',
    caracteristicas: [
      '40 canales: 32 TurboHD + 8 IP',
      'Reconocimiento facial en 4 canales',
      'Protección perimetral en 8 canales',
      'Dos bahías de disco duro',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '237734',
    modelo: 'DVR-216Q-M2',
    marca: 'HiLook by HIKVISION',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K Lite, detección de personas y vehículos, audio por coaxitron, 2 bahías de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/237734/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 127.96,
    descripcion:
      'Grabador de 24 canales con doble salida de video Full HD por HDMI y VGA y dos bahías para discos de hasta 10 TB cada una.',
    caracteristicas: [
      'Audio por coaxitron en todos los canales',
      'Detección de humanos y vehículos',
      '24 canales: 16 TurboHD + 8 IP',
      'Dos discos de hasta 10 TB',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '250276',
    modelo: 'DVR-208U-M1/T',
    marca: 'HiLook by HIKVISION',
    titulo:
      'DVR 8 canales TurboHD + 8 canales IP, 8 Megapixel (4K), audio bidireccional, detección de movimiento 2.0, 1 bahía de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/250276/portada_0S160.PNG',
    existencia: 243,
    precioUsd: 135.47,
    descripcion:
      'Grabador compacto de 4K compatible con HD-TVI, HD-CVI, AHD y analógico, con audio bidireccional en las cámaras TurboHD que lo soportan.',
    caracteristicas: [
      'Soporta HD-TVI, HD-CVI, AHD y analógico',
      'Resolución máxima de 8 Megapixel',
      'Compresión H.265+',
      'Audio bidireccional',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '250274',
    modelo: 'DVR-216Q-M1/T',
    marca: 'HiLook by HIKVISION',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K Lite, audio bidireccional, detección de movimiento 2.0, 1 bahía de disco duro, salida Full HD',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/250274/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 134.18,
    descripcion:
      'Grabador de 3K/5 MP con audio bidireccional por coaxitron, salida simultánea HDMI y VGA en Full HD y detección inteligente de personas y vehículos.',
    caracteristicas: [
      'Resolución 3K/5 MP',
      'Audio bidireccional por coaxitron',
      'Salida simultánea HDMI y VGA',
      'Pentahíbrido',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '237733',
    modelo: 'DVR-108G-M1/T',
    marca: 'HiLook by HIKVISION',
    titulo:
      'DVR 8 canales TurboHD + 2 canales IP, 1080p Lite, detección de personas y vehículos, audio bidireccional y coaxitron, 1 bahía de disco duro, H.265+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/237733/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 30.68,
    descripcion:
      'Grabador de entrada para 10 canales en total con audio, video y datos por el mismo cable. Detección de movimiento con filtro de personas y vehículos en todos los canales.',
    caracteristicas: [
      'Audio por coaxitron en todos los canales',
      'Pentahíbrido HD-TVI/HD-CVI/analógico/IP/AHD',
      '8 canales TurboHD + 2 IP',
      'Salida simultánea HDMI y VGA',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '226373',
    modelo: 'IDS-7316HQHI-M4/S(S)',
    marca: 'HIKVISION',
    titulo:
      'DVR 16 canales TurboHD + 8 canales IP, 3K/5 MP, audio por coaxitron, videoanálisis, 4 bahías de disco duro, 16 entradas de alarma',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/226373/portada_0S160.PNG',
    existencia: 49,
    precioUsd: 440.29,
    descripcion:
      'Grabador de 24 canales con cuatro bahías para discos de hasta 12 TB cada una y detección que distingue personas y vehículos para reducir falsas alarmas.',
    caracteristicas: [
      '24 canales: 16 TurboHD + 8 IP',
      'Cuatro discos de hasta 12 TB',
      'Detección de humanos y vehículos',
      '16 entradas de alarma',
    ],
    categorias: [
      'Videovigilancia',
      'Cámaras y DVRs HD TurboHD / AHD / HD-TVI',
      'Videograbadoras Analógicas - TurboHD TVI / AHD / CVI',
    ],
  },
  {
    id: '213481',
    modelo: 'GWN7803P',
    marca: 'GRANDSTREAM',
    titulo:
      'Switch PoE+ administrable, 24 puertos Gigabit + 4 SFP, 360 W de PoE, 56 Gbps de conmutación, administración en la nube sin costo, montable en rack',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/213481/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 200.26,
    descripcion:
      'Switch administrable capa 2+ con 24 puertos Gigabit PoE+ y 4 enlaces SFP de fibra. Gestión centralizada en la nube sin costo, interfaz web, CLI y SNMP.',
    caracteristicas: [
      '360 W de PoE+, hasta 30 W por puerto',
      '56 Gbps de conmutación sin bloqueo',
      '4 puertos SFP de 1G para fibra',
      'Seguridad 802.1X, RADIUS y DHCP Snooping',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches'],
  },
  {
    id: '234927',
    modelo: 'WI-PCES326GF',
    marca: 'WI-TEK',
    titulo:
      'Switch PoE administrable, 24 puertos Gigabit PoE+, 2 SFP Gigabit, 370 W de presupuesto, administración en la nube gratuita',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/234927/portada_0S160.PNG',
    existencia: 60,
    precioUsd: 194.76,
    descripcion:
      'Se instala una vez en el rack y después se administra desde la nube o la app: reinicia puertos, corta PoE y divide VLAN sin volver a subir. Detecta cámaras ONVIF automáticamente.',
    caracteristicas: [
      '370 W de presupuesto PoE, 30 W por puerto',
      '2 puertos SFP Gigabit para uplink',
      'Administración en la nube gratuita',
      'Loop guard: cierra el puerto con bucle',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '230480',
    modelo: 'RG-ES126FGS-P',
    marca: 'RUIJIE',
    titulo:
      'Switch PoE+ no administrable para CCTV, 24 puertos 10/100 PoE+, 370 W, 2 uplinks Gigabit (1 combo SFP)',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/230480/portada_0S160.PNG',
    existencia: 400,
    precioUsd: 171.78,
    descripcion:
      'Alimenta hasta 24 cámaras IP o puntos de acceso con 370 W de PoE+ y suma dos puertos Gigabit para el enlace al grabador. Modo de larga distancia y aislamiento de puertos, sin configurar.',
    caracteristicas: [
      '24 puertos PoE+ 10/100 Mbps',
      '370 W de presupuesto PoE',
      '1 uplink Gigabit y 1 combo SFP',
      'Protección contra sobretensión de 4 kV',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '230477',
    modelo: 'RG-ES126FGS-LP',
    marca: 'RUIJIE',
    titulo:
      'Switch PoE+ no administrable para CCTV, 24 puertos 10/100 PoE+, 180 W, 2 uplinks Gigabit (1 combo SFP)',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/230477/portada_0S160.PNG',
    existencia: 461,
    precioUsd: 103.83,
    descripcion:
      'Versión de 180 W del switch para CCTV: modo extendido de larga distancia, vigilancia del PoE y aislamiento de puertos para comercios, oficinas y cafés.',
    caracteristicas: [
      '24 puertos PoE+ 10/100 Mbps',
      '180 W para cámaras y puntos de acceso',
      '8.8 Gbps de conmutación',
      'Diseño de 1U con control de ventilador',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '229406',
    modelo: 'RG-NBS3100-24GT4SFP-P-V2',
    marca: 'RUIJIE',
    titulo:
      'Switch administrable PoE+ hasta 370 W, 24 puertos Gigabit, 4 puertos SFP 1G, administración remota en la nube',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/229406/portada_0S160.PNG',
    existencia: 408,
    precioUsd: 340.46,
    descripcion:
      'Alimenta hasta 24 cámaras IP, puntos de acceso o teléfonos con 370 W de PoE+ y suma cuatro puertos SFP de fibra. Reconoce cámaras IP y se administra desde la nube o la app.',
    caracteristicas: [
      '24 puertos PoE+ Gigabit',
      '56 Gbps de conmutación',
      '4 puertos SFP 1G para uplink',
      'Protección contra sobretensión de 6 kV',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '240662',
    modelo: 'RG-NBS3200-24GT4XS-P-V2',
    marca: 'RUIJIE',
    titulo:
      'Switch administrable capa 2+ PoE, 24 puertos Gigabit PoE+ y 4 SFP+ de 10 Gb, gestión gratuita desde la nube, 370 W',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/RUIJIE/RGNBS320024GT4XSPV2/portada_0S160.PNG',
    existencia: 151,
    precioUsd: 445.15,
    descripcion:
      'Suma cuatro puertos SFP+ de 10G para el enlace a fibra o al servidor. Ideal para CCTV, oficinas, escuelas y comercios, con reconocimiento automático de cámaras IP.',
    caracteristicas: [
      '24 puertos PoE+ y 4 SFP+ de 10 Gb',
      '128 Gbps de conmutación',
      '370 W con detección automática',
      'Hasta 4094 VLANs',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '220610',
    modelo: 'RG-S2915-24GT4MS-P-L',
    marca: 'RUIJIE',
    titulo:
      'Switch PoE+ empresarial de 370 W, administrable capa 2+, 24 puertos Gigabit y 4 uplinks SFP de 2.5G',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/220610/portada_0S160.PNG',
    existencia: 96,
    precioUsd: 361.77,
    descripcion:
      'Switch capa 2+ para oficinas, hoteles, comercios y escuelas: 370 W de PoE+, 30 W por puerto, uplinks de 1G/2.5G y protección de hasta 10 kV en sus puertos.',
    caracteristicas: [
      '24 puertos Gigabit PoE/PoE+',
      '4 uplinks SFP de 1G/2.5G',
      '370 W de presupuesto PoE',
      'Protección de hasta 10 kV',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '190895',
    modelo: 'TL-SG2428P',
    marca: 'TP-LINK',
    titulo:
      'Switch PoE administrable, 24 puertos Gigabit PoE+ y 4 puertos SFP, 250 W, administración centralizada en la nube',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/190895/portada_0S160.PNG',
    existencia: 256,
    precioUsd: 261.18,
    descripcion:
      'Switch inteligente Gigabit con 24 puertos PoE+ de 250 W y cuatro ranuras SFP. Se integra a la administración en la nube con aprovisionamiento sin intervención.',
    caracteristicas: [
      '24 puertos PoE+ con 250 W totales',
      '4 ranuras SFP Gigabit',
      'Administración centralizada en la nube',
      'VLAN 802.1Q con 4K VLAN IDs',
    ],
    categorias: ['Redes e IT', 'Networking', 'PoE de Largo Alcance'],
  },
  {
    id: '193862',
    modelo: 'TL-SL1226P',
    marca: 'TP-LINK',
    titulo:
      'Switch no administrable, 24 puertos PoE+ 10/100 Mbps hasta 250 m, 2 puertos Gigabit y 2 SFP combo, 250 W, pensado para vigilancia IP',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/193862/portada_0S160.PNG',
    existencia: 159,
    precioUsd: 183.61,
    descripcion:
      'Diseño especializado para vigilancia IP: transmite hasta 250 metros y trae modo de prioridad de tráfico y aislamiento de red. Se conecta directo, sin configuración.',
    caracteristicas: [
      '24 puertos PoE+ con 250 W',
      'Transmisión de hasta 250 metros',
      '2 puertos Gigabit y 2 SFP combo',
      'Modo de aislamiento de red',
    ],
    categorias: ['Redes e IT', 'Networking', 'PoE de Largo Alcance'],
  },
  {
    id: '193829',
    modelo: 'TL-SL2428P',
    marca: 'TP-LINK',
    titulo:
      'Switch PoE+ administrable, 24 puertos 10/100 Mbps, 2 puertos Gigabit y 2 SFP combo, 250 W, administración centralizada en la nube',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/193829/portada_0S160.PNG',
    existencia: 65,
    precioUsd: 246.62,
    descripcion:
      'Switch inteligente con 24 puertos PoE+ de 250 W, dos puertos Gigabit RJ45 y dos combo RJ45/SFP para enlaces de alta velocidad, con aprovisionamiento sin intervención.',
    caracteristicas: [
      '24 puertos PoE+ con 250 W',
      '2 puertos Gigabit y 2 combo SFP',
      'Administración centralizada en la nube',
      'Montaje en rack',
    ],
    categorias: ['Redes e IT', 'Networking', 'PoE de Largo Alcance'],
  },
  {
    id: '218271',
    modelo: 'S24-POE',
    marca: 'ALTA LABS',
    titulo:
      'Switch Gigabit PoE+ administrable, 24 puertos (16 con PoE+) y 2 SFP+ de uplink, hasta 240 W, administración en la nube',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/218271/portada_0S160.PNG',
    existencia: 25,
    precioUsd: 406.46,
    descripcion:
      'Switch de 1U con 88 Gbps de conmutación, dos puertos SFP+ de 10 Gbps y administración desde la nube con app móvil y tablero personalizable.',
    caracteristicas: [
      '24 puertos Gigabit, 16 con PoE+',
      '2 puertos SFP+ de 10 Gbps',
      '240 W de PoE, 30 W por puerto',
      'Diseño compacto 1U',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '227598',
    modelo: 'GS-6311-24HP4X',
    marca: 'PLANET',
    titulo:
      'Switch PoE administrable capa 3, 24 puertos Gigabit hasta 480 W, 8 puertos 802.3bt y 16 puertos 802.3at, 4 puertos SFP+ de 10G',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/227598/portada_0S160.PNG',
    existencia: 34,
    precioUsd: 545.68,
    descripcion:
      'Los primeros ocho puertos entregan PoE++ 802.3bt y el resto PoE+ 802.3at, con 480 W totales. Cuatro puertos de fibra SFP+ para extender la distancia del enlace.',
    caracteristicas: [
      '8 puertos 802.3bt PoE++',
      '16 puertos 802.3at PoE+',
      '480 W de presupuesto PoE',
      '4 puertos SFP+ de 10G',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '242643',
    modelo: 'SG6428XHP',
    marca: 'TP-LINK',
    titulo:
      'Switch capa 3 administrable PoE+, 24 puertos Gigabit y 4 ranuras SFP+ de 10 Gbps, apilable, 720 W de PoE, fuente redundante',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/242643/portada_0S160.PNG',
    existencia: 17,
    precioUsd: 1366.68,
    descripcion:
      'Switch de campus para entornos que requieren alta disponibilidad: 128 Gbps de conmutación, apilamiento físico y redundancia de alimentación.',
    caracteristicas: [
      '24 puertos Gigabit PoE+ con 720 W',
      '4 ranuras SFP+ de 10 Gbps',
      '128 Gbps de conmutación',
      'Apilable con fuente redundante',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '249663',
    modelo: 'SWM282',
    marca: 'TELTONIKA',
    titulo:
      'Switch administrable capa 2+, 24 puertos Gigabit PoE+, 4 puertos SFP, 300 W de PoE, rack 19″, IP30',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/TELTONIKA/SWM282/portada_0S160.PNG',
    existencia: 10,
    precioUsd: 387.96,
    descripcion:
      'Switch de 56 Gbps sin bloqueo con conmutación multicapa y ruteo dinámico BGP/OSPF, sobre un sistema operativo basado en Linux.',
    caracteristicas: [
      '24 puertos Gigabit con PoE+ de 30 W',
      '4 puertos SFP para fibra',
      '56 Gbps de ancho de banda sin bloqueo',
      'Ruteo dinámico BGP/OSPF',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches'],
  },
  {
    id: '221772',
    modelo: 'GWN7813P',
    marca: 'GRANDSTREAM',
    titulo:
      'Switch capa 3 PoE+ administrable, 24 puertos Gigabit y 4 puertos SFP+ de 10 Gb, hasta 360 W, administración en la nube',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/221772/portada_0S160.PNG',
    existencia: 198,
    precioUsd: 294.9,
    descripcion:
      'Switch capa 3 para medianas y grandes empresas: VLANs avanzadas, ruteo dinámico OSPF, RIP y BGP, y apilamiento de cuatro equipos.',
    caracteristicas: [
      '128 Gbps de conmutación en 28 puertos',
      '360 W de PoE con 802.3bt',
      '4 uplinks SFP+ de 10G',
      'Apilamiento de 4 switches',
    ],
    categorias: ['Redes e IT', 'Networking', 'Switches PoE'],
  },
  {
    id: '239536',
    modelo: 'UDB-PRO',
    marca: 'UBIQUITI',
    titulo:
      'Puente inalámbrico punto a punto 5 GHz, alcance de más de 5 km, 867 Mbps, MU-MIMO 2x2, antena direccional de 19 dBi, incluye inyector PoE',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/239536/portada_0S160.PNG',
    existencia: 75,
    precioUsd: 224.34,
    descripcion:
      'Enlace de exterior para unir dos puntos en línea de vista, con salida PoE para alimentar un dispositivo remoto y gestión centralizada desde el controlador.',
    caracteristicas: [
      'Enlace 5 GHz de hasta 5+ km',
      '2 puertos Gigabit, uno con salida PoE',
      'Antena direccional integrada de 19 dBi',
      'Diseño exterior IP66 con montaje en poste',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '5 y 6 GHz'],
  },
  {
    id: '262420',
    modelo: 'UBB-XG',
    marca: 'UBIQUITI',
    titulo:
      'Enlace punto a punto de 60 GHz a 6 Gbps con uplink 10G SFP+ y respaldo en 5 GHz, alcance de hasta 500 m, IPX6',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/UBIQUITI/UBBXG/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 1506.81,
    descripcion:
      'Fibra por el aire para conectar oficinas, bodegas y casetas: 6 Gbps en 60 GHz con radio de respaldo en 5 GHz para días de lluvia y antena integrada de 21 dBi.',
    caracteristicas: [
      'Hasta 6 Gbps en 60 GHz',
      'Alcance de hasta 500 m sin obra civil',
      'Uplink 10G SFP+ más puerto Gigabit',
      'IPX6, de -40 a 55 °C',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '60, 70 y 80 GHz'],
  },
  {
    id: '214508',
    modelo: 'WAVE-AP',
    marca: 'UBIQUITI',
    titulo:
      'Punto de acceso punto a multipunto 60 GHz + 5 GHz con cobertura sectorial de 30°, hasta 31 clientes y 5.4 Gbps',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/214508/portada_0S160.PNG',
    existencia: 37,
    precioUsd: 757.88,
    descripcion:
      'Sectorial de alta potencia con respaldo en 5 GHz Wi-Fi 6, puerto de 2.5 GbE, uplink 10G SFP+, sincronización GPS integrada y protección exterior IPX6.',
    caracteristicas: [
      '5.4 Gbps de throughput en 60 GHz',
      'Respaldo de 5 GHz para días de lluvia',
      'Uplink 10G SFP+',
      'Antena de 24 dBi con alcance de hasta 8 km',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '60, 70 y 80 GHz'],
  },
  {
    id: '75251',
    modelo: 'RD-5G30-LW',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional para enlaces punto a punto, 5 GHz (5.1 a 5.9 GHz), 30 dBi, polarización dual, montaje en poste incluido',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/75251/portada_0S160.PNG',
    existencia: 345,
    precioUsd: 108.13,
    descripcion:
      'Antena parabólica de 30 dBi con relación frente-espalda de 30 dB para enlaces de larga distancia. Incluye montaje universal en poste y jumpers resistentes a la intemperie.',
    caracteristicas: [
      'Frecuencia 5.1 a 5.9 GHz',
      'Ganancia de 30 dBi',
      'Polarización dual',
      'Relación F/B de 30 dB',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '27592',
    modelo: 'RD-5G30',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional para enlaces punto a punto, 5 GHz (4.9 a 5.8 GHz), 30 dBi, polarización dual, construcción industrial',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/27592/portada_0S160.PNG',
    existencia: 50,
    precioUsd: 151.2,
    descripcion:
      'Antena de 30 dBi con relación frente-espalda de 34 dB e integración directa con los radios de la serie Rocket. Construcción de resistencia industrial.',
    caracteristicas: [
      'Frecuencia 4.9 a 5.8 GHz',
      'Ganancia de 30 dBi',
      'Relación F/B de 34 dB',
      'Montaje en poste universal incluido',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '27593',
    modelo: 'RD-5G34',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional para enlaces punto a punto, 5 GHz (4.9 a 5.8 GHz), 34 dBi, polarización dual, relación F/B de 42 dB',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/27593/portada_0S160.PNG',
    existencia: 28,
    precioUsd: 333,
    descripcion:
      'La antena de mayor ganancia de la familia: 34 dBi y un plato de 1.05 m para los enlaces más largos, con mínima interferencia gracias a sus 42 dB de relación F/B.',
    caracteristicas: [
      'Ganancia de 34 dBi',
      'Relación F/B de 42 dB',
      'Plato de 1050 mm',
      'Compatible con radios Rocket',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '71789',
    modelo: 'RD-5G31-AC',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional para enlaces punto a punto, 5 GHz (5.1 a 5.8 GHz), 31 dBi, polarización dual, para radios AC',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/71789/portada_0S160.PNG',
    existencia: 17,
    precioUsd: 334.97,
    descripcion:
      'Antena de 31 dBi optimizada para los radios de la generación AC: menor interferencia y mayor ganancia, con integración directa y montaje universal.',
    caracteristicas: [
      'Frecuencia 5.1 a 5.8 GHz',
      'Ganancia de 31 dBi',
      'Relación F/B de 31 dB',
      'Construcción de resistencia industrial',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '76174',
    modelo: 'AF-5G30-S45',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional para enlaces punto a punto, 5 GHz (4.9 a 5.8 GHz), 30 dBi, polarización dual slant 45',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/76174/portada_0S160.PNG',
    existencia: 228,
    precioUsd: 144.93,
    descripcion:
      'Antena con polarización slant 45 y diseño avanzado de aislamiento de RF, para desplegar enlaces en bandas congestionadas con menos interferencia.',
    caracteristicas: [
      'Polarización dual slant 45',
      'Ganancia de 30 dBi en 5 a 5.9 GHz',
      'Aislamiento de RF avanzado',
      'Montaje universal incluido',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '76173',
    modelo: 'AF-5G23-S45',
    marca: 'UBIQUITI',
    titulo:
      'Antena direccional compacta para enlaces punto a punto, 5 GHz (5.1 a 5.9 GHz), 23 dBi, polarización dual slant 45',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/76173/portada_0S160.PNG',
    existencia: 18,
    precioUsd: 116.93,
    descripcion:
      'Antena de 23 dBi en formato compacto de 378 x 290 mm y 3.4 kg, para enlaces de distancia media con aislamiento de RF avanzado.',
    caracteristicas: [
      'Frecuencia 5.1 a 5.9 GHz',
      'Ganancia de 23 dBi',
      'Compacta: 378 x 290 mm, 3.4 kg',
      'Relación F/B de 30 dB',
    ],
    categorias: ['Redes e IT', 'Antenas', 'Direccionales'],
  },
  {
    id: '247394',
    modelo: 'UDB-IOT',
    marca: 'UBIQUITI',
    titulo:
      'Puente inalámbrico ultracompacto para dispositivos IoT, Wi-Fi 4 en 2.4 GHz, puerto RJ45, montaje en pared o riel DIN',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/247394/portada_0S160.PNG',
    existencia: 28,
    precioUsd: 66.87,
    descripcion:
      'Conecta por Wi-Fi un equipo que solo tiene puerto de red. Se alimenta por USB-C o por borne de 9 a 30 V y se administra desde el controlador de red.',
    caracteristicas: [
      'Wi-Fi 4 en 2.4 GHz, 2x2 MIMO',
      'Puerto RJ45 10/100 Mbps',
      'Alimentación USB-C o 9 a 30 Vcc',
      'Antena interna y conector para antena externa',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '5 y 6 GHz'],
  },
  {
    id: '235535',
    modelo: 'U7-OUTDOOR',
    marca: 'UBIQUITI',
    titulo:
      'Punto de acceso Wi-Fi 7 para exterior, doble banda, MU-MIMO 2x2 por banda, puerto 2.5 GbE, antena sectorial integrada y antenas omnidireccionales incluidas',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/235535/portada_0S160.PNG',
    existencia: 316,
    precioUsd: 264.73,
    descripcion:
      'Cobertura de largo alcance en espacios abiertos, hasta 465 metros, con antena direccional integrada y dos antenas omnidireccionales externas. Montable en pared o poste.',
    caracteristicas: [
      'Wi-Fi 7 (802.11be) con 4 cadenas espaciales',
      'Cobertura de hasta 465 metros',
      'Puerto 2.5 GbE',
      'Antena de 90° en 2.4 GHz y 45° en 5 GHz',
    ],
    categorias: ['Redes e IT', 'Redes WiFi', 'Puntos de Acceso'],
  },
  {
    id: '192334',
    modelo: 'GWN7605LR',
    marca: 'GRANDSTREAM',
    titulo: 'Punto de acceso Wi-Fi 5 para exterior con alcance de 250 m y 2 antenas, PoE/PoE+',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/192334/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 78.18,
    descripcion:
      'Punto de acceso de doble banda con beamforming para redes pequeñas y medianas: más de 100 clientes concurrentes, 16 SSIDs, redes mesh y portales cautivos.',
    caracteristicas: [
      'MU-MIMO 2x2:2 doble banda, 1.27 Gbps agregados',
      'Más de 100 clientes concurrentes',
      'Dos puertos Gigabit con PoE/PoE+',
      'Controlador integrado sin costo de licencia',
    ],
    categorias: ['Redes e IT', 'Redes WiFi', 'Puntos de Acceso'],
  },
  {
    id: '170615',
    modelo: 'PTP550-IE',
    marca: 'CAMBIUM NETWORKS',
    titulo:
      'Radio de backhaul punto a punto de 1.4 Gbps con antena integrada de 23 dBi, 4.9 a 6.2 GHz, MIMO 4x4, IP66/IP67',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/170615/portada_0S160.PNG',
    existencia: 35,
    precioUsd: 583.44,
    descripcion:
      'Enlace gigabit con dos canales independientes de 80 MHz, latencia de 3 ms y cifrado AES de 128 bits. Alcance de hasta 200 km y analizador de espectro en línea.',
    caracteristicas: [
      'Hasta 1.4 Gbps con channel bonding',
      'Antena plana integrada de 23 dBi',
      'Dos radios independientes, 4x4 MIMO',
      'IP66 e IP67, de -40 a 60 °C',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '5 y 6 GHz'],
  },
  {
    id: '137145',
    modelo: 'PTP-670IE',
    marca: 'CAMBIUM NETWORKS',
    titulo:
      'Enlace punto a punto de 450 Mbps con antena integrada de 23 dBi, 4.9 a 6.05 GHz, hasta 250 km',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/137145/portada_0S160.PNG',
    existencia: 16,
    precioUsd: 2254.97,
    descripcion:
      'Radio de alta capacidad con optimización dinámica del espectro, que reselecciona el canal de forma continua para sostener la disponibilidad del enlace.',
    caracteristicas: [
      '450 Mbps agregados con modulación adaptativa',
      'Antena plana integrada de 23 dBi',
      'Alcance de hasta 250 km',
      'IP66 e IP67, de -40 a 76 °C',
    ],
    categorias: ['Redes e IT', 'Enlaces PtP y PtMP', '5 y 6 GHz'],
  },
  {
    id: '246924',
    modelo: 'DS-K1T807MBFWX-E1',
    marca: 'HIKVISION',
    titulo:
      'Terminal de control de acceso biométrico: huella, tarjeta, PIN y Bluetooth, 5,000 huellas y 150,000 eventos, pantalla táctil de 2.4″, IP65, PoE y Wi-Fi',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/246924/portada_0S160.PNG',
    existencia: 500,
    precioUsd: 83.85,
    descripcion:
      'Autenticación biométrica en menos de un segundo, con 5,000 huellas y tarjetas. IP65 para intemperie en un cuerpo de 27 mm de espesor, con PoE, Wi-Fi y Bluetooth.',
    caracteristicas: [
      'Huella, tarjeta, PIN y Bluetooth',
      '5,000 huellas y 150,000 eventos',
      'IP65, de -30 a 60 °C',
      'PoE, Wi-Fi y salida de 12 Vcc para chapa',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '246934',
    modelo: 'DS-KAS807',
    marca: 'HIKVISION',
    titulo:
      'Kit de control de acceso biométrico: huella y códigos QR, 5,000 huellas y 5,000 tarjetas, IP65, Wi-Fi y PoE, cerradura magnética de 272 kg y botón sin contacto',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/246934/portada_0S160.PNG',
    existencia: 338,
    precioUsd: 132.33,
    descripcion:
      'Kit completo para una puerta: terminal con pantalla LCD de 2.4″, cerradura magnética de 272 kg y botón de salida sin contacto. Autenticación por huella, tarjeta y PIN.',
    caracteristicas: [
      'Pantalla LCD de 2.4″ (320 x 240)',
      '5,000 huellas, 5,000 tarjetas y 150,000 eventos',
      'Cerradura magnética de 272 kg',
      'Wi-Fi 2.4 GHz y PoE, IP65',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '67778',
    modelo: 'X7',
    marca: 'ZKTECO',
    titulo:
      'Lector biométrico de huella y proximidad, 500 huellas y 500 tarjetas, teclado, autónomo, salida de relevador',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/67778/portada_0S160.PNG',
    existencia: 312,
    precioUsd: 42.82,
    descripcion:
      'Lector autónomo para una puerta, con sensor óptico anti-rayaduras y verificación combinada de huella, tarjeta y contraseña. Salida de relevador NC/NO/COM.',
    caracteristicas: [
      '500 huellas y 500 tarjetas',
      'Sensor óptico anti-rayaduras',
      'Verificación combinada huella, tarjeta y clave',
      'Salida de relevador 12 V, 1 A',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '70027',
    modelo: 'XT-5',
    marca: 'ZKTECO - AccessPRO',
    titulo:
      'Lector biométrico de huella y proximidad, 3,000 huellas y 30,000 tarjetas, teclado, IP65 antivandálico, TCP/IP y RS-485',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE-V2/70027/portada_0S160.PNG',
    existencia: 314,
    precioUsd: 128.09,
    descripcion:
      'Lector para exterior bajo techo con protección IP65 y gabinete antivandálico. Almacena hasta 100,000 eventos y funciona autónomo o con software de gestión centralizada.',
    caracteristicas: [
      '3,000 huellas y 30,000 tarjetas',
      '100,000 eventos de acceso',
      'IP65 y diseño antivandálico',
      'TCP/IP, RS-485 y salida Wiegand',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '204864',
    modelo: 'LF10KITV2',
    marca: 'ZKTECO',
    titulo: 'Control de acceso con lector de huella dactilar, conexión directa a PC por red',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/204864/portada_0S160.PNG',
    existencia: 37,
    precioUsd: 124.41,
    descripcion:
      'Control de acceso biométrico profesional con lector de huella de alta precisión, pensado para conectarse directo a una PC a través de un switch de red.',
    caracteristicas: [
      'Lector de huella de alta precisión',
      'Conexión directa con PC vía red LAN',
      'Salida de relé con contactos NO/NC/COM',
      'Botón de salida integrado',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '234491',
    modelo: 'MB10V',
    marca: 'ZKTECO',
    titulo:
      'Terminal biométrica facial y de huella, 100 rostros y 500 huellas, luz visible, TCP/IP, para control de una puerta',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/234491/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 87.84,
    descripcion:
      'Terminal de asistencia y acceso con reconocimiento facial por luz visible, que detecta rostros a 30 o 50 cm de distancia, y 50,000 eventos de capacidad.',
    caracteristicas: [
      '100 rostros y 500 huellas',
      'Reconocimiento facial por luz visible',
      'Conexión TCP/IP y salida para chapa',
      'Gestión autónoma de horarios y turnos',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '227522',
    modelo: 'MB160PLUS',
    marca: 'ZKTECO',
    titulo:
      'Terminal multibiométrica de asistencia y control de acceso: rostro, huella y tarjeta, 2,000 usuarios, 100,000 eventos, pantalla de 2.8″, TCP/IP',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/227522/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 130.56,
    descripcion:
      'Combina reconocimiento facial, huella y tarjeta de proximidad en un dispositivo compacto, con verificación facial en menos de 0.35 segundos.',
    caracteristicas: [
      'Verificación facial en menos de 0.35 s',
      'Rostro, huella, tarjeta y contraseña',
      '2,000 usuarios y 100,000 registros',
      'Pantalla a color de 2.8″',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '240518',
    modelo: 'SPEEDFACE-V3Z',
    marca: 'ZKTECO',
    titulo:
      'Terminal biométrica facial, 500 rostros y 3,000 huellas, pantalla de 2.4″, gabinete metálico IP65 para exterior',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/240518/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 158.26,
    descripcion:
      'Terminal autónoma de la línea de luz visible, en material metálico apto para exterior, con verificación por tarjeta, rostro y huella.',
    caracteristicas: [
      'Pantalla táctil de 2.4″',
      '500 rostros y 3,000 huellas',
      'Resistente al agua y polvo IP65',
      'Cámara binocular 1 MP con LED ajustable',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '235262',
    modelo: 'SPEEDFACE-V5L-PM',
    marca: 'ZKTECO',
    titulo:
      'Biométrico facial y de palma sin contacto con pantalla táctil de 5″, 6,000 rostros, lector de huella y de códigos QR',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/235262/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 264.19,
    descripcion:
      'Terminal sin contacto que reconoce rostro en menos de un segundo y palma en aproximadamente uno. Detecta rostros falsos en fotos y videos.',
    caracteristicas: [
      'Pantalla táctil de 5 pulgadas',
      '6,000 rostros, 3,000 palmas y 6,000 huellas',
      'Detección de rostros falsos',
      'Lector de códigos QR integrado',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '226825',
    modelo: 'BS2-AODPB',
    marca: 'SUPREMA',
    titulo:
      'Lector de huella con inteligencia artificial para control de acceso y asistencia, procesador neuronal integrado',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/226825/portada_0S160.PNG',
    existencia: 60,
    precioUsd: 841.99,
    descripcion:
      'Introduce el aprendizaje profundo en el reconocimiento de huellas: un procesador neuronal integrado mejora la exactitud y la velocidad, con múltiples opciones de credencial.',
    caracteristicas: [
      'Procesador neuronal para aprendizaje profundo',
      'Reconocimiento de huella más exacto y rápido',
      'Múltiples credenciales de acceso',
      'Capacidad para 500,000 usuarios',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '166864',
    modelo: 'AY-B8650',
    marca: 'ROSSLARE SECURITY PRODUCTS',
    titulo:
      'Lector biométrico de 7,000 huellas con tarjetas Mifare, salida Wiegand y conexión TCP/IP, gabinete metálico IK10, IP65',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/166864/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 217.81,
    descripcion:
      'Lector para interiores y exteriores con encapsulado epóxico, doble factor de autenticación (huella más tarjeta) y configuración desde software de gestión.',
    caracteristicas: [
      '7,000 plantillas de huella',
      'Tarjetas Mifare y autenticación dual',
      'TCP/IP y salida Wiegand',
      'Gabinete metálico IK10, IP65',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '176378',
    modelo: 'AY-B9350-U',
    marca: 'ROSSLARE SECURITY PRODUCTS',
    titulo:
      'Lector biométrico de huella y reconocimiento facial con lector de proximidad de 125 kHz y Mifare de 13.56 MHz',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/176378/portada_0S160.PNG',
    existencia: 6,
    precioUsd: 931.26,
    descripcion:
      'Terminal de huella y rostro para interiores con capacidad de 10,000 plantillas de huella y 2,000 faciales, para proyectos corporativos y de gobierno.',
    caracteristicas: [
      '10,000 huellas y 2,000 rostros',
      'Proximidad 125 kHz y Mifare 13.56 MHz',
      'Doble autenticación huella más tarjeta',
      'Gestión centralizada por software',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '140506',
    modelo: 'P160',
    marca: 'ZKTECO',
    titulo:
      'Terminal biométrica de palma y huella, 600 palmas y 3,000 huellas, pantalla de 2.8″, TCP/IP y USB, 100,000 eventos',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/140506/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 161.05,
    descripcion:
      'Terminal multibiométrica para tiempo y asistencia con funciones de control de acceso. Se conecta a cerraduras eléctricas, sensores de puerta y botones de salida.',
    caracteristicas: [
      'Reconocimiento de palma y huella',
      '600 palmas y 3,000 huellas',
      'TCP/IP y USB-Host',
      '100,000 eventos',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '159628',
    modelo: 'F22-ID',
    marca: 'ZKTECO',
    titulo:
      'Terminal biométrica de huella, 3,000 huellas y 5,000 tarjetas, Wi-Fi, pantalla de 2.4″, TCP/IP y RS-485, control de una puerta',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/AI/UPSCALE/159628/portada_0S160.PNG',
    existencia: 0,
    precioUsd: 134.82,
    descripcion:
      'Terminal ultradelgada para control de acceso y asistencia con teclado táctil, comunicación Wi-Fi y funciones avanzadas como anti-passback y sensor de puerta.',
    caracteristicas: [
      '3,000 huellas y 5,000 tarjetas',
      'Wi-Fi, TCP/IP y RS-485',
      'Pantalla a color de 2.4″',
      'Anti-passback y sensor de puerta',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
  {
    id: '240178',
    modelo: 'SENSEFP-M1',
    marca: 'ZKTECO',
    titulo:
      'Terminal biométrica de asistencia con huella y RFID, 500 usuarios, pantalla de 2.8″, Wi-Fi y USB',
    imagen:
      'https://ftp3.syscom.mx/usuarios/fotos/BancoFotografiasSyscom/ZKTECO/SENSEFPM1/adicional_1S160.PNG',
    existencia: 0,
    precioUsd: 39.93,
    descripcion:
      'Terminal de asistencia económica para pequeñas y medianas empresas, con autenticación por huella en menos de 1.5 segundos y reportes en tiempo real desde la nube.',
    caracteristicas: [
      'Autenticación por huella en menos de 1.5 s',
      'Wi-Fi 2.4 GHz',
      '500 usuarios y 500 tarjetas RFID',
      'Pantalla a color de 2.8″',
    ],
    categorias: ['Control de Acceso', 'Biométricos', 'Para Control de Acceso'],
  },
];
