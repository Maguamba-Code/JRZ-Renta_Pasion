import { Quote, ShieldAlert, Star } from 'lucide-react';
import type { TestimonialItem } from '../types/rental.types';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section
      id="testimonios"
      className="border-b border-purple-950/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-400">
            Reseñas Verificadas (Más o Menos)
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Lo que dicen nuestros clientes resignados
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="glass-panel flex flex-col rounded-2xl border border-purple-900/50 p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <Quote className="h-6 w-6 text-rose-500/60" />
                <div className="flex items-center gap-0.5 text-rose-400">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-rose-400" />
                  ))}
                </div>
              </div>

              <blockquote className="flex-1 text-sm leading-relaxed text-zinc-300">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-6 border-t border-purple-900/40 pt-4">
                <p className="text-sm font-bold text-white">{item.author}</p>
                <p className="text-xs text-zinc-400">{item.role}</p>
                <span className="mt-2 inline-block rounded-full border border-rose-800/60 bg-rose-950/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                  Alquiló a: {item.modelRented}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 rounded-2xl border border-rose-900/50 bg-rose-950/25 p-6 sm:flex-row sm:items-center">
          <ShieldAlert className="h-7 w-7 shrink-0 text-rose-400" />
          <p className="text-xs leading-relaxed text-rose-200/85 sm:text-sm">
            <strong className="text-white">Letra Chica & Aviso Paródico:</strong>{' '}
            JRZ Renta Pasión es una broma interna de oficina con humor negro. Ningún
            modelo está realmente en renta, no procesamos pagos reales y si alguien de
            Recursos Humanos pregunta, tú nunca viste esta página.
          </p>
        </div>
      </div>
    </section>
  );
}
