import { ArrowDownRight, Flame, Sparkles } from 'lucide-react';
import type { HeroContent } from '../services/agencyService';

interface HeroHeaderProps {
  content: HeroContent;
}

export function HeroHeader({ content }: HeroHeaderProps) {
  return (
    <header
      id="inicio"
      className="relative overflow-hidden border-b border-rose-900/30 px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-28 lg:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(190,18,60,0.22),transparent_58%)]" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-950/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-200 backdrop-blur-sm">
          <Flame className="h-3.5 w-3.5 text-rose-400" />
          <span>{content.badge}</span>
          <Sparkles className="h-3.5 w-3.5 text-purple-300" />
        </div>

        <h1 className="bg-gradient-to-b from-white via-rose-100 to-rose-400 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl">
          {content.title}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-xl">
          {content.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#modelos"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 via-rose-700 to-purple-800 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-rose-950/60 transition-all hover:scale-[1.02] hover:from-rose-500 hover:to-purple-700"
          >
            Explorar Catálogo
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#paquetes"
            className="inline-flex items-center gap-2 rounded-full border border-purple-700/60 bg-purple-950/30 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-zinc-200 transition-colors hover:border-rose-500/60 hover:text-white"
          >
            Ver Paquetes y Tarifas
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-rose-900/30 pt-10 sm:grid-cols-4">
          {content.stats.map((stat) => (
            <div key={stat.label} className="px-2">
              <p className="font-editorial text-3xl font-bold text-rose-400 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
