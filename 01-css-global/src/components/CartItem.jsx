import { formatPrice } from '../data/products';

export function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item-image" />

      <div className="cart-item-details">
        <h4 className="cart-item-title" title={item.title}>
          {item.title}
        </h4>
        <div className="cart-item-quantity">
          <button
            type="button"
            className="cart-qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label={`Diminuir quantidade de ${item.title}`}
          >
            -
          </button>
          <span className="cart-qty-value">{item.quantity}</span>
          <button
            type="button"
            className="cart-qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label={`Aumentar quantidade de ${item.title}`}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item-subtotal">
        <span className="cart-item-price">{formatPrice(item.price * item.quantity)}</span>
        <button
          type="button"
          onClick={() => onRemoveFromCart(item.id)}
          className="cart-item-remove"
        >
          Remover
        </button>
      </div>
    </div>
  );
}
