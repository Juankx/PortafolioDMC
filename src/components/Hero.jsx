import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-700 to-black pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-green-600 to-black flex items-center justify-center text-white text-4xl font-bold">
              JR
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Juan Rios
          </h1>
          <h2 className="text-xl md:text-2xl text-green-300 font-semibold mb-6">
            Desarrollador Web Fullstack
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-green-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            Apasionado desarrollador web con experiencia en crear aplicaciones modernas y escalables. 
            Especializado en React, Node.js y tecnologías web de vanguardia. 
            Me encanta transformar ideas en experiencias digitales excepcionales.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-green-700 hover:bg-green-800 text-white">
              <Download className="mr-2 h-5 w-5" />
              Descargar CV
            </Button>
            <Button variant="outline" size="lg" className="border-green-700 text-green-700 hover:bg-green-700 hover:text-white">
              Ver Proyectos
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-200 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-200 hover:text-green-400 transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:juan@example.com"
              className="text-green-200 hover:text-green-400 transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 