import { useState } from 'react';
// Descomenta la siguiente línea cuando guardes el logo en src/assets/img/
// import logoAG from '../../assets/img/logo-ag.svg';

const NAV_LINKS = [
  { label: 'EXPERIENCIA', href: '#experiencia' },
  { label: 'PROYECTOS', href: '#proyectos' },
  { label: 'CONTACTO', href: '#contacto' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-[6px] border-black bg-gradient-to-r from-[#ff9447] via-[#e15b4f] to-[#4b003b] text-white shadow-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Logo / Monograma AG */}
        <a
          href="#inicio"
          aria-label="Ir al inicio - Ana"
          className="flex shrink-0 items-center transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {/* Opción A: Usando imagen importada
          <img
            src={logoAG}
            alt="Logo AG"
            className="h-12 w-auto object-contain"
          />
          */}

          {/* Opción B: Fallback tipográfico fiel al monograma */}
          <span
            aria-hidden="true"
            className="font-serif text-5xl font-light leading-none tracking-[-0.22em] select-none pr-3"
          >
            A<span className="inline-block translate-y-1 text-[0.95em]">G</span>
          </span>
        </a>

        {/* Navegación Desktop */}
        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-bold tracking-[0.08em] text-white transition-colors duration-200 hover:text-orange-200 focus:outline-none focus-visible:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botón Menú Móvil */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Navegación Móvil */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          className="border-t border-white/20 bg-[#4b003b]/95 px-6 py-4 backdrop-blur-sm md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-1 text-sm font-bold tracking-[0.08em] text-white transition-colors hover:text-orange-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};