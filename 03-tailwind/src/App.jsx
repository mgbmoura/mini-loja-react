import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from './data/products';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Skeleton } from './components/Skeleton';
import { Cart } from './components/Cart';

const THEME_KEY = 'mini-loja-theme-tailwind';

function getInitialTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignora erro de storage indisponível
    }
  }, [theme]);

  const loadProducts = useCallback(async (query = '') => {
    setIsLoading(true);
    const data = await fetchProducts(query);
    setProducts(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadProducts('');
  }, [loadProducts]);

  const handleAddToCart = (productToAdd) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === productToAdd.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...productToAdd, quantity: 1 }];
    });
  };

  const handleBuy = (productToAdd) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === productToAdd.id);
      if (existing) return prevItems;
      return [...prevItems, { ...productToAdd, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const getProductQuantity = (productId) => {
    const found = cartItems.find((item) => item.id === productId);
    return found ? found.quantity : 0;
  };

  const handleGoHome = () => {
    setSearchTerm('');
    loadProducts('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] dark:bg-[#121212] text-[#333333] dark:text-[#f1f1f1] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearchSubmit={loadProducts}
        onGoHome={handleGoHome}
      />

      {!isLoading && products.length === 0 ? (
        <main className="max-w-[1200px] mx-auto my-12 p-8 text-center text-[#666666] dark:text-[#bdbdbd] text-lg">
          <p>Nenhum produto encontrado para &ldquo;{searchTerm}&rdquo;.</p>
        </main>
      ) : (
        <main
          className="grid grid-cols-1 grid2:grid-cols-2 grid3:grid-cols-3 grid4:grid-cols-4 gap-8 p-8 max-w-[1200px] mx-auto"
          aria-label="Lista de produtos"
          aria-busy={isLoading}
        >
          {isLoading
            ? Array.from({ length: 6 }, (_, index) => <Skeleton key={index} />)
            : products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartQuantity={getProductQuantity(product.id)}
                  onAddToCart={handleAddToCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onBuy={handleBuy}
                />
              ))}
        </main>
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={() => setCartItems([])}
      />
    </div>
  );
}
