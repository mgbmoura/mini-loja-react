import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { formatPrice } from '../data/products';
import { CartItem } from './CartItem';
import { Button } from './Button';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: flex-end;
`;

const Modal = styled.div`
  width: 100%;
  max-width: 420px;
  height: 100%;
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  flex-direction: column;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.25);
`;

const Header = styled.div`
  padding: 1rem 1.25rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2 {
    margin: 0;
    font-size: 1.2rem;
  }
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: ${({ theme }) => theme.radii.sm};

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
`;

const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 2rem 0;
`;

const Footer = styled.div`
  padding: 1rem 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.05rem;
  font-weight: 700;
`;

const TotalValue = styled.span`
  color: ${({ theme }) => theme.colors.price};
  font-size: 1.25rem;
`;

export function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveFromCart,
  onCheckout,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCheckedOut(false);
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleFinish = () => {
    onCheckout();
    setCheckedOut(true);
  };

  return (
    <Overlay onClick={onClose}>
      <Modal
        role="dialog"
        aria-modal="true"
        aria-label="Seu Carrinho"
        onClick={(event) => event.stopPropagation()}
      >
        <Header>
          <h2>Seu Carrinho</h2>
          <CloseButton type="button" onClick={onClose} aria-label="Fechar carrinho">
            &times;
          </CloseButton>
        </Header>

        <Body>
          {checkedOut ? (
            <EmptyMessage>Compra finalizada com sucesso.</EmptyMessage>
          ) : cartItems.length === 0 ? (
            <EmptyMessage>Seu carrinho está vazio.</EmptyMessage>
          ) : (
            cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveFromCart={onRemoveFromCart}
              />
            ))
          )}
        </Body>

        {cartItems.length > 0 && (
          <Footer>
            <TotalRow>
              <span>Total:</span>
              <TotalValue>{formatPrice(totalPrice)}</TotalValue>
            </TotalRow>
            <Button variant="solid" fullWidth onClick={handleFinish}>
              Finalizar Compra
            </Button>
          </Footer>
        )}
      </Modal>
    </Overlay>
  );
}
