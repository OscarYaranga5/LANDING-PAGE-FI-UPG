// Cada tarjeta enlaza a una página existente del sitio.
export const discoverCards = [
  {
    title: 'Nuestra unidad de posgrado',
    description: 'Conoce la unidad y su propósito dentro de la Facultad de Ingeniería.',
    href: '/nosotros/',
    icon: 'pin',
  },
  {
    title: 'Formación especializada',
    description: 'Explora los programas y elige el que se ajusta a tus metas.',
    href: '/programas/',
    icon: 'book',
  },
  {
    title: 'Investigación con propósito',
    description: 'Consulta recursos de investigación de la universidad.',
    href: '/investigacion/',
    icon: 'spark',
  },
  {
    title: 'Comunidad académica',
    description: 'Encuentra los servicios y espacios para estudiantes de posgrado.',
    href: '/comunidad/',
    icon: 'globe',
  },
  {
    title: 'Orientación para tu futuro',
    description: 'Resuelve tus dudas sobre programas y admisión.',
    href: '/contacto/',
    icon: 'mail',
  },
] as const;
