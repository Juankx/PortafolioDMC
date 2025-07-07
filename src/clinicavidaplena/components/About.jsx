import { Heart, Users, Lightbulb, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Compromiso',
      description: 'Nos comprometemos con la salud y bienestar de cada paciente, brindando atención integral y personalizada.'
    },
    {
      icon: Users,
      title: 'Empatía',
      description: 'Entendemos las necesidades de nuestros pacientes y sus familias, ofreciendo un trato cálido y comprensivo.'
    },
    {
      icon: Lightbulb,
      title: 'Innovación',
      description: 'Utilizamos tecnología médica avanzada y métodos actualizados para garantizar la mejor atención posible.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Sobre Nosotros
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Historia */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Nuestra Historia
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Fundada en 2008, Clínica Vida Plena nació con la misión de brindar atención médica 
                de calidad accesible para toda la familia. Desde nuestros inicios, hemos mantenido 
                un compromiso inquebrantable con la excelencia médica y el trato humano.
              </p>
              <p>
                A lo largo de más de 15 años, hemos crecido de ser una pequeña clínica familiar 
                a convertirnos en un centro médico integral, siempre manteniendo nuestros valores 
                fundamentales y la atención personalizada que nos caracteriza.
              </p>
              <p>
                Nuestro equipo de profesionales altamente calificados trabaja con pasión y 
                dedicación para ofrecer la mejor atención médica, utilizando tecnología de 
                vanguardia y métodos actualizados.
              </p>
            </div>
          </div>

          {/* Imagen */}
          <div className="relative">
            <div className="bg-blue-600 rounded-lg p-8 text-white">
              <div className="text-center">
                <Award className="h-16 w-16 mx-auto mb-4 text-blue-200" />
                <h4 className="text-xl font-semibold mb-2">Reconocimientos</h4>
                <p className="text-blue-100">
                  Certificados por las principales entidades de salud del país y reconocidos 
                  por nuestra excelencia en atención al paciente.
                </p>
              </div>
            </div>
            
            {/* Stats overlay */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-lg p-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">15+</div>
                <div className="text-sm text-gray-600">Años de experiencia</div>
              </div>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Nuestros Valores
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <value.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-blue-600 rounded-lg p-8 text-white">
            <h4 className="text-xl font-semibold mb-4">Nuestra Misión</h4>
            <p className="text-blue-100 leading-relaxed">
              Proporcionar atención médica integral y personalizada, promoviendo la salud 
              y el bienestar de nuestros pacientes a través de un servicio de excelencia 
              basado en la empatía y la innovación tecnológica.
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-8 text-white">
            <h4 className="text-xl font-semibold mb-4">Nuestra Visión</h4>
            <p className="text-gray-300 leading-relaxed">
              Ser reconocidos como el centro médico de referencia en la región, 
              destacando por nuestra calidad de atención, innovación médica y 
              compromiso con la salud integral de la comunidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 