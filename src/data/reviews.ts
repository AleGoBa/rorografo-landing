export interface Review {
  name: string;
  context: string;
  body: string;
}

/**
 * PLACEHOLDERS. These entries only fill the layout; they are not testimonials.
 * Replace each one with a real review, with the client's approval, before publishing.
 */
export const REVIEWS: Review[] = [
  { name: 'Nombre del cliente', context: 'Identidad corporativa', body: 'Espacio para la reseña real del cliente.' },
  { name: 'Nombre del cliente', context: 'Invitaciones de boda', body: 'Espacio para la reseña real del cliente.' },
  { name: 'Nombre del cliente', context: 'Sublimación', body: 'Espacio para la reseña real del cliente.' },
  { name: 'Nombre del cliente', context: 'Invitación de graduación', body: 'Espacio para la reseña real del cliente.' },
  { name: 'Nombre del cliente', context: 'Material promocional', body: 'Espacio para la reseña real del cliente.' },
  { name: 'Nombre del cliente', context: 'Playeras para evento', body: 'Espacio para la reseña real del cliente.' },
];
