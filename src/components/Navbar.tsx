import { Flame } from 'lucide-react';

const NAV_LINKS = [
  { href: '#nosotros', label: 'Quiénes Somos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#modelos', label: 'Modelos' },
  { href: '#testimonios', label: 'Reseñas' },
];

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-rose-900/30 bg-[#08020b]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-500/40 bg-gradient-to-br from-rose-700 to-purple-900 shadow-lg shadow-rose-950/60">
            <Flame className="h-4 w-4 text-rose-100" />
          </span>
          <div className="leading-none">
            <span className="font-editorial block text-lg font-bold tracking-wide text-white">
              JRZ Renta Pasión
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-300/80">
              Agencia de Compañía
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-zinc-300 transition-colors hover:text-rose-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#modelos"
          className="rounded-full border border-rose-500/50 bg-gradient-to-r from-rose-700 to-purple-800 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-rose-950/60 transition-all hover:from-rose-600 hover:to-purple-700"
        >
          Reservar
        </a>
      </div>
    </nav>
  );
}
