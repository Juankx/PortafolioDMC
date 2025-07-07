import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur border-b border-sky-100 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-8">
        {/* Logo textual */}
        <div className="font-extrabold text-2xl text-sky-700 tracking-tight font-serif select-none">
          Estudio Atria
        </div>
        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-gray-700 hover:text-sky-600 font-medium transition-colors px-2 py-1 rounded focus:outline-none focus:text-sky-700"
            >
              {l.label}
            </button>
          ))}
        </div>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-sky-700 hover:text-sky-900 focus:outline-none"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 border-t border-sky-100 shadow-lg">
          <div className="flex flex-col gap-2 py-4 px-6">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-gray-700 hover:text-sky-600 font-medium text-lg text-left transition-colors px-2 py-2 rounded focus:outline-none focus:text-sky-700"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
} 