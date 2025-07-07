import { Building2, Hammer, Image } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';

const services = [
  {
    icon: Building2,
    title: 'Diseño arquitectónico',
    desc: 'Proyectos residenciales, comerciales e institucionales con enfoque en innovación y funcionalidad.'
  },
  {
    icon: Hammer,
    title: 'Remodelación y reformas',
    desc: 'Transformamos y optimizamos espacios existentes para adaptarlos a nuevas necesidades.'
  },
  {
    icon: Image,
    title: 'Renderizado 3D y visualización',
    desc: 'Imágenes y recorridos virtuales hiperrealistas para presentar tus proyectos de forma impactante.'
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Nuestros Servicios</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soluciones integrales de arquitectura para cada etapa de tu proyecto.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <Card key={i} className="group hover:shadow-xl transition-shadow duration-300 border-sky-100">
              <CardHeader className="flex flex-col items-center pb-2">
                <div className="bg-sky-100 text-sky-600 rounded-full p-4 mb-4 group-hover:bg-sky-200 transition-colors">
                  <s.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl text-gray-900 text-center font-semibold font-serif">
                  {s.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-center text-base">
                  {s.desc}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 