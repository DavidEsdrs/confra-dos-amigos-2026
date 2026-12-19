import type { Ref } from 'react';
import { ChevronsDown, Trophy } from 'lucide-react';
import { Burst, Star, iconFor } from './ui';
import { fmtPct, pad, type Episode as Ep, type Group } from '../lib/ranking';

const HDR = 56;

function Place({ g, shown }: { g: Group; shown: boolean }) {
  const first = g.position === 1;
  const tone = first ? 'bg-xmas text-white' : g.position === 2 ? 'bg-grinch text-pine' : 'bg-white text-pine';
  const size = first ? 'text-5xl sm:text-7xl' : g.position === 2 ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-5xl';
  const tilt = first ? '' : g.position === 2 ? 'rotate-1' : '-rotate-1';
  return (
    <div className={`relative col-start-1 row-start-1 w-full max-w-xl transition-all duration-500 ${shown ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'}`} aria-hidden={!shown}>
      <div className={`anim-pop relative rounded-[2rem] border-4 border-pine p-6 text-center shadow-[6px_6px_0_var(--color-pine)] ${tone} ${tilt} ${first ? 'sm:p-10' : ''}`}>
        {first && <Burst />}
        <div className="flex items-center justify-center gap-3">
          {first && <Trophy className="size-10 text-star" />}
          <span className="font-display text-7xl leading-none">{g.position}º</span>
          <span className="font-display text-2xl uppercase">lugar</span>
        </div>
        {g.names.length > 1 && <span className="mt-2 inline-block -rotate-3 rounded bg-star px-3 py-0.5 font-display text-lg uppercase text-pine">Empate</span>}
        <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1">
          {g.names.map((n) => (
            <li key={n} className={`break-words font-display uppercase leading-tight ${size}`}>{n}</li>
          ))}
        </ul>
        <p className="mt-3 font-bold">{g.votes} {g.votes === 1 ? 'voto' : 'votos'} · {fmtPct(g.pct)}%</p>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-black/15">
          <div className="bar h-full origin-left rounded-full bg-star" style={{ width: `${g.pct}%` }} />
        </div>
      </div>
    </div>
  );
}

interface Props { index: number; total: number; ep: Ep; raw: number; max: number; secRef: Ref<HTMLElement>; stageRef: Ref<HTMLDivElement> }

export function EpisodeView({ index, total, ep, raw, max, secRef, stageRef }: Props) {
  const { cat, groups, order } = ep;
  const n = order.length;
  const Icon = iconFor(cat.icon);
  const isLast = index === total - 1;
  return (
    <section id={`categoria-${index + 1}`} ref={secRef} className="relative">
      {/* 1. Abertura: só o nome da categoria, nenhum resultado */}
      <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-16 text-center" style={{ paddingTop: HDR + 48 }}>
        <Star className="absolute left-6 top-24 size-8 rotate-12" color="#7ac143" />
        <Star className="absolute right-8 top-40 size-6 -rotate-12" color="#d3171e" />
        <Star className="absolute bottom-32 left-10 size-7 -rotate-6" />
        <Star className="absolute bottom-24 right-6 size-9 rotate-6" color="#7ac143" />
        <span className="-rotate-3 bg-xmas px-4 py-1 font-display text-xl tracking-wide text-white shadow-[3px_3px_0_var(--color-pine)]">
          CATEGORIA {pad(index + 1)} / {pad(total)}
        </span>
        <Icon className="mt-8 size-14 text-grinch-dark" aria-hidden />
        <h2 className="mt-4 max-w-3xl break-words font-display text-[clamp(2.6rem,13vw,6.5rem)] uppercase leading-[.95]">{cat.title}</h2>
        {cat.description && <p className="mt-4 max-w-md text-lg">{cat.description}</p>}
        <p className="mt-10 font-bold">Role para descobrir os resultados</p>
        <ChevronsDown className="mt-1 size-8 text-xmas animate-[bob_1.6s_ease-in-out_infinite]" aria-hidden />
      </div>

      <div className="candy h-3" aria-hidden />

      {/* 2. Revelação: um palco “grudado” na tela; cada etapa tem 70svh de rolagem */}
      <div ref={stageRef} className="relative bg-white" style={{ height: `calc(${n * 70}svh + 100svh - ${HDR}px)` }}>
        <div className="sticky flex flex-col items-center justify-center gap-5 overflow-hidden px-4" style={{ top: HDR, height: `calc(100svh - ${HDR}px)` }}>
          {n === 0 ? (
            <p className="text-center font-display text-3xl uppercase">Ninguém recebeu votos nesta categoria.</p>
          ) : (
            <>
              <ul className="flex min-h-9 flex-wrap justify-center gap-2" aria-label="Colocações já reveladas">
                {order.map((g, k) => k < max - 1 && (
                  <li key={g.position} className={`rounded-full border-2 border-pine bg-paper px-3 py-1 text-sm font-bold transition-opacity duration-500 ${k < raw - 1 ? 'opacity-100' : 'opacity-0'}`}>
                    {g.position}º · {g.names.join(', ')}
                  </li>
                ))}
              </ul>
              <div className="relative grid w-full max-w-xl place-items-center">
                <div className={`col-start-1 row-start-1 text-center transition-opacity duration-500 ${raw === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
                  <p className="font-display text-[9rem] leading-none text-grinch-dark animate-[bob_1.6s_ease-in-out_infinite]">?</p>
                  <p className="font-bold">Quem vem aí? Continue rolando…</p>
                </div>
                {order.map((g, k) => k < max && <Place key={g.position} g={g} shown={k === raw - 1} />)}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="candy h-3" aria-hidden />

      {/* 3. Fim da categoria: gráfico completo só aparece aqui */}
      <div className="flex min-h-[85svh] flex-col items-center justify-center px-5 py-16 text-center">
        <h3 className="font-display text-4xl uppercase text-grinch-dark sm:text-5xl">Você chegou ao fim desta categoria.</h3>
        <ul className="mt-8 grid w-full max-w-md gap-3 text-left">
          {groups.flatMap((g) => g.names.map((name) => ({ name, g }))).map(({ name, g }) => (
            <li key={name}>
              <div className="flex justify-between font-bold"><span>{name}</span><span>{g.votes} · {fmtPct(g.pct)}%</span></div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-pine/10">
                <div className="h-full rounded-full bg-grinch" style={{ width: `${g.pct}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-12 font-bold">{isLast ? 'Continue rolando para ver o resumo da cerimônia.' : 'Continue rolando para descobrir a próxima categoria.'}</p>
        <ChevronsDown className="size-8 text-xmas animate-[bob_1.6s_ease-in-out_infinite]" aria-hidden />
      </div>
    </section>
  );
}
