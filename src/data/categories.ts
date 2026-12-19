/**
 * ÚNICO lugar com os resultados. Para adicionar uma categoria, inclua um objeto no fim da lista.
 * Dados extraídos de capturas do Google Forms (8 respostas por categoria) — sujeitos a atualização.
 * Colocações, empates e número de etapas de revelação são calculados a partir de `votes`.
 */
export interface Category {
  id: string;
  title: string;
  description?: string;
  /** Opcional: chave de ícone (ver components/ui.tsx). */
  icon?: string;
  totalVotes: number;
  /** Participante -> quantidade de votos. Quem não aparece (ou tem 0) fica fora do pódio. */
  votes: Record<string, number>;
}

export const categories: Category[] = [
  { id: 'entretenimento', title: 'Quem mais gerou entretenimento no ano', icon: 'popcorn', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 2, Rafinha: 2 } },
  { id: 'liso', title: 'O mais liso do ano', icon: 'banknote', totalVotes: 8, votes: { Rafinha: 3, Luquinhas: 2, Guga: 1, Bellinha: 1, Julinha: 1 } },
  { id: 'comilao', title: 'O mais comilão do ano', icon: 'utensils', totalVotes: 8, votes: { Guga: 6, Luquinhas: 2 } },
  { id: 'vergonha', title: 'Quem mais passou vergonha no ano', icon: 'eye-off', totalVotes: 8, votes: { Aninha: 2, Guga: 2, Luquinhas: 2, Rafinha: 2 } },
  { id: 'fodido', title: 'O fodido do ano', icon: 'skull', totalVotes: 8, votes: { Bellinha: 3, Luquinhas: 2, Aninha: 2, Guga: 1 } },
  { id: 'miss', title: 'Miss Autismo do ano', icon: 'crown', totalVotes: 8, votes: { Karlinha: 5, Bellinha: 2, Aninha: 1 } },
  { id: 'medicacao', title: 'O mais viciado em medicação controlada', icon: 'pill', totalVotes: 8, votes: { Bellinha: 4, Luquinhas: 3, Rafinha: 1 } },
  { id: 'online', title: 'O mais cronicamente online do ano', icon: 'smartphone', totalVotes: 8, votes: { Luquinhas: 2, Gio: 2, Aninha: 2, Guga: 1, Rafinha: 1 } },
  { id: 'desocupado', title: 'O mais desocupado do ano', icon: 'sofa', totalVotes: 8, votes: { Rafinha: 4, Guga: 3, Luquinhas: 1 } },
  { id: 'hobby', title: 'Melhor hobby do ano', icon: 'palette', totalVotes: 8, votes: { Julinha: 5, Gio: 2, Rafinha: 1 } },
  { id: 'performatico', title: 'O mais performático do ano', icon: 'drama', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 2, Bellinha: 1, Rafinha: 1 } },
  { id: 'estagiario', title: 'Estagiário do Léo Dias (o mais fofoqueiro do ano)', icon: 'megaphone', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 1, Rafinha: 1, Guga: 1, Bellinha: 1 } },
  { id: 'sumido', title: 'O mais sumido do ano', icon: 'ghost', totalVotes: 8, votes: { Karlinha: 3, Luquinhas: 2, Gio: 2, Bellinha: 1 } },
  { id: 'protagonista', title: 'O protagonista do ano', icon: 'star', totalVotes: 8, votes: { Aninha: 6, Julinha: 1, Rafinha: 1 } },
  { id: 'atrasado', title: 'O mais atrasado do ano', icon: 'clock', totalVotes: 8, votes: { Julinha: 7, Aninha: 1 } },
  { id: 'bebado', title: 'O mais bêbado do ano', icon: 'beer', totalVotes: 8, votes: { Guga: 5, Rafinha: 3 } },
  { id: 'merda', title: 'O que mais fez merda no ano', icon: 'bomb', totalVotes: 8, votes: { Rafinha: 3, Luquinhas: 3, Aninha: 1, Guga: 1 } },
  { id: 'plot-twist', title: 'Maior plot twist do ano', icon: 'shuffle', totalVotes: 8, votes: { Aninha: 5, Rafinha: 2, Julinha: 1 } },
  { id: 'senhora', title: 'A mais senhora do grupo', icon: 'glasses', totalVotes: 8, votes: { Karlinha: 6, Gio: 1, Aninha: 1 } },
  { id: 'animada', title: 'A mais animada do ano', icon: 'party-popper', totalVotes: 8, votes: { Rafinha: 4, Aninha: 4 } },
];
