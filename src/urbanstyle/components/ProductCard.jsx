import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';

export default function ProductCard({ product, addToCart, onViewDetail }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 border-gray-200">
      <div 
        className="h-48 w-full overflow-hidden rounded-t-xl cursor-pointer"
        onClick={() => onViewDetail(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardHeader className="pb-2">
        <CardTitle 
          className="text-lg text-gray-900 font-semibold font-serif cursor-pointer hover:text-orange-600 transition-colors"
          onClick={() => onViewDetail(product)}
        >
          {product.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div className="text-orange-600 font-bold text-xl mb-2">${product.price.toFixed(2)}</div>
        <div className="text-xs text-gray-500 mb-2">{product.category}</div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
          onClick={() => addToCart(product)}
        >
          Agregar al carrito
        </Button>
      </CardFooter>
    </Card>
  );
} 