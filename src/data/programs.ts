// Catálogo compartido por las tarjetas, los filtros y las páginas de detalle.
export const programCategories = [
  { type: 'Maestría', label: 'Maestrías' },
  { type: 'Doctorado', label: 'Doctorados' },
  { type: 'Segunda Especialización', label: 'Segunda Especialización' },
  { type: 'Diplomado', label: 'Diplomados' },
] as const;

export interface Program {
  slug: string;
  title: string;
  type: (typeof programCategories)[number]['type'];
  area: string;
  description: string;
  audience: string;
  image: string;
  imageAlt: string;
  skills: string[];
}

// Presentación editorial de los programas solicitados. La duración, modalidad,
// malla y disponibilidad se confirman con la unidad de admisión.
export const programs: Program[] = [
  {
    slug: 'ciberseguridad',
    title: 'Ciberseguridad',
    type: 'Maestría',
    area: 'Seguridad digital',
    description: 'Profundiza en la protección de sistemas, datos e infraestructuras frente a los desafíos digitales.',
    audience: 'Para profesionales de tecnología interesados en analizar riesgos y fortalecer la seguridad de las organizaciones.',
    image: '/images/ciberseguridad.webp',
    imageAlt: 'Equipo de especialistas analizando la seguridad de una red en un laboratorio',
    skills: ['Gestión de riesgos digitales', 'Seguridad de redes y aplicaciones', 'Respuesta ante incidentes', 'Investigación en ciberseguridad'],
  },
  {
    slug: 'inteligencia-artificial',
    title: 'Inteligencia Artificial',
    type: 'Maestría',
    area: 'Datos e innovación',
    description: 'Explora modelos inteligentes y convierte los datos en soluciones para problemas reales.',
    audience: 'Para profesionales que buscan aplicar métodos de inteligencia artificial en la investigación y la innovación.',
    image: '/images/inteligencia-artificial.webp',
    imageAlt: 'Investigadores estudiando un modelo de red neuronal en un laboratorio',
    skills: ['Aprendizaje automático', 'Análisis de datos', 'Diseño responsable de modelos', 'Investigación aplicada en inteligencia artificial'],
  },
  {
    slug: 'cloud-engineering',
    title: 'Cloud Engineering',
    type: 'Doctorado',
    area: 'Infraestructura y computación',
    description: 'Investiga arquitecturas en la nube capaces de sostener servicios digitales escalables y resilientes.',
    audience: 'Para profesionales con interés en investigación avanzada sobre sistemas distribuidos e infraestructura en la nube.',
    image: '/images/cloud-engineering.webp',
    imageAlt: 'Investigadores revisando una arquitectura de nube junto a un centro de datos',
    skills: ['Sistemas distribuidos', 'Arquitecturas cloud', 'Fiabilidad y escalabilidad', 'Investigación en infraestructura digital'],
  },
];
