import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

export default function ProductDetail({ product, addToCart, onClose }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Imagen del producto */}
          <div className="lg:w-1/2">
            <div className="h-96 lg:h-full">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          
          {/* Información del producto */}
          <div className="lg:w-1/2 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900 font-serif">{product.name}</h1>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </div>
              
              <div className="mb-6">
                <span className="text-3xl font-bold text-orange-600">${product.price.toFixed(2)}</span>
                <span className="ml-2 text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || 'Descripción detallada del producto. Este artículo combina estilo urbano con comodidad, perfecto para el día a día. Fabricado con materiales de alta calidad que garantizan durabilidad y confort.'}
                </p>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Características</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Material de alta calidad</li>
                  <li>• Diseño urbano y moderno</li>
                  <li>• Comodidad garantizada</li>
                  <li>• Envío gratuito</li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-3">
              <Button
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg"
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
              >
                Agregar al carrito
              </Button>
              <Button
                variant="outline"
                className="w-full border-orange-500 text-orange-500 hover:bg-orange-50"
              >
                Ver más productos similares
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
} 