/**
 * ÚNICO lugar com os resultados. Para adicionar uma categoria, inclua um objeto no fim da lista.
 * Dados extraídos de capturas do Google Forms (8 respostas por categoria) — sujeitos a atualização.
 * Colocações, empates e número de etapas de revelação são calculados a partir de `votes`.
 */
export interface Category {
  id: string;
  title: string;
  description?: string;
  /** Opcional: popcorn | banknote | utensils | eye-off | skull | crown (ver components/ui.tsx). */
  icon?: string;
  totalVotes: number;
  /** Participante -> quantidade de votos. Quem não aparece (ou tem 0) fica fora do pódio. */
  votes: Record<string, number>;
}

export const categories: Category[] = [
  {
    id: 'entretenimento',
    title: 'Quem mais gerou entretenimento no ano',
    icon: 'popcorn',
    totalVotes: 8,
    votes: { Aninha: 4, Luquinhas: 2, Rafinha: 2 },
  },
  {
    id: 'liso',
    title: 'O mais liso do ano',
    icon: 'banknote',
    totalVotes: 8,
    votes: { Rafinha: 3, Luquinhas: 2, Guga: 1, Bellinha: 1, Julinha: 1 },
  },
  {
    id: 'comilao',
    title: 'O mais comilão do ano',
    icon: 'utensils',
    totalVotes: 8,
    votes: { Guga: 6, Luquinhas: 2 },
  },
  {
    id: 'vergonha',
    title: 'Quem mais passou vergonha no ano',
    icon: 'eye-off',
    totalVotes: 8,
    votes: { Aninha: 2, Guga: 2, Luquinhas: 2, Rafinha: 2 },
  },
  {
    id: 'fodido',
    title: 'O fodido do ano',
    icon: 'skull',
    totalVotes: 8,
    votes: { Bellinha: 3, Luquinhas: 2, Aninha: 2, Guga: 1 },
  },
  {
    id: 'miss',
    title: 'Miss Autismo do ano',
    icon: 'crown',
    totalVotes: 8,
    votes: { Karlinha: 5, Bellinha: 2, Aninha: 1 },
  },
];
