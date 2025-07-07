import { Button } from './ui/button';

export default function Home({ setPage }) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-orange-50 overflow-hidden">
      {/* Banner de fondo */}
      <img
        src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80"
        alt="Banner UrbanStyle"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none select-none"
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 drop-shadow-lg font-serif">
          Vive la moda urbana
        </h1>
        <h2 className="text-lg md:text-2xl text-gray-700 font-medium mb-8">
          Descubre la colección más actual de ropa y accesorios streetwear.
        </h2>
        <Button
          size="lg"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold shadow-lg"
          onClick={() => setPage('products')}
        >
          Explora la colección
        </Button>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-transparent pointer-events-none" />
    </section>
  );
} 