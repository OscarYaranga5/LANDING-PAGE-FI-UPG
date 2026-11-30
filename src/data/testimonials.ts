type TestimonialBase = {
  id: string;
  program: string;
  area: string;
};

// Un testimonio publicado requiere una cita y una identidad autorizadas.
// Mantener status: 'pending' hasta contar con ese material; no usar stock
// como si fuera la fotografía de un egresado real.
export type Testimonial = TestimonialBase &
  (
    | { status: 'pending' }
    | {
        status: 'published';
        quote: string;
        name: string;
        role: string;
        image?: string;
      }
  );

export const testimonials: Testimonial[] = [
  {
    id: 'ciberseguridad',
    program: 'Maestría en Ciberseguridad',
    area: 'Ciberseguridad',
    status: 'pending',
  },
  {
    id: 'inteligencia-artificial',
    program: 'Maestría en Inteligencia Artificial',
    area: 'Inteligencia artificial',
    status: 'pending',
  },
  {
    id: 'cloud-engineering',
    program: 'Doctorado en Cloud Engineering',
    area: 'Cloud engineering',
    status: 'pending',
  },
];
