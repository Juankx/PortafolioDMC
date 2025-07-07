import { Check } from 'lucide-react';

export default function StepIndicator({ steps, currentStep, className = '' }) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      {steps.map((step, index) => {
        const isCompleted = step.id < currentStep;
        const isCurrent = step.id === currentStep;
        const isUpcoming = step.id > currentStep;

        return (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div className="flex items-center justify-center">
              <div
                className={`
                  w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted
                    ? 'bg-green-500 border-green-500 text-white'
                    : isCurrent
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-gray-200 border-gray-300 text-gray-500'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="h-6 w-6" />
                ) : (
                  <step.icon className="h-6 w-6" />
                )}
              </div>
            </div>

            {/* Step Title */}
            <div className="ml-3 hidden sm:block">
              <div
                className={`
                  text-sm font-medium transition-colors duration-300
                  ${isCompleted
                    ? 'text-green-600'
                    : isCurrent
                    ? 'text-purple-600'
                    : 'text-gray-500'
                  }
                `}
              >
                {step.title}
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`
                  w-16 h-0.5 mx-4 transition-colors duration-300
                  ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
} 