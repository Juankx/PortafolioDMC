import { useState, useEffect } from 'react';
import { CheckCircle, User, Settings, FileText } from 'lucide-react';
import StepIndicator from './components/StepIndicator';
import PersonalInfo from './components/PersonalInfo';
import ServicePreferences from './components/ServicePreferences';
import Confirmation from './components/Confirmation';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const steps = [
  { id: 1, title: 'Información Personal', icon: User },
  { id: 2, title: 'Preferencias del Servicio', icon: Settings },
  { id: 3, title: 'Confirmación', icon: FileText }
];

const initialFormData = {
  // Paso 1: Información Personal
  fullName: '',
  email: '',
  phone: '',
  
  // Paso 2: Preferencias del Servicio
  service: '',
  schedule: '',
  personalizedAttention: false,
  
  // Metadatos
  currentStep: 1
};

export default function VIPForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const savedData = localStorage.getItem('vipFormData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Guardar datos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('vipFormData', JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpiar error del campo cuando se actualiza
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = 'El nombre completo es requerido';
      } else if (formData.fullName.trim().length < 3) {
        newErrors.fullName = 'El nombre debe tener al menos 3 caracteres';
      }

      if (!formData.email.trim()) {
        newErrors.email = 'El correo electrónico es requerido';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Ingrese un correo electrónico válido';
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'El teléfono es requerido';
      } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Ingrese un número de teléfono válido';
      }
    }

    if (step === 2) {
      if (!formData.service) {
        newErrors.service = 'Debe seleccionar un servicio';
      }
      if (!formData.schedule) {
        newErrors.schedule = 'Debe seleccionar un horario';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(formData.currentStep)) {
      setFormData(prev => ({
        ...prev,
        currentStep: Math.min(prev.currentStep + 1, 3)
      }));
    }
  };

  const prevStep = () => {
    setFormData(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1)
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Datos del formulario VIP:', formData);
    
    // Mostrar mensaje de éxito (aquí podrías usar un toast)
    alert('¡Registro exitoso! Gracias por registrarte como cliente VIP.');
    
    // Limpiar formulario
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitting(false);
    
    // Limpiar localStorage
    localStorage.removeItem('vipFormData');
  };

  const renderStep = () => {
    switch (formData.currentStep) {
      case 1:
        return (
          <PersonalInfo
            formData={formData}
            errors={errors}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <ServicePreferences
            formData={formData}
            errors={errors}
            updateFormData={updateFormData}
          />
        );
      case 3:
        return (
          <Confirmation
            formData={formData}
            onEdit={() => setFormData(prev => ({ ...prev, currentStep: 1 }))}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Registro VIP
          </h1>
          <p className="text-lg text-gray-600">
            Únete a nuestro programa de clientes premium
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator
          steps={steps}
          currentStep={formData.currentStep}
          className="mb-8"
        />

        {/* Form Card */}
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {(() => {
                const IconComponent = steps[formData.currentStep - 1].icon;
                return IconComponent ? <IconComponent className="h-6 w-6 text-purple-600" /> : null;
              })()}
              {steps[formData.currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={formData.currentStep === 1}
              >
                Anterior
              </Button>

              <div className="flex gap-3">
                {formData.currentStep < 3 ? (
                  <Button onClick={nextStep}>
                    Siguiente
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Enviando...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        Enviar Registro
                      </div>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 