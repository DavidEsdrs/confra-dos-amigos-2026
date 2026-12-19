import { ChevronsDown, ArrowUp } from 'lucide-react';
import { Lights, Star } from './ui';
import { participants } from '../data/participants';
import type { Episode } from '../lib/ranking';
import { pad } from '../lib/ranking';

export interface Ceremony { active: number; progress: number; label: string; raw: number[]; max: number[] }

export function ProgressHeader({ s, eps }: { s: Ceremony; eps: Episode[] }) {
  const on = s.active >= 0;
  return (
    <div className={`fixed inset-x-0 top-0 z-50 h-14 bg-pine text-white transition-transform duration-300 ${on ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="mx-auto flex h-full max-w-3xl items-center justify-between gap-3 px-4 pb-1">
        <span className="shrink-0 font-display text-lg tracking-wide">
          CATEGORIA {pad(Math.max(s.active, 0) + 1)} / {pad(eps.length)}
        </span>
        <span className="truncate text-right text-sm font-bold text-grinch">{s.label}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/20">
        <div className="h-full origin-left bg-grinch transition-transform duration-150" style={{ transform: `scaleX(${s.progress})` }} />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <header id="topo">
      <Lights />
      <h1 className="sr-only">Melhores do Ano 2026 — Confra dos Amigos</h1>
      <img
        src={`${import.meta.env.BASE_URL}capa.jpg`}
        width={1280}
        height={720}
        alt="Capa do evento: Melhores do Ano 2026, Confra dos Amigos, com os amigos montados como Grinchs natalinos"
        className="mx-auto block h-auto w-full max-w-5xl"
      />
      <div className="px-5 pb-12 pt-4 text-center">
        <p className="mx-auto max-w-md text-lg font-bold">Oito amigos, vinte categorias e nenhuma piedade. Hora de descobrir quem levou cada título.</p>
        <a href="#categorias" className="mt-5 inline-flex -rotate-1 items-center gap-2 rounded-full bg-xmas px-7 py-3 font-display text-xl tracking-wide text-white shadow-[4px_4px_0_var(--color-pine)] transition-transform hover:rotate-1 hover:scale-105 active:scale-95">
          Conhecer as categorias <ChevronsDown className="size-5" />
        </a>
      </div>
    </header>
  );
}

export function Participants() {
  return (
    <section id="participantes" className="candy-border border-y-8 border-double border-grinch bg-white px-5 py-16">
      <h2 className="text-center font-display text-5xl uppercase text-grinch-dark sm:text-6xl">Quem está na disputa</h2>
      <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
        {participants.map((p, i) => (
          <li key={p.name} className={`bg-paper p-2 pb-3 text-center shadow-[3px_4px_0_rgba(18,54,31,.25)] transition-transform hover:rotate-0 ${i % 2 ? 'rotate-2' : '-rotate-2'}`}>
            <div className={`grid aspect-square place-items-center overflow-hidden ${i % 2 ? 'bg-xmas' : 'bg-grinch'}`}>
              {p.photo ? (
                <img src={p.photo} alt={p.name} className="size-full object-cover" style={{ objectPosition: p.focus }} loading="lazy" />
              ) : (
                <span className="font-display text-7xl text-white">{p.name[0]}</span>
              )}
            </div>
            <p className="mt-2 font-display text-2xl uppercase">{p.name}</p>
            {p.caption && <p className="text-sm">{p.caption}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CategoryIndex({ eps }: { eps: Episode[] }) {
  return (
    <section id="categorias" className="px-5 py-16">
      <h2 className="text-center font-display text-5xl uppercase text-xmas sm:text-6xl">As categorias</h2>
      <p className="mx-auto mt-3 max-w-md text-center">Role a página para ir revelando cada resultado, do 3º ao 1º lugar. Ou pule direto para uma categoria:</p>
      <ol className="mx-auto mt-8 grid max-w-xl gap-3">
        {eps.map((e, i) => (
          <li key={e.cat.id}>
            <a href={`#categoria-${i + 1}`} className={`flex items-center gap-4 rounded-2xl border-2 border-pine bg-white px-4 py-3 font-bold shadow-[3px_3px_0_var(--color-pine)] transition-transform hover:-translate-y-0.5 ${i % 2 ? 'rotate-[.6deg]' : '-rotate-[.6deg]'}`}>
              <span className="font-display text-3xl text-grinch-dark">{pad(i + 1)}</span>
              <span>{e.cat.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Finale() {
  return (
    <footer className="relative overflow-hidden bg-pine px-5 pb-16 pt-20 text-center text-white">
      <div className="candy absolute inset-x-0 top-0 h-3" aria-hidden />
      <Star className="mx-auto size-14" />
      <h2 className="mt-4 font-display text-[clamp(2.8rem,12vw,6rem)] uppercase leading-none">Fim da cerimônia</h2>
      <p className="mx-auto mt-4 max-w-md text-lg">Todos os títulos foram entregues. Feliz Natal, galera, e até a próxima confra!</p>
      <a href="#topo" className="mt-8 inline-flex items-center gap-2 rounded-full bg-grinch px-6 py-3 font-display text-xl text-pine transition-transform hover:scale-105 active:scale-95">
        <ArrowUp className="size-5" /> Voltar para a capa
      </a>
      <p className="mx-auto mt-10 max-w-sm text-xs text-white/60">Resultados extraídos do Google Forms e sujeitos a atualização.</p>
    </footer>
  );
}
