import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-sm border-b border-green-900 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-green-300">Portfolio</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-green-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection('proyectos')}
                className="text-green-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Proyectos
              </button>
              <button
                onClick={() => scrollToSection('servicios')}
                className="text-green-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Servicios
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="text-green-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contacto
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-green-200 hover:text-white focus:outline-none focus:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/95 border-t border-green-900">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-green-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection('proyectos')}
              className="text-green-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors"
            >
              Proyectos
            </button>
            <button
              onClick={() => scrollToSection('servicios')}
              className="text-green-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="text-green-200 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-colors"
            >
              Contacto
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 