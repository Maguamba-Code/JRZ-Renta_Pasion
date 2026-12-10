import { Flame } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050107] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-purple-950/60 pb-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-700 to-purple-900">
                <Flame className="h-4 w-4 text-rose-100" />
              </span>
              <span className="font-editorial text-xl font-bold text-white">
                JRZ Renta Pasión
              </span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400">
              Agencia clandestina de renta compañía y sátira corporativa. Soluciones
              dudosas para noches largas y autoestimas frágiles.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-rose-400">
              Secciones
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#nosotros" className="hover:text-white">
                  Quiénes Somos
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white">
                  Tipos de Servicios
                </a>
              </li>
              <li>
                <a href="#paquetes" className="hover:text-white">
                  Paquetes de Alquiler
                </a>
              </li>
              <li>
                <a href="#modelos" className="hover:text-white">
                  Catálogo de Modelos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-rose-400">
              Línea de Emergencia Nocturna
            </h4>
            <p className="mt-3 text-xs text-zinc-400">
              Atención 24/7 solo si la quincena ya cayó.
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-rose-300">
              01-800-SIN-DIGNIDAD
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              secretaria.clandestina@jrz-parodia.local
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} JRZ Renta Pasión. Todos los derechos reservados (excepto tu dignidad).</p>
          <p>Sitio 100% paródico para broma interna.</p>
        </div>
      </div>
    </footer>
  );
}
