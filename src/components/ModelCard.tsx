import { Flame, Sparkles } from 'lucide-react';
import type { ModelWithImage } from '../services/modelService';
import type { PackageTierId } from '../types/rental.types';

interface ModelCardProps {
  model: ModelWithImage;
  onRent: (model: ModelWithImage) => void;
}

const TIER_LABELS: Record<PackageTierId, { text: string; classes: string }> = {
  premium: {
    text: 'Premium VIP',
    classes: 'bg-rose-600/90 text-white border-rose-400/50',
  },
  extra: {
    text: 'Extra',
    classes: 'bg-purple-700/90 text-purple-100 border-purple-400/40',
  },
  charral: {
    text: 'Charral',
    classes: 'bg-zinc-900/90 text-rose-200 border-rose-900/70',
  },
};

export function ModelCard({ model, onRent }: ModelCardProps) {
  const tierBadge = TIER_LABELS[model.tier];

  return (
    <article className="glass-panel group flex flex-col overflow-hidden rounded-2xl border border-purple-900/50 shadow-2xl shadow-black/60 transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-500/60 hover:shadow-rose-950/40">
      <div className="relative aspect-[4/4.5] overflow-hidden bg-[#0a020d]">
        <img
          src={model.imageUrl}
          alt={model.stageName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#110415] to-transparent" />
        <span
          className={`absolute top-3.5 right-3.5 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md ${tierBadge.classes}`}
        >
          {tierBadge.text}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-2xl font-bold tracking-tight text-white">
            {model.stageName}
          </h3>
          <span className="text-sm font-bold text-rose-400">
            ${model.sessionRate}{' '}
            <span className="text-[11px] font-normal text-zinc-400">/ cita</span>
          </span>
        </div>

        <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300">
          {model.physicalDescription}
        </p>

        <p className="mt-3.5 flex-1 text-sm leading-relaxed text-zinc-300">
          {model.parodyBio}
        </p>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-purple-900/50 bg-black/35 px-3.5 py-2.5 text-xs text-rose-200/90">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
          <span>{model.specs.highlight}</span>
        </div>

        <button
          type="button"
          onClick={() => onRent(model)}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 to-purple-700 px-4 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-rose-950/50 transition-all hover:from-rose-500 hover:to-purple-600 active:scale-[0.98]"
        >
          <Flame className="h-4 w-4" />
          Contratar a {model.stageName}
        </button>
      </div>
    </article>
  );
}
