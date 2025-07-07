import { Stethoscope, Baby, Heart, TestTube } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'Medicina General',
      description: 'Atención médica integral para adultos, incluyendo consultas de rutina, diagnóstico y tratamiento de enfermedades comunes.',
      features: ['Consultas de rutina', 'Diagnóstico y tratamiento', 'Control de enfermedades crónicas', 'Atención preventiva']
    },
    {
      icon: Baby,
      title: 'Pediatría',
      description: 'Cuidado especializado para niños y adolescentes, desde recién nacidos hasta los 18 años de edad.',
      features: ['Control de crecimiento', 'Vacunación', 'Atención de emergencias', 'Seguimiento del desarrollo']
    },
    {
      icon: Heart,
      title: 'Ginecología',
      description: 'Atención integral de la salud femenina, incluyendo controles preventivos y tratamientos especializados.',
      features: ['Control ginecológico', 'Planificación familiar', 'Embarazo y parto', 'Menopausia']
    },
    {
      icon: TestTube,
      title: 'Laboratorio',
      description: 'Análisis clínicos completos con tecnología avanzada para un diagnóstico preciso y confiable.',
      features: ['Análisis de sangre', 'Pruebas hormonales', 'Cultivos bacteriológicos', 'Análisis de orina']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios médicos para cuidar de ti y tu familia 
            con la más alta calidad y profesionalismo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                  Más información
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Servicios adicionales */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Servicios Adicionales
            </h3>
            <p className="text-gray-600">
              Además de nuestros servicios principales, también ofrecemos:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold text-lg">24/7</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Emergencias</h4>
              <p className="text-sm text-gray-600">Atención de emergencias las 24 horas</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 font-bold text-lg">🏠</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Visitas a Domicilio</h4>
              <p className="text-sm text-gray-600">Atención médica en la comodidad de tu hogar</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-orange-600 font-bold text-lg">📱</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Telemedicina</h4>
              <p className="text-sm text-gray-600">Consultas virtuales para tu conveniencia</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-blue-600 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">
              ¿Necesitas atención médica?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Agenda tu cita hoy mismo y recibe la atención médica que mereces. 
              Nuestro equipo está listo para cuidar de tu salud.
            </p>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Agenda tu cita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
} 