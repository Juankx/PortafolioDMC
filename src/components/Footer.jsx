import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-green-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-300">Juan Rios</h3>
            <p className="text-green-200 mb-4">
              Desarrollador Web Fullstack apasionado por crear experiencias digitales excepcionales.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:juan@example.com"
                className="text-green-400 hover:text-green-300 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-300">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('inicio').scrollIntoView({ behavior: 'smooth' })}
                  className="text-green-200 hover:text-white transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('proyectos').scrollIntoView({ behavior: 'smooth' })}
                  className="text-green-200 hover:text-white transition-colors"
                >
                  Proyectos
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('servicios').scrollIntoView({ behavior: 'smooth' })}
                  className="text-green-200 hover:text-white transition-colors"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
                  className="text-green-200 hover:text-white transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-300">Contacto</h4>
            <div className="space-y-2 text-green-200">
              <p>juan@example.com</p>
              <p>+1 (555) 123-4567</p>
              <p>Ciudad de México, México</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-900 mt-8 pt-8 text-center">
          <p className="text-green-400">
            © {currentYear} Juan Rios. Todos los derechos reservados. 
            Hecho con <Heart className="inline h-4 w-4 text-green-500" /> en React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 