export interface Review {
  name: string;
  context: string;
  body: string;
}

/** Client comments, as the client wrote them. Source is shown in `context`. */
export const REVIEWS: Review[] = [
  {
    name: 'Mary López',
    context: 'WhatsApp',
    body: 'Todos hermosos muchísimas gracias.',
  },
  {
    name: '@arqveronicabravo',
    context: 'Instagram',
    body: 'Le quedaron muy padres amigo 🙌',
  },
  {
    name: '@alesita_andrade',
    context: 'Instagram',
    body: 'Ese cuadro me lo regaló mi amiga!!!!!! Fue uno de los mejores regalos que nos dieron 😍😍😍😍😍',
  },
  {
    name: '@anitta_ville',
    context: 'Instagram',
    body: 'Sí, solo que pensé que la urna se la habían entregado así a Chamuco 😅 De cualquier forma me encantó el trabajo que realizó, muchas gracias 🤗👌💯',
  },
  {
    name: '@totalpie01',
    context: 'Instagram',
    body: 'Gracias, son todo lo que buscaba y más!!!',
  },
  {
    name: '@les_p35',
    context: 'Instagram · Recomendación',
    body: '@alesita_andrade amiga aparecen en la portada 😂 jejeje... Por si después quieren regalar uno, mi amigo @rorografo hace trabajos 10/10...',
  },
];
