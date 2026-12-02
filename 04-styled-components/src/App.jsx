import { useState, useEffect, useCallback } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { fetchProducts } from './data/products';
import { lightTheme, darkTheme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Skeleton } from './components/Skeleton';
import { Cart } from './components/Cart';

const THEME_KEY = 'mini-loja-theme-styled';

function getInitialTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

const Grid = styled.main`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (min-width: 481px) and (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 769px) and (max-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const EmptyState = styled.main`
  max-width: 1200px;
  margin: 3rem auto;
  padding: 2rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1.05rem;
`;

export function App() {
  const [themeName, setThemeName] = useState(getInitialTheme);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, themeName);
    } catch {
      // Ignora erro de storage indisponível
    }
  }, [themeName]);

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
    <ThemeProvider theme={themeName === 'dark' ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Navbar
        themeName={themeName}
        onToggleTheme={() => setThemeName((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearchSubmit={loadProducts}
        onGoHome={handleGoHome}
      />

      {!isLoading && products.length === 0 ? (
        <EmptyState>
          <p>Nenhum produto encontrado para &ldquo;{searchTerm}&rdquo;.</p>
        </EmptyState>
      ) : (
        <Grid aria-label="Lista de produtos" aria-busy={isLoading}>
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
        </Grid>
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={() => setCartItems([])}
      />
    </ThemeProvider>
  );
}
