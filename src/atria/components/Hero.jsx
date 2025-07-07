import { Button } from './ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-sky-100 via-white to-sky-200 overflow-hidden">
      {/* Banner de fondo */}
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
        alt="Banner arquitectura"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 pointer-events-none select-none"
      />
      <div className="relative z-10 max-w-3xl mx-auto text-center py-24 px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 drop-shadow-lg font-serif">
          Diseñamos espacios que inspiran
        </h1>
        <h2 className="text-xl md:text-2xl text-sky-700 font-medium mb-8">
          Arquitectura moderna, funcional y sustentable
        </h2>
        <Button size="lg" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 text-lg font-semibold shadow-lg">
          Solicita una consulta
        </Button>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-transparent pointer-events-none" />
    </section>
  );
} 