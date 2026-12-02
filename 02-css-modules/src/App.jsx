import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from './data/products';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Skeleton } from './components/Skeleton';
import { Cart } from './components/Cart';
import styles from './App.module.css';

const THEME_KEY = 'mini-loja-theme-modules';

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
    document.documentElement.setAttribute('data-theme', theme);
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
    <>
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
        <main className={styles.emptyState}>
          <p>Nenhum produto encontrado para &ldquo;{searchTerm}&rdquo;.</p>
        </main>
      ) : (
        <main className={styles.grid} aria-label="Lista de produtos" aria-busy={isLoading}>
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
    </>
  );
}
