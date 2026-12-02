import { useEffect, useState } from 'react';
import { formatPrice } from '../data/products';
import { CartItem } from './CartItem';
import { Button } from './Button';
import styles from './Cart.module.css';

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
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Seu Carrinho"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2>Seu Carrinho</h2>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Fechar carrinho"
          >
            &times;
          </button>
        </div>

        <div className={styles.body}>
          {checkedOut ? (
            <p className={styles.empty}>Compra finalizada com sucesso.</p>
          ) : cartItems.length === 0 ? (
            <p className={styles.empty}>Seu carrinho está vazio.</p>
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
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Total:</span>
              <span className={styles.totalValue}>{formatPrice(totalPrice)}</span>
            </div>
            <Button variant="solid" fullWidth onClick={handleFinish}>
              Finalizar Compra
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
