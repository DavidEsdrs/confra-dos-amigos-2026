export interface Participant {
  name: string;
  /** Caminho da foto, ex.: "/participantes/aninha.jpeg" (arquivo em public/participantes). */
  photo?: string;
  /** Ponto de enquadramento do recorte quadrado (CSS object-position), ex.: "50% 20%". */
  focus?: string;
  /** Texto engraçado opcional, exibido no card. */
  caption?: string;
}

export const participants: Participant[] = [
  { name: 'Aninha', photo: '/participantes/aninha.jpeg', focus: '50% 12%' },
  { name: 'Gio', photo: '/participantes/gio.jpeg', focus: '50% 28%' },
  { name: 'Guga', photo: '/participantes/guga.jpeg', focus: '50% 30%' },
  { name: 'Bellinha', photo: '/participantes/bellinha.jpeg', focus: '55% 20%' },
  { name: 'Julinha', photo: '/participantes/julinha.jpeg', focus: '50% 38%' },
  { name: 'Karlinha', photo: '/participantes/karlinha.jpeg', focus: '52% 45%' },
  { name: 'Luquinhas', photo: '/participantes/luquinhas.jpeg', focus: '45% 30%' },
  { name: 'Rafinha', photo: '/participantes/rafinha.jpeg', focus: '50% 42%' },
];
