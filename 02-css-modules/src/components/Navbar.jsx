import { Button } from './Button';
import styles from './Navbar.module.css';

export function Navbar({
  theme,
  onToggleTheme,
  cartItems = [],
  onOpenCart,
  searchTerm,
  onSearchTermChange,
  onSearchSubmit,
  onGoHome,
}) {
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const isDark = theme === 'dark';

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(searchTerm);
  };

  return (
    <nav className={styles.navbar} aria-label="Navegação principal">
      <button type="button" className={styles.logo} onClick={onGoHome}>
        Mini Loja +praTi
      </button>

      <form className={styles.search} onSubmit={handleSubmit} role="search">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => {
            const value = event.target.value;
            onSearchTermChange(value);
            if (value === '') {
              onSearchSubmit('');
            }
          }}
          placeholder="Buscar produtos (ex: perfume, celular, notebook)..."
          aria-label="Buscar produtos"
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchButton}>
          Buscar
        </button>
      </form>

      <div className={styles.actions}>
        <Button
          variant="ghost"
          onClick={onToggleTheme}
          ariaLabel={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          ariaPressed={isDark}
        >
          {isDark ? 'Tema Claro' : 'Tema Escuro'}
        </Button>

        <button
          type="button"
          className={styles.cartBadge}
          onClick={onOpenCart}
          aria-label={`Abrir carrinho com ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'itens'}`}
          aria-live="polite"
        >
          <svg
            className={styles.cartIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {cartItemCount > 0 && <span className={styles.cartCount}>{cartItemCount}</span>}
        </button>
      </div>
    </nav>
  );
}
