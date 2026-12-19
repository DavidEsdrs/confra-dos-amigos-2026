export interface Participant {
  name: string;
  /** Caminho da foto, ex.: "/participantes/aninha.jpg" (arquivo em public/participantes). */
  photo?: string;
  /** Texto engraçado opcional, exibido no card. */
  caption?: string;
}

export const participants: Participant[] = [
  { name: 'Aninha', photo: '/participantes/aninha.jpeg' },
  { name: 'Gio', photo: '/participantes/gio.jpeg' },
  { name: 'Guga', photo: '/participantes/guga.jpeg' },
  { name: 'Bellinha', photo: '/participantes/bellinha.jpeg'},
  { name: 'Julinha', photo: '/participantes/julinha.jpeg' },
  { name: 'Karlinha', photo: '/participantes/karlinha.jpeg' },
  { name: 'Luquinhas', photo: '/participantes/luquinhas.jpeg' },
  { name: 'Rafinha', photo: '/participantes/rafinha.jpeg' },
];
