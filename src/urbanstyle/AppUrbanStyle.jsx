import { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Products from './components/Products';
import Cart from './components/Cart';
import productsData from './data/products';

export default function AppUrbanStyle() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('Todos');
  const [search, setSearch] = useState('');

  // Agregar producto al carrito
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Eliminar producto del carrito
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Cambiar cantidad
  const changeQty = (id, qty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

  // Filtrar productos
  const filteredProducts = productsData.filter((p) =>
    (filter === 'Todos' || p.category === filter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header
        page={page}
        setPage={setPage}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
      />
      <main className="pt-20">
        {page === 'home' && <Home setPage={setPage} />}
        {page === 'products' && (
          <Products
            products={filteredProducts}
            addToCart={addToCart}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
          />
        )}
        {page === 'cart' && (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            changeQty={changeQty}
            setPage={setPage}
          />
        )}
      </main>
    </div>
  );
} 