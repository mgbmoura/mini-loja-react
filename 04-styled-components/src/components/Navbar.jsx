import styled from 'styled-components';
import { Button } from './Button';

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 20;
  background-color: ${({ theme }) => theme.colors.navbarBg};
  padding: 0.9rem 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-bottom: 3px solid ${({ theme }) => theme.colors.secondary};
`;

const Logo = styled.button`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.navbarLogo};
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`;

const SearchForm = styled.form`
  display: flex;
  flex: 1;
  max-width: 460px;
  min-width: 220px;
  gap: 6px;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 9px 12px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  font-family: inherit;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 1px;
  }
`;

const SearchButton = styled.button`
  padding: 9px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 2px solid ${({ theme }) => theme.colors.secondary};
  background-color: ${({ theme }) => theme.colors.secondary};
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: opacity ${({ theme }) => theme.transition};

  &:hover {
    opacity: 0.9;
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

const CartBadge = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.navbarLogo};
  background: transparent;
  border: none;
  padding: 4px;
  cursor: pointer;
  border-radius: ${({ theme }) => theme.radii.sm};
  transition: transform ${({ theme }) => theme.transition};

  &:hover {
    transform: scale(1.06);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
`;

const CartIcon = styled.svg`
  width: 28px;
  height: 28px;
`;

const CartCount = styled.span`
  position: absolute;
  top: -8px;
  right: -12px;
  background-color: ${({ theme }) => theme.colors.secondary};
  color: #ffffff;
  border-radius: 50%;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: bold;
  border: 2px solid ${({ theme }) => theme.colors.navbarBg};
`;

export function Navbar({
  themeName,
  onToggleTheme,
  cartItems = [],
  onOpenCart,
  searchTerm,
  onSearchTermChange,
  onSearchSubmit,
  onGoHome,
}) {
  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const isDark = themeName === 'dark';

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(searchTerm);
  };

  return (
    <Nav aria-label="Navegação principal">
      <Logo type="button" onClick={onGoHome}>
        Mini Loja +praTi
      </Logo>

      <SearchForm onSubmit={handleSubmit} role="search">
        <SearchInput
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
        />
        <SearchButton type="submit">Buscar</SearchButton>
      </SearchForm>

      <Actions>
        <Button
          variant="ghost"
          onClick={onToggleTheme}
          ariaLabel={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          ariaPressed={isDark}
        >
          {isDark ? 'Tema Claro' : 'Tema Escuro'}
        </Button>

        <CartBadge
          type="button"
          onClick={onOpenCart}
          aria-label={`Abrir carrinho com ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'itens'}`}
          aria-live="polite"
        >
          <CartIcon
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
          </CartIcon>
          {cartItemCount > 0 && <CartCount>{cartItemCount}</CartCount>}
        </CartBadge>
      </Actions>
    </Nav>
  );
}
