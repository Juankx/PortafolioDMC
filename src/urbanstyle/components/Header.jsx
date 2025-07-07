import { Button } from './ui/button';

export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900 font-serif">UrbanStyle</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Inicio
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Hombre
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Mujer
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Accesorios
            </a>
            <a href="#" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Contacto
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onCartClick}
              className="relative p-2 hover:bg-orange-50"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
} 