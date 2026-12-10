import { AlertTriangle, Check, Crown } from 'lucide-react';
import type { PackageTierId, RentalPackage } from '../types/rental.types';

interface PackagesSectionProps {
  packages: RentalPackage[];
  onSelectTier: (tier: PackageTierId) => void;
}

export function PackagesSection({ packages, onSelectTier }: PackagesSectionProps) {
  return (
    <section
      id="paquetes"
      className="border-b border-purple-950/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
            Paquetes de Alquiler
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Tarifas ajustadas a tu nivel de dignidad
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Desde acompañamiento con falsa elegancia hasta opciones de liquidación
            para cuando solo queda sobrevivir la quincena.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col rounded-2xl border p-7 transition-all duration-300 ${
                pkg.featured
                  ? 'border-rose-500/70 bg-gradient-to-b from-rose-950/50 via-[#17061e] to-[#0c0310] shadow-2xl shadow-rose-950/50 lg:-translate-y-2'
                  : 'glass-panel border-purple-900/50 hover:border-purple-600/70'
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-600 to-purple-700 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-lg">
                    <Crown className="h-3.5 w-3.5" />
                    Más Solicitado
                  </span>
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-rose-400">
                  {pkg.subtitle}
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-white">{pkg.name}</h3>
                <p className="mt-2 text-sm text-zinc-300">{pkg.tagline}</p>
              </div>

              <div className="my-6 flex items-baseline gap-2 border-y border-purple-900/50 py-4">
                <span className="font-editorial text-4xl font-black text-white">
                  x{pkg.multiplier}
                </span>
                <span className="text-xs uppercase tracking-wider text-zinc-400">
                  multiplicador sobre tarifa base del modelo
                </span>
              </div>

              <ul className="flex-1 space-y-3 text-sm text-zinc-300">
                {pkg.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-2 rounded-xl border border-rose-900/40 bg-black/40 p-3 text-xs text-rose-200/80">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                <span>{pkg.warningNote}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(pkg.id)}
                className={`mt-6 w-full cursor-pointer rounded-xl py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                  pkg.featured
                    ? 'bg-gradient-to-r from-rose-600 to-purple-700 text-white shadow-lg shadow-rose-950/60 hover:from-rose-500 hover:to-purple-600'
                    : 'border border-purple-700/70 bg-purple-950/40 text-zinc-100 hover:border-rose-500/70 hover:bg-rose-950/40'
                }`}
              >
                Ver modelos {pkg.name.replace('Paquete ', '')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
