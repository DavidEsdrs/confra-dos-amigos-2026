import type { Category } from '../data/categories';

export interface Group {
  /** Classificação por competição: 1, 1, 3... */
  position: number;
  votes: number;
  names: string[];
  pct: number;
}

export interface Episode {
  cat: Category;
  /** Todos os que receberam voto, do mais votado ao menos votado. */
  groups: Group[];
  /** Etapas de revelação: pódio (posições 1 a 3) do último para o primeiro lugar. */
  order: Group[];
}

export function rank(votes: Record<string, number>, total: number): Group[] {
  const entries = Object.entries(votes).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const groups: Group[] = [];
  entries.forEach(([name, v], i) => {
    const last = groups[groups.length - 1];
    if (last && last.votes === v) last.names.push(name);
    else groups.push({ position: i + 1, votes: v, names: [name], pct: total ? (v / total) * 100 : 0 });
  });
  return groups;
}

export function buildEpisodes(cats: Category[]): Episode[] {
  return cats.map((cat) => {
    const sum = Object.values(cat.votes).reduce((a, b) => a + b, 0);
    if (sum !== cat.totalVotes) console.warn(`[${cat.id}] soma dos votos (${sum}) difere de totalVotes (${cat.totalVotes})`);
    const groups = rank(cat.votes, cat.totalVotes);
    return { cat, groups, order: groups.filter((g) => g.position <= 3).reverse() };
  });
}

export const fmtPct = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
export const pad = (n: number) => String(n).padStart(2, '0');

export interface Title { index: number; cat: Category; tie: boolean }

/** Títulos (1º lugar) de cada participante, do que mais ganhou para o que menos ganhou. */
export function titlesByPerson(eps: Episode[]) {
  const map = new Map<string, Title[]>();
  eps.forEach((e, index) => {
    const g = e.groups[0];
    g?.names.forEach((n) => map.set(n, [...(map.get(n) ?? []), { index, cat: e.cat, tie: g.names.length > 1 }]));
  });
  return [...map.entries()]
    .map(([name, list]) => ({ name, list }))
    .sort((a, b) => b.list.length - a.list.length || a.name.localeCompare(b.name));
}
