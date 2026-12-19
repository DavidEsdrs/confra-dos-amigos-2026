export interface Participant {
  name: string;
  /** Caminho da foto, ex.: "/participantes/aninha.jpg" (arquivo em public/participantes). */
  photo?: string;
  /** Texto engraçado opcional, exibido no card. */
  caption?: string;
}

export const participants: Participant[] = [
  { name: 'Aninha' },
  { name: 'Gio' },
  { name: 'Guga' },
  { name: 'Bellinha' },
  { name: 'Julinha' },
  { name: 'Karlinha' },
  { name: 'Luquinhas' },
  { name: 'Rafinha' },
];
