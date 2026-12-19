import { Trophy } from 'lucide-react';
import { Avatar, Lights, Reveal, Star, personOf } from './ui';
import { fmtPct, pad, titlesByPerson, type Episode, type Title } from '../lib/ranking';

const tilts = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1', 'rotate-[1.5deg]', '-rotate-[1.5deg]', 'rotate-1'];
const tapes = ['bg-star/80', 'bg-xmas/70', 'bg-grinch/80'];

function Polaroid({ name, list, big, i }: { name: string; list: Title[]; big?: boolean; i: number }) {
  const p = personOf(name);
  const n = list.length;
  return (
    <figure className={`relative bg-white p-2 pb-3 shadow-[4px_5px_0_rgba(18,54,31,.25)] ${big ? 'w-full max-w-sm sm:p-3 sm:pb-5' : tilts[i % tilts.length]}`}>
      <span aria-hidden className={`absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 ${tapes[i % 3]}`} />
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-grinch">
          {p?.photo ? (
            <img src={p.photo} alt={name} loading="lazy" className="size-full object-cover" style={{ objectPosition: p.focus }} />
          ) : (
            <span className="grid size-full place-items-center font-display text-7xl text-white">{name[0]}</span>
          )}
        </div>
        <div aria-hidden className="absolute -right-4 -top-5 grid rotate-12 place-items-center">
          <Star className={big ? 'size-24' : 'size-16'} color="#d3171e" />
          <span className={`absolute font-display text-white ${big ? 'text-4xl' : 'text-2xl'}`}>{n}</span>
        </div>
      </div>
      <figcaption className="mt-2 text-center">
        <p className={`font-display uppercase leading-none ${big ? 'text-5xl' : 'text-3xl'}`}>{name}</p>
        <p className="mt-1 flex items-center justify-center gap-1 text-sm font-bold text-grinch-dark">
          {big && <Trophy className="size-4" />} {n} {n === 1 ? 'título' : 'títulos'}
        </p>
        <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
          {list.map((t, k) => (
            <li key={t.cat.id} className={`relative rounded-sm border border-pine/40 py-0.5 pl-4 pr-2 text-[11px] font-bold leading-tight before:absolute before:left-1.5 before:top-1/2 before:size-1.5 before:-translate-y-1/2 before:rounded-full before:border before:border-pine/40 ${k % 2 ? 'bg-xmas/15' : 'bg-grinch/25'}`}>
              {t.cat.short ?? t.cat.title}{t.tie && <span className="font-normal"> (empate)</span>}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

export function Summary({ eps }: { eps: Episode[] }) {
  const people = titlesByPerson(eps);
  const max = people[0]?.list.length ?? 0;
  const leaders = people.filter((x) => x.list.length === max);
  const others = people.filter((x) => x.list.length !== max);
  const votes = eps.reduce((a, e) => a + e.cat.totalVotes, 0);
  return (
    <section id="resumo" className="relative overflow-hidden bg-paper pb-24">
      <div className="candy h-3" aria-hidden />
      <Lights />
      <div className="px-5 pt-6 text-center">
        <p className="font-bold uppercase tracking-widest text-xmas">Apuração encerrada</p>
        <h2 className="mt-1 font-display text-[clamp(3rem,13vw,6rem)] uppercase leading-none text-grinch-dark">O mural dos campeões</h2>
        <p className="mx-auto mt-3 max-w-md text-lg">Quem levou mais títulos para casa neste ano. Cada etiqueta é uma categoria vencida.</p>
      </div>

      <div className="mx-auto mt-14 max-w-5xl px-5">
        <Reveal className="flex flex-wrap items-start justify-center gap-10">
          {leaders.map((x, i) => (
            <div key={x.name} className="flex w-full max-w-sm flex-col items-center">
              <span className="z-10 -mb-3 -rotate-2 bg-xmas px-4 py-1 font-display text-lg uppercase tracking-wide text-white shadow-[3px_3px_0_var(--color-pine)]">Mais títulos do ano</span>
              <Polaroid name={x.name} list={x.list} big i={i} />
            </div>
          ))}
        </Reveal>
        <div className="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-10">
          {others.map((x, i) => (
            <Reveal key={x.name} delay={(i % 4) * 90} className="w-[calc(50%-.5rem)] sm:w-[calc(33.333%-.7rem)] lg:w-[calc(25%-.8rem)]">
              <Polaroid name={x.name} list={x.list} i={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mx-auto mt-24 max-w-3xl px-4">
        <div className="-rotate-[.4deg] rounded-3xl border-4 border-pine bg-white p-5 shadow-[8px_8px_0_var(--color-pine)] sm:p-8">
          <h3 className="text-center font-display text-4xl uppercase text-xmas sm:text-5xl">A lista completa</h3>
          <p className="mx-auto mt-1 max-w-sm text-center text-sm">Toque numa categoria para rever a revelação.</p>
          <ol className="mt-5">
            {eps.map((e, i) => {
              const g = e.groups[0];
              if (!g) return null;
              return (
                <li key={e.cat.id} className="border-b border-dashed border-pine/25 py-3 last:border-0">
                  <div className="sm:flex sm:items-center sm:gap-3">
                    <a href={`#categoria-${i + 1}`} className="flex items-baseline gap-2 font-bold hover:text-xmas sm:flex-1">
                      <span className="font-display text-xl text-grinch-dark">{pad(i + 1)}</span>
                      <span>{e.cat.title}</span>
                      <span aria-hidden className="mb-1 hidden min-w-4 flex-1 border-b-2 border-dotted border-pine/30 sm:block" />
                    </a>
                    <div className="mt-1.5 flex items-center gap-2 sm:mt-0 sm:max-w-[55%] sm:justify-end">
                      <div className="flex shrink-0 -space-x-2">
                        {g.names.map((n) => <Avatar key={n} name={n} className="size-9" />)}
                      </div>
                      <p className="font-display text-xl uppercase leading-tight">
                        {g.names.join(' + ')}
                        <span className="ml-1.5 font-serif text-sm normal-case text-pine/70">{g.votes} {g.votes === 1 ? 'voto' : 'votos'} · {fmtPct(g.pct)}%</span>
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 text-center text-xs text-pine/70">{eps.length} categorias · {votes} votos apurados</p>
        </div>
      </Reveal>
    </section>
  );
}
