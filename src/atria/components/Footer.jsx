import { Linkedin, Mail, Instagram } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-100 py-10 mt-12">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo textual */}
        <div className="font-extrabold text-2xl text-sky-400 tracking-tight font-serif select-none mb-2 md:mb-0">
          Estudio Atria
        </div>
        {/* Derechos reservados */}
        <div className="text-gray-400 text-sm text-center md:text-left">
          © {year} Estudio Atria. Todos los derechos reservados.
        </div>
        {/* Redes sociales */}
        <div className="flex gap-4">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
            <Linkedin size={22} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
            <Instagram size={22} />
          </a>
          <a href="mailto:contacto@estudioatria.com" className="hover:text-sky-400 transition-colors">
            <Mail size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
} 