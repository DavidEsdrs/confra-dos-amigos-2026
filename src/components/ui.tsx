import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { participants } from '../data/participants';
import { Popcorn, Banknote, Utensils, EyeOff, Skull, Crown, Pill, Smartphone, Sofa, Palette, Drama, Megaphone, Ghost, Clock, Beer, Bomb, Shuffle, Glasses, PartyPopper, Star as StarFallback, type LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  popcorn: Popcorn, banknote: Banknote, utensils: Utensils, 'eye-off': EyeOff, skull: Skull, crown: Crown,
  pill: Pill, smartphone: Smartphone, sofa: Sofa, palette: Palette, drama: Drama, megaphone: Megaphone, ghost: Ghost,
  clock: Clock, beer: Beer, bomb: Bomb, shuffle: Shuffle, glasses: Glasses, 'party-popper': PartyPopper,
};
export const iconFor = (key?: string): LucideIcon => (key && icons[key]) || StarFallback;

export function Star({ className = '', color = '#f7c53b', style }: { className?: string; color?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} style={{ fill: color, ...style }}>
      <path d="M12 1.5l3.1 7 7.4.7-5.6 5 1.7 7.3L12 17.6 5.4 21.5l1.7-7.3-5.6-5 7.4-.7z" />
    </svg>
  );
}

/** Varal de luzes: estrelinhas piscando penduradas num fio. */
export function Lights() {
  const n = 14;
  const wave = Array.from({ length: n }, (_, i) => `Q${i * 100 + 50} 34 ${i * 100 + 100} 6`).join(' ');
  return (
    <div aria-hidden className="relative h-12 w-full overflow-hidden">
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${n * 100} 48`} preserveAspectRatio="none">
        <path d={`M0 6 ${wave}`} fill="none" stroke="#8a6a3b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: n }, (_, i) => (
        <Star
          key={i}
          className="absolute size-6"
          color={i % 3 === 1 ? '#d3171e' : i % 3 === 2 ? '#7ac143' : '#f7c53b'}
          style={{ left: `calc(${((i + 0.5) / n) * 100}% - 12px)`, top: 12, animation: `twinkle ${1.6 + (i % 4) * 0.3}s ease-in-out ${i * 0.15}s infinite` }}
        />
      ))}
    </div>
  );
}

/** Explosão de estrelinhas, usada uma única vez na revelação do 1º lugar. */
export function Burst() {
  const colors = ['#d3171e', '#7ac143', '#f7c53b'];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const d = 110 + (i % 3) * 50;
        return (
          <Star
            key={i}
            className="absolute size-6"
            color={colors[i % 3]}
            style={{ '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px`, animation: `fly 1.5s ease-out ${0.25 + i * 0.02}s both` } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

const byName = new Map(participants.map((p) => [p.name, p]));
export const personOf = (name: string) => byName.get(name);

export function Avatar({ name, className = 'size-10' }: { name: string; className?: string }) {
  const p = byName.get(name);
  const ring = `${className} shrink-0 rounded-full border-2 border-white shadow ring-1 ring-pine/30`;
  return p?.photo ? (
    <img src={p.photo} alt={name} title={name} loading="lazy" className={`${ring} object-cover`} style={{ objectPosition: p.focus }} />
  ) : (
    <span title={name} className={`${ring} grid place-items-center bg-grinch font-display text-white`}>{name[0]}</span>
  );
}

/** Entrada suave quando o bloco aparece na tela (uma única vez). */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ${on ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} ${className}`}>
      {children}
    </div>
  );
}
