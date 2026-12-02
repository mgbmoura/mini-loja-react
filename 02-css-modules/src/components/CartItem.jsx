import { formatPrice } from '../data/products';
import styles from './Cart.module.css';

export function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  return (
    <div className={styles.item}>
      <img src={item.image} alt={item.title} className={styles.itemImage} />

      <div className={styles.itemDetails}>
        <h4 className={styles.itemTitle} title={item.title}>
          {item.title}
        </h4>
        <div className={styles.itemQty}>
          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label={`Diminuir quantidade de ${item.title}`}
          >
            -
          </button>
          <span className={styles.qtyValue}>{item.quantity}</span>
          <button
            type="button"
            className={styles.qtyBtn}
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label={`Aumentar quantidade de ${item.title}`}
          >
            +
          </button>
        </div>
      </div>

      <div className={styles.itemSubtotal}>
        <span className={styles.itemPrice}>{formatPrice(item.price * item.quantity)}</span>
        <button
          type="button"
          onClick={() => onRemoveFromCart(item.id)}
          className={styles.removeBtn}
        >
          Remover
        </button>
      </div>
    </div>
  );
}
