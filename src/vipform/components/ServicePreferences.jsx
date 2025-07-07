import { Package, Clock, Star } from 'lucide-react';

const services = [
  { value: 'premium-support', label: 'Soporte Premium 24/7' },
  { value: 'exclusive-events', label: 'Eventos Exclusivos' },
  { value: 'personal-shopper', label: 'Personal Shopper' },
  { value: 'concierge', label: 'Servicio de Concierge' },
  { value: 'priority-access', label: 'Acceso Prioritario' },
  { value: 'custom-packages', label: 'Paquetes Personalizados' }
];

const schedules = [
  { value: 'morning', label: 'Mañana (8:00 AM - 12:00 PM)' },
  { value: 'afternoon', label: 'Tarde (12:00 PM - 6:00 PM)' },
  { value: 'evening', label: 'Noche (6:00 PM - 10:00 PM)' },
  { value: 'flexible', label: 'Horario Flexible' },
  { value: 'weekends', label: 'Solo Fines de Semana' }
];

export default function ServicePreferences({ formData, errors, updateFormData }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Preferencias del Servicio
        </h2>
        <p className="text-gray-600">
          Selecciona el servicio que mejor se adapte a tus necesidades
        </p>
      </div>

      {/* Selección de Servicio */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Package className="inline h-4 w-4 mr-2" />
          Servicio VIP
        </label>
        <select
          value={formData.service}
          onChange={(e) => updateFormData('service', e.target.value)}
          className={`
            w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors
            ${errors.service 
              ? 'border-red-500 bg-red-50' 
              : 'border-gray-300 hover:border-gray-400'
            }
          `}
        >
          <option value="">Selecciona un servicio</option>
          {services.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <span className="w-1 h-1 bg-red-600 rounded-full mr-2"></span>
            {errors.service}
          </p>
        )}
      </div>

      {/* Horario Preferido */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Clock className="inline h-4 w-4 mr-2" />
          Horario Preferido
        </label>
        <select
          value={formData.schedule}
          onChange={(e) => updateFormData('schedule', e.target.value)}
          className={`
            w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors
            ${errors.schedule 
              ? 'border-red-500 bg-red-50' 
              : 'border-gray-300 hover:border-gray-400'
            }
          `}
        >
          <option value="">Selecciona un horario</option>
          {schedules.map((schedule) => (
            <option key={schedule.value} value={schedule.value}>
              {schedule.label}
            </option>
          ))}
        </select>
        {errors.schedule && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <span className="w-1 h-1 bg-red-600 rounded-full mr-2"></span>
            {errors.schedule}
          </p>
        )}
      </div>

      {/* Atención Personalizada */}
      <div className="flex items-start space-x-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <input
          type="checkbox"
          id="personalizedAttention"
          checked={formData.personalizedAttention}
          onChange={(e) => updateFormData('personalizedAttention', e.target.checked)}
          className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
        />
        <div className="flex-1">
          <label htmlFor="personalizedAttention" className="flex items-center text-sm font-medium text-gray-900">
            <Star className="h-4 w-4 mr-2 text-purple-600" />
            ¿Requieres atención personalizada?
          </label>
          <p className="mt-1 text-sm text-gray-600">
            Un asesor dedicado te acompañará durante todo el proceso y estará disponible para cualquier consulta especial.
          </p>
        </div>
      </div>

      {/* Información adicional */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <Star className="h-5 w-5 text-purple-500" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-purple-800">
              Beneficios VIP
            </h3>
            <div className="mt-2 text-sm text-purple-700">
              <ul className="list-disc list-inside space-y-1">
                <li>Acceso prioritario a todos los servicios</li>
                <li>Descuentos exclusivos y ofertas especiales</li>
                <li>Asistencia personalizada 24/7</li>
                <li>Eventos y experiencias únicas</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 