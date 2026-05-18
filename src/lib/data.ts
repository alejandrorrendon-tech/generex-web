export type Spec = {
  kw: number;
  price?: number;
  onRequest?: boolean;
};

export type ProductLine = {
  brand: string;
  family: string;
  image: string;
  blurb: string;
  fuel: string;
  segment: "residencial" | "comercial";
  specs: Spec[];
};

export const residential: ProductLine[] = [
  {
    brand: "Generac",
    family: "Generac 2026",
    image: "/products/generac-residencial.png",
    blurb: "La marca #1 en generadores de respaldo para casa, ahora en su línea 2026.",
    fuel: "Gas LP · Gas natural",
    segment: "residencial",
    specs: [
      { kw: 14, price: 116371 },
      { kw: 28, price: 256284 },
    ],
  },
  {
    brand: "Generac",
    family: "Generac Guardian",
    image: "/products/generac-residencial.png",
    blurb: "La serie Guardian: confiabilidad probada en miles de hogares.",
    fuel: "Gas LP · Gas natural",
    segment: "residencial",
    specs: [
      { kw: 10, price: 123555 },
      { kw: 18, price: 184890 },
      { kw: 22, price: 200550 },
      { kw: 24, price: 211512 },
      { kw: 26, price: 222427 },
    ],
  },
  {
    brand: "Enerwell",
    family: "Enerwell",
    image: "/products/enerwell-residencial.png",
    blurb: "Diseño compacto, sistema acústico y arranque automático.",
    fuel: "Gas LP · Gas natural",
    segment: "residencial",
    specs: [
      { kw: 10, price: 111967 },
      { kw: 20, price: 139474 },
      { kw: 30, price: 213824 },
    ],
  },
  {
    brand: "Genmann",
    family: "Genmann Residencial",
    image: "/products/genmann-residencial.png",
    blurb: "Acabado premium, transferencia automática y bajo nivel de ruido.",
    fuel: "Gas LP · Gas natural",
    segment: "residencial",
    specs: [
      { kw: 10, price: 134672 },
      { kw: 20, price: 153725 },
      { kw: 30, price: 278099 },
    ],
  },
];

export const commercial: ProductLine[] = [
  {
    brand: "Comcast Energy",
    family: "Super Silent",
    image: "/products/comcast-comercial.png",
    blurb: "Diseño UK, ultra silencioso, ideal para plantas industriales y comercios.",
    fuel: "Diésel · Gas bajo pedido",
    segment: "comercial",
    specs: [
      { kw: 26, price: 316337 },
      { kw: 30, price: 333576 },
      { kw: 40, price: 348357 },
      { kw: 53, price: 357354 },
      { kw: 66, price: 383826 },
      { kw: 80, price: 399985 },
      { kw: 100, price: 472428 },
      { kw: 140, price: 591812 },
      { kw: 150, onRequest: true },
    ],
  },
  {
    brand: "Merex",
    family: "Merex Comercial",
    image: "/products/merex-comercial.png",
    blurb: "Línea comercial robusta para hospitales, oficinas y centros de datos.",
    fuel: "Diésel · Gas bajo pedido",
    segment: "comercial",
    specs: [
      { kw: 21, onRequest: true },
      { kw: 31, onRequest: true },
      { kw: 40, onRequest: true },
      { kw: 55, onRequest: true },
      { kw: 77, onRequest: true },
      { kw: 97, onRequest: true },
      { kw: 103, onRequest: true },
      { kw: 141, onRequest: true },
    ],
  },
  {
    brand: "Genmann",
    family: "Genmann Comercial",
    image: "/products/genmann-comercial.png",
    blurb: "Potencia industrial hasta 2100 kW. Acústicos y transferencia automática.",
    fuel: "Diésel · Gas bajo pedido",
    segment: "comercial",
    specs: [
      { kw: 22, price: 267941 },
      { kw: 30, price: 330812 },
      { kw: 50, price: 401467 },
      { kw: 60, price: 408691 },
      { kw: 70, price: 450317 },
      { kw: 100, price: 526952 },
      { kw: 150, price: 750454 },
      { kw: 200, price: 1006796 },
    ],
  },
];

export const processSteps = [
  {
    pct: "25%",
    title: "Estudio de carga",
    body: "Análisis personalizado y detallado para definir la capacidad real que tu casa o negocio necesita.",
  },
  {
    pct: "50%",
    title: "Tu generador",
    body: "Lo preparamos de forma completa, ajustado a las especificaciones que entregaste.",
  },
  {
    pct: "25%",
    title: "Instalación",
    body: "Levantamiento detallado para asegurar protección, estética y reducir costos a largo plazo.",
  },
  {
    pct: "∞",
    title: "Mantenimiento",
    body: "Seguimiento permanente: cualquier duda obtiene respuesta inmediata y sin costo.",
  },
];

export const reasons = [
  {
    title: "Sistema acústico de fábrica",
    body: "Toda la línea — residencial y comercial — viene con cabina insonorizada. Pocos decibeles, mucha tranquilidad.",
  },
  {
    title: "Arranque automático",
    body: "Transferencia automática certificada. Cuando se va la luz, tu generador ya está encendido antes de que lo notes.",
  },
  {
    title: "Técnicos certificados",
    body: "Instalación realizada por nuestro equipo. Sin intermediarios, con garantía estética y técnica.",
  },
  {
    title: "Soporte sin costo",
    body: "Respuesta inmediata ante cualquier duda. Seguimiento del equipo durante toda su vida útil.",
  },
];
