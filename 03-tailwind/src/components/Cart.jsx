import { useEffect, useState } from 'react';
import { formatPrice } from '../data/products';
import { CartItem } from './CartItem';
import { Button } from './Button';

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
    <div
      className="fixed inset-0 z-40 bg-black/55 flex justify-end"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Seu Carrinho"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[420px] h-full bg-white dark:bg-[#1e1e1e] text-[#333333] dark:text-[#f1f1f1] flex flex-col shadow-2xl"
      >
        <div className="px-5 py-4 border-b border-[#dddddd] dark:border-[#333333] flex items-center justify-between">
          <h2 className="m-0 text-lg font-bold">Seu Carrinho</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="bg-transparent border-0 text-2xl leading-none cursor-pointer px-2 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {checkedOut ? (
            <p className="text-center text-[#666666] dark:text-[#bdbdbd] my-8">
              Compra finalizada com sucesso.
            </p>
          ) : cartItems.length === 0 ? (
            <p className="text-center text-[#666666] dark:text-[#bdbdbd] my-8">
              Seu carrinho está vazio.
            </p>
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
          <div className="px-5 py-4 border-t border-[#dddddd] dark:border-[#333333] flex flex-col gap-3">
            <div className="flex justify-between items-center font-bold text-base">
              <span>Total:</span>
              <span className="text-brand-price dark:text-brand-priceDark text-xl">
                {formatPrice(totalPrice)}
              </span>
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
