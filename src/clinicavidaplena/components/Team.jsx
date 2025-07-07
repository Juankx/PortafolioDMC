import { useState } from 'react';
import { User, Mail, Phone, MapPin, Award, X, Star } from 'lucide-react';

export default function Team() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    {
      id: 1,
      name: 'Dr. Carlos Mendoza',
      specialty: 'Medicina General',
      experience: '15 años',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Especialista en medicina general con amplia experiencia en atención primaria y medicina preventiva.',
      education: 'Universidad Nacional de Medicina',
      certifications: ['Medicina General', 'Medicina Preventiva', 'Atención Primaria'],
      languages: ['Español', 'Inglés'],
      schedule: 'Lunes a Viernes: 8:00 AM - 6:00 PM'
    },
    {
      id: 2,
      name: 'Dra. Ana Rodríguez',
      specialty: 'Pediatría',
      experience: '12 años',
      image: 'https://images.unsplash.com/photo-1594824475544-3c0b0c0c0c0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Pediatra especializada en el cuidado integral de niños y adolescentes, con enfoque en desarrollo y crecimiento.',
      education: 'Universidad de Ciencias Médicas',
      certifications: ['Pediatría', 'Nutrición Infantil', 'Vacunación'],
      languages: ['Español', 'Inglés'],
      schedule: 'Lunes a Sábado: 9:00 AM - 5:00 PM'
    },
    {
      id: 3,
      name: 'Dra. María González',
      specialty: 'Ginecología',
      experience: '18 años',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Ginecóloga con especialización en salud reproductiva, embarazo de alto riesgo y menopausia.',
      education: 'Universidad de Medicina y Ciencias',
      certifications: ['Ginecología', 'Obstetricia', 'Reproducción Humana'],
      languages: ['Español', 'Inglés', 'Francés'],
      schedule: 'Martes a Viernes: 10:00 AM - 7:00 PM'
    },
    {
      id: 4,
      name: 'Dr. Roberto Silva',
      specialty: 'Laboratorio Clínico',
      experience: '10 años',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      description: 'Especialista en análisis clínicos con experiencia en diagnóstico molecular y tecnología de laboratorio avanzada.',
      education: 'Universidad de Ciencias Biomédicas',
      certifications: ['Laboratorio Clínico', 'Diagnóstico Molecular', 'Tecnología Médica'],
      languages: ['Español', 'Inglés'],
      schedule: 'Lunes a Viernes: 7:00 AM - 5:00 PM'
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Nuestro Equipo Médico
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce a nuestros profesionales altamente calificados, comprometidos 
            con brindarte la mejor atención médica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor) => (
            <div 
              key={doctor.id} 
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {doctor.experience}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {doctor.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {doctor.specialty}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {doctor.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <span>4.9</span>
                  </div>
                  <button
                    onClick={() => setSelectedDoctor(doctor)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Ver perfil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedDoctor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <img 
                  src={selectedDoctor.image} 
                  alt={selectedDoctor.name}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                <button
                  onClick={() => setSelectedDoctor(null)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {selectedDoctor.name}
                </h3>
                <p className="text-blue-600 font-medium mb-4">
                  {selectedDoctor.specialty} • {selectedDoctor.experience} de experiencia
                </p>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedDoctor.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Award className="h-5 w-5 mr-2 text-blue-600" />
                      Educación
                    </h4>
                    <p className="text-gray-600">{selectedDoctor.education}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Certificaciones</h4>
                    <div className="space-y-1">
                      {selectedDoctor.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {cert}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Idiomas</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedDoctor.languages.map((lang, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Horario de Atención</h4>
                    <p className="text-gray-600">{selectedDoctor.schedule}</p>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors">
                    Agendar cita
                  </button>
                  <button className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-lg font-medium transition-colors">
                    Contactar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              ¿Necesitas una segunda opinión?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nuestro equipo de especialistas está disponible para brindarte 
              la atención médica que necesitas con la más alta calidad.
            </p>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Consulta con nuestros especialistas
            </button>
          </div>
        </div>
      </div>
    </section>
  );
} 