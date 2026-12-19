import { useEffect, useMemo, useRef, useState } from 'react';
import { categories } from './data/categories';
import { buildEpisodes } from './lib/ranking';
import { EpisodeView } from './components/Episode';
import { Summary } from './components/Summary';
import { CategoryIndex, Ceremony, Finale, Hero, Participants, ProgressHeader } from './components/Sections';

const HDR = 56; // altura do cabeçalho fixo (px)
const STEP = 0.7; // rolagem (em alturas de tela) por etapa de revelação
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function App() {
  const eps = useMemo(() => buildEpisodes(categories), []);
  const secs = useRef<(HTMLElement | null)[]>([]);
  const stages = useRef<(HTMLDivElement | null)[]>([]);
  const [s, setS] = useState<Ceremony>({ active: -1, progress: 0, label: '', raw: eps.map(() => 0), max: eps.map(() => 0) });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const raw = eps.map((e, i) => {
        const st = stages.current[i];
        const n = e.order.length;
        if (!st || !n) return 0;
        const t = HDR - st.getBoundingClientRect().top; // quanto já rolou depois que o palco grudou
        return t < 0 ? 0 : clamp(Math.floor(t / (STEP * vh)) + 1, 0, n);
      });
      let active = -1, progress = 0, label = '';
      eps.forEach((e, i) => {
        const sec = secs.current[i];
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.top > vh * 0.5 || r.bottom <= vh * 0.5) return;
        active = i;
        progress = clamp(-r.top / Math.max(r.height - vh, 1), 0, 1);
        const st = stages.current[i]!.getBoundingClientRect();
        if (st.top > vh * 0.6) label = 'Apresentação da categoria';
        else if (!e.order.length) label = 'Sem votos';
        else if (st.bottom <= vh) label = 'Categoria concluída';
        else if (raw[i] === 0) label = 'Suspense…';
        else label = `Revelando ${e.order[raw[i] - 1].position}º lugar`;
      });
      setS((p) => {
        const max = p.max.map((m, i) => Math.max(m, raw[i]));
        const same = p.active === active && p.label === label && Math.abs(p.progress - progress) < 0.004 && p.raw.join() === raw.join() && p.max.join() === max.join();
        return same ? p : { active, progress, label, raw, max };
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [eps]);

  return (
    <>
      <ProgressHeader s={s} eps={eps} />
      <Hero />
      <Participants />
      <CategoryIndex eps={eps} />
      {eps.map((ep, i) => (
        <EpisodeView
          key={ep.cat.id}
          index={i}
          total={eps.length}
          ep={ep}
          raw={s.raw[i]}
          max={s.max[i]}
          secRef={(el) => { secs.current[i] = el; }}
          stageRef={(el) => { stages.current[i] = el; }}
        />
      ))}
      <Summary eps={eps} />
      <Finale />
    </>
  );
}
