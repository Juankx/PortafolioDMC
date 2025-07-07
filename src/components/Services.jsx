import { Code, Globe, ShoppingCart, BarChart3, Smartphone, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const services = [
  {
    id: 1,
    title: "Landing Pages",
    description: "Páginas de aterrizaje optimizadas para conversión con diseño atractivo y funcionalidades avanzadas.",
    icon: Globe,
    features: ["Diseño responsive", "Optimización SEO", "Integración de formularios", "Análisis de conversión"]
  },
  {
    id: 2,
    title: "E-commerce",
    description: "Tiendas online completas con carrito de compras, pasarelas de pago y gestión de inventario.",
    icon: ShoppingCart,
    features: ["Carrito de compras", "Pasarelas de pago", "Gestión de productos", "Panel de administración"]
  },
  {
    id: 3,
    title: "Dashboards",
    description: "Paneles de control interactivos para visualización de datos y métricas empresariales.",
    icon: BarChart3,
    features: ["Gráficos interactivos", "Datos en tiempo real", "Filtros avanzados", "Exportación de reportes"]
  },
  {
    id: 4,
    title: "Aplicaciones Web",
    description: "Aplicaciones web personalizadas desarrolladas con las mejores tecnologías del mercado.",
    icon: Code,
    features: ["Arquitectura escalable", "APIs RESTful", "Autenticación segura", "Base de datos optimizada"]
  },
  {
    id: 5,
    title: "Aplicaciones Móviles",
    description: "Aplicaciones móviles híbridas y nativas para iOS y Android con funcionalidades avanzadas.",
    icon: Smartphone,
    features: ["Diseño nativo", "Notificaciones push", "Sincronización offline", "Integración con APIs"]
  },
  {
    id: 6,
    title: "Optimización SEO",
    description: "Mejora del posicionamiento en buscadores y optimización del rendimiento web.",
    icon: Zap,
    features: ["Análisis de palabras clave", "Optimización técnica", "Contenido optimizado", "Monitoreo de rankings"]
  }
];

const Services = () => {
  return (
    <section id="servicios" className="py-20 bg-gradient-to-br from-green-900 via-black to-green-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-200 mb-4">
            Mis Servicios
          </h2>
          <p className="text-lg text-green-300 max-w-2xl mx-auto">
            Ofrezco soluciones web completas y personalizadas para ayudar a tu negocio a crecer en el mundo digital.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.id} className="hover:shadow-lg transition-shadow duration-300 bg-green-950 border-green-800 text-green-100">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-800 rounded-lg">
                      <IconComponent className="h-6 w-6 text-green-400" />
                    </div>
                    <CardTitle className="text-xl text-green-200">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-green-300">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-green-200">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-green-900 rounded-lg p-8 shadow-lg border border-green-800">
            <h3 className="text-2xl font-bold text-green-200 mb-4">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-green-300 mb-6">
              Estoy aquí para ayudarte a convertir tus ideas en realidad. 
              Contáctame para discutir tu proyecto y obtener una cotización personalizada.
            </p>
            <button
              onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
              className="bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Comenzar Proyecto
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 