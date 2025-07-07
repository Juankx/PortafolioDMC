import { Card, CardHeader, CardTitle, CardContent, CardDescription } from './ui/card';

const projects = [
  {
    title: 'Casa Horizonte',
    category: 'Residencial',
    img: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Oficinas Nova',
    category: 'Corporativo',
    img: 'https://images.unsplash.com/photo-1503389152951-9c3d029bd29c?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Centro Cultural Lumen',
    category: 'Institucional',
    img: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-sky-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Proyectos destacados</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Una muestra de nuestro trabajo en diferentes áreas de la arquitectura.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <Card key={i} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300 border-sky-100">
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-gray-900 font-semibold font-serif">
                  {p.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sky-600 text-sm font-medium">
                  {p.category}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 