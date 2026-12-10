import { EyeOff, ShieldAlert, Skull } from 'lucide-react';
import type { AboutContent } from '../services/agencyService';

interface AboutSectionProps {
  content: AboutContent;
}

const PILLAR_ICONS = [EyeOff, Skull, ShieldAlert];

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section
      id="nosotros"
      className="border-b border-purple-950/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
              {content.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              {content.title}
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {content.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            {content.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="glass-panel flex flex-col rounded-2xl border border-purple-900/50 p-6 transition-colors hover:border-rose-500/40"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-950/50 text-rose-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
