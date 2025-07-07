import { User, Mail, Phone, Package, Clock, Star, Edit } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = {
  'premium-support': 'Soporte Premium 24/7',
  'exclusive-events': 'Eventos Exclusivos',
  'personal-shopper': 'Personal Shopper',
  'concierge': 'Servicio de Concierge',
  'priority-access': 'Acceso Prioritario',
  'custom-packages': 'Paquetes Personalizados'
};

const schedules = {
  'morning': 'Mañana (8:00 AM - 12:00 PM)',
  'afternoon': 'Tarde (12:00 PM - 6:00 PM)',
  'evening': 'Noche (6:00 PM - 10:00 PM)',
  'flexible': 'Horario Flexible',
  'weekends': 'Solo Fines de Semana'
};

export default function Confirmation({ formData, onEdit }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Confirma tu Registro
        </h2>
        <p className="text-gray-600">
          Revisa que toda la información sea correcta antes de enviar
        </p>
      </div>

      {/* Información Personal */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <User className="h-5 w-5 mr-2 text-purple-600" />
          Información Personal
        </h3>
        <div className="space-y-3">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Nombre:</span>
            <span className="text-sm text-gray-900">{formData.fullName}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Email:</span>
            <span className="text-sm text-gray-900">{formData.email}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Teléfono:</span>
            <span className="text-sm text-gray-900">{formData.phone}</span>
          </div>
        </div>
      </div>

      {/* Preferencias del Servicio */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Package className="h-5 w-5 mr-2 text-purple-600" />
          Preferencias del Servicio
        </h3>
        <div className="space-y-3">
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Servicio:</span>
            <span className="text-sm text-gray-900">{services[formData.service]}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Horario:</span>
            <span className="text-sm text-gray-900">{schedules[formData.schedule]}</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-600 w-24">Atención:</span>
            <span className="text-sm text-gray-900 flex items-center">
              {formData.personalizedAttention ? (
                <>
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  Personalizada
                </>
              ) : (
                'Estándar'
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Botón de Editar */}
      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={onEdit}
          className="flex items-center gap-2"
        >
          <Edit className="h-4 w-4" />
          Editar Información
        </Button>
      </div>

      {/* Mensaje de confirmación */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-green-800">
              ¡Casi listo!
            </h3>
            <div className="mt-2 text-sm text-green-700">
              <p>
                Al enviar este formulario, te registras como cliente VIP y recibirás acceso a todos nuestros servicios premium.
                Un asesor se pondrá en contacto contigo en las próximas 24 horas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 