/**
 * ÚNICO lugar com os resultados. Para adicionar uma categoria, inclua um objeto no fim da lista.
 * Dados extraídos de capturas do Google Forms (8 respostas por categoria) — sujeitos a atualização.
 * Colocações, empates e número de etapas de revelação são calculados a partir de `votes`.
 */
export interface Category {
  id: string;
  title: string;
  /** Nome curto, usado nas etiquetas do resumo final. */
  short?: string;
  description?: string;
  /** Opcional: chave de ícone (ver components/ui.tsx). */
  icon?: string;
  totalVotes: number;
  /** Participante -> quantidade de votos. Quem não aparece (ou tem 0) fica fora do pódio. */
  votes: Record<string, number>;
}

export const categories: Category[] = [
  { id: 'entretenimento', title: 'Quem mais gerou entretenimento no ano', short: 'Entretenimento', icon: 'popcorn', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 2, Rafinha: 2 } },
  { id: 'liso', title: 'O mais liso do ano', short: 'O mais liso', icon: 'banknote', totalVotes: 8, votes: { Rafinha: 3, Luquinhas: 2, Guga: 1, Bellinha: 1, Julinha: 1 } },
  { id: 'comilao', title: 'O mais comilão do ano', short: 'O mais comilão', icon: 'utensils', totalVotes: 8, votes: { Guga: 6, Luquinhas: 2 } },
  { id: 'vergonha', title: 'Quem mais passou vergonha no ano', short: 'Passou vergonha', icon: 'eye-off', totalVotes: 8, votes: { Aninha: 2, Guga: 2, Luquinhas: 2, Rafinha: 2 } },
  { id: 'fodido', title: 'O fodido do ano', short: 'O fodido', icon: 'skull', totalVotes: 8, votes: { Bellinha: 3, Luquinhas: 2, Aninha: 2, Guga: 1 } },
  { id: 'miss', title: 'Miss Autismo do ano', short: 'Miss Autismo', icon: 'crown', totalVotes: 8, votes: { Karlinha: 5, Bellinha: 2, Aninha: 1 } },
  { id: 'medicacao', title: 'O mais viciado em medicação controlada', short: 'Medicação controlada', icon: 'pill', totalVotes: 8, votes: { Bellinha: 4, Luquinhas: 3, Rafinha: 1 } },
  { id: 'online', title: 'O mais cronicamente online do ano', short: 'Cronicamente online', icon: 'smartphone', totalVotes: 8, votes: { Luquinhas: 2, Gio: 2, Aninha: 2, Guga: 1, Rafinha: 1 } },
  { id: 'desocupado', title: 'O mais desocupado do ano', short: 'O mais desocupado', icon: 'sofa', totalVotes: 8, votes: { Rafinha: 4, Guga: 3, Luquinhas: 1 } },
  { id: 'hobby', title: 'Melhor hobby do ano', short: 'Melhor hobby', icon: 'palette', totalVotes: 8, votes: { Julinha: 5, Gio: 2, Rafinha: 1 } },
  { id: 'performatico', title: 'O mais performático do ano', short: 'O mais performático', icon: 'drama', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 2, Bellinha: 1, Rafinha: 1 } },
  { id: 'estagiario', title: 'Estagiário do Léo Dias (o mais fofoqueiro do ano)', short: 'Estagiário do Léo Dias', icon: 'megaphone', totalVotes: 8, votes: { Aninha: 4, Luquinhas: 1, Rafinha: 1, Guga: 1, Bellinha: 1 } },
  { id: 'sumido', title: 'O mais sumido do ano', short: 'O mais sumido', icon: 'ghost', totalVotes: 8, votes: { Karlinha: 3, Luquinhas: 2, Gio: 2, Bellinha: 1 } },
  { id: 'protagonista', title: 'O protagonista do ano', short: 'O protagonista', icon: 'star', totalVotes: 8, votes: { Aninha: 6, Julinha: 1, Rafinha: 1 } },
  { id: 'atrasado', title: 'O mais atrasado do ano', short: 'O mais atrasado', icon: 'clock', totalVotes: 8, votes: { Julinha: 7, Aninha: 1 } },
  { id: 'bebado', title: 'O mais bêbado do ano', short: 'O mais bêbado', icon: 'beer', totalVotes: 8, votes: { Guga: 5, Rafinha: 3 } },
  { id: 'merda', title: 'O que mais fez merda no ano', short: 'Fez merda', icon: 'bomb', totalVotes: 8, votes: { Rafinha: 3, Luquinhas: 3, Aninha: 1, Guga: 1 } },
  { id: 'plot-twist', title: 'Maior plot twist do ano', short: 'Plot twist', icon: 'shuffle', totalVotes: 8, votes: { Aninha: 5, Rafinha: 2, Julinha: 1 } },
  { id: 'senhora', title: 'A mais senhora do grupo', short: 'A mais senhora', icon: 'glasses', totalVotes: 8, votes: { Karlinha: 6, Gio: 1, Aninha: 1 } },
  { id: 'animada', title: 'A mais animada do ano', short: 'A mais animada', icon: 'party-popper', totalVotes: 8, votes: { Rafinha: 4, Aninha: 4 } },
];
