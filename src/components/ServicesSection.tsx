import {
  EyeOff,
  Flame,
  HeartCrack,
  Moon,
  Users,
  Wine,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceOption } from '../types/rental.types';

interface ServicesSectionProps {
  services: ServiceOption[];
}

const SERVICE_ICONS: Record<ServiceOption['iconName'], LucideIcon> = {
  wine: Wine,
  flame: Flame,
  users: Users,
  moon: Moon,
  eyeOff: EyeOff,
  heartCrack: HeartCrack,
};

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      id="servicios"
      className="border-b border-purple-950/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
            Tipos de Servicios
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Experiencias diseñadas para tu crisis emocional
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Cada modalidad de renta compañía se puede combinar con cualquier modelo
            de nuestro catálogo al momento de formalizar tu contrato.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <div
                key={service.id}
                className="glass-panel group flex flex-col rounded-2xl border border-purple-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-900/70 to-purple-950/80 text-rose-300 ring-1 ring-rose-500/30">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-purple-800/70 bg-purple-950/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-300">
                  {service.description}
                </p>

                <p className="mt-4 border-l-2 border-rose-500/60 pl-3 text-xs italic text-rose-200/85">
                  “{service.darkJoke}”
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-purple-900/40 pt-4 text-xs">
                  <span className="text-zinc-400">Suplemento de servicio</span>
                  <span className="font-bold text-rose-400">
                    +${service.surcharge} MXN
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
