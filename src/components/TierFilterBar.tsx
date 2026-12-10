import type { PackageTierId } from '../types/rental.types';

interface TierFilterBarProps {
  activeTier: PackageTierId | 'all';
  onSelectTier: (tier: PackageTierId | 'all') => void;
}

const FILTER_OPTIONS: Array<{ id: PackageTierId | 'all'; label: string }> = [
  { id: 'all', label: 'Todo el Catálogo' },
  { id: 'premium', label: 'Premium' },
  { id: 'extra', label: 'Extra (Estándar)' },
  { id: 'charral', label: 'Charral (Baratico)' },
];

export function TierFilterBar({ activeTier, onSelectTier }: TierFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {FILTER_OPTIONS.map((option) => {
        const isActive = activeTier === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectTier(option.id)}
            className={`cursor-pointer rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all ${
              isActive
                ? 'bg-gradient-to-r from-rose-600 to-purple-700 text-white shadow-lg shadow-rose-950/60'
                : 'border border-purple-800/60 bg-purple-950/30 text-zinc-300 hover:border-rose-500/60 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
