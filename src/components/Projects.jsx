import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const projects = [
  {
    id: 1,
    title: "Estudio Atria",
    description: "Landing page profesional para un estudio de arquitectura ficticio. Diseño moderno, responsivo y elegante.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "lucide-react"],
    demoUrl: "/atria",
    codeUrl: "#"
  },
  {
    id: 2,
    title: "UrbanStyle E-commerce",
    description: "Tienda online completa de ropa urbana con carrito de compras, filtros, búsqueda y diseño moderno.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "Context API"],
    demoUrl: "/urbanstyle",
    codeUrl: "#"
  },
  {
    id: 3,
    title: "SmartPanel Dashboard",
    description: "Dashboard administrativo profesional con métricas, gráficos interactivos, gestión de usuarios y ventas.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "Recharts"],
    demoUrl: "/smartpanel",
    codeUrl: "#"
  },
  {
    id: 4,
    title: "Formulario VIP Multi-Step",
    description: "Formulario avanzado multi-paso con validación en tiempo real, persistencia de datos y experiencia de usuario optimizada.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "localStorage"],
    demoUrl: "/vipform",
    codeUrl: "#"
  },
  {
    id: 5,
    title: "Clínica Vida Plena",
    description: "Sitio web institucional moderno para clínica médica con navegación fija, secciones completas y formulario de contacto funcional.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "lucide-react"],
    demoUrl: "/clinicavidaplena",
    codeUrl: "#"
  },
  {
    id: 6,
    title: "DevInsights Blog",
    description: "Blog funcional completo con búsqueda, filtros, artículos dinámicos y panel de administración para crear contenido.",
    technologies: ["React", "Tailwind CSS", "shadcn/ui", "localStorage"],
    demoUrl: "/devinsights",
    codeUrl: "#"
  }
];

const Projects = () => {
  return (
    <section id="proyectos" className="py-20 bg-gradient-to-br from-black via-green-950 to-green-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-green-200 mb-4">
            Mis Proyectos
          </h2>
          <p className="text-lg text-green-300 max-w-2xl mx-auto">
            Una selección de proyectos que demuestran mis habilidades en desarrollo web y mi pasión por crear experiencias digitales excepcionales.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow duration-300 bg-green-950 border-green-800 text-green-100">
              <CardHeader>
                <CardTitle className="text-xl text-green-200">{project.title}</CardTitle>
                <CardDescription className="text-green-300">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-800 text-green-200 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-green-700 text-green-200 hover:bg-green-700 hover:text-white"
                  onClick={() => {
                    if (project.demoUrl.startsWith('/')) {
                      window.location.href = project.demoUrl;
                    } else {
                      window.open(project.demoUrl, '_blank');
                    }
                  }}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Ver Demo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-green-700 text-green-200 hover:bg-green-700 hover:text-white"
                  onClick={() => {
                    if (project.codeUrl !== '#') {
                      window.open(project.codeUrl, '_blank');
                    }
                  }}
                >
                  <Github className="mr-2 h-4 w-4" />
                  Ver Código
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 