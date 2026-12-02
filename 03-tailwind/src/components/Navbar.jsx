import { Button } from './Button';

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
    <nav
      aria-label="Navegação principal"
      className="sticky top-0 z-20 bg-brand-yellow dark:bg-[#1e1e1e] px-8 py-3.5 flex flex-wrap justify-between items-center gap-4 shadow-sm border-b-[3px] border-brand-red dark:border-brand-redLight"
    >
      <button
        type="button"
        onClick={onGoHome}
        className="text-2xl font-bold text-brand-red dark:text-brand-yellow bg-transparent border-0 p-0 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
      >
        Mini Loja +praTi
      </button>

      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-1 max-w-[460px] min-w-[220px] gap-1.5"
      >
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
          className="flex-1 min-w-0 px-3 py-2 rounded border border-[#dddddd] dark:border-[#333333] bg-white dark:bg-[#121212] text-[#333333] dark:text-[#f1f1f1] text-sm focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
        />
        <button
          type="submit"
          className="px-3.5 py-2 rounded border-2 border-brand-red dark:border-brand-redLight bg-brand-red dark:bg-brand-redLight text-white text-sm font-bold cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
        >
          Buscar
        </button>
      </form>

      <div className="flex items-center gap-5">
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
          onClick={onOpenCart}
          className="relative inline-flex items-center justify-center text-brand-red dark:text-brand-yellow bg-transparent border-0 p-1 rounded cursor-pointer transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
          aria-label={`Abrir carrinho com ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'itens'}`}
          aria-live="polite"
        >
          <svg
            className="w-7 h-7"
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
          {cartItemCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-brand-red dark:bg-brand-redLight text-white rounded-full min-w-[22px] h-[22px] px-1.5 inline-flex items-center justify-center text-xs font-bold border-2 border-brand-yellow dark:border-[#1e1e1e]">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
