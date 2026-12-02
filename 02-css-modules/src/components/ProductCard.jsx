import { formatPrice } from '../data/products';
import { Button } from './Button';
import styles from './ProductCard.module.css';

export function ProductCard({
  product,
  cartQuantity = 0,
  onAddToCart,
  onUpdateQuantity,
  onBuy,
}) {
  if (!product) return null;

  const tagClass =
    product.tag === 'Promo'
      ? `${styles.tag} ${styles.tagPromo}`
      : `${styles.tag} ${styles.tagNew}`;

  return (
    <article className={styles.card}>
      {product.tag && <span className={tagClass}>{product.tag}</span>}

      <div className={styles.media}>
        <img
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          loading="lazy"
          className={styles.image}
        />
      </div>

      <h3 className={styles.title} title={product.title}>
        {product.title}
      </h3>

      {product.rating && (
        <p
          className={styles.rating}
          aria-label={`Avaliação ${product.rating.rate.toFixed(1)} de 5`}
        >
          ★ {product.rating.rate.toFixed(1)}
        </p>
      )}

      <p className={styles.price}>{formatPrice(product.price)}</p>

      <div className={styles.actions}>
        {cartQuantity > 0 ? (
          <div
            className={styles.qtyControl}
            aria-label={`Quantidade de ${product.title} no carrinho`}
          >
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
              aria-label={`Diminuir quantidade de ${product.title}`}
            >
              -
            </button>
            <span className={styles.qtyValue} aria-live="polite">
              {cartQuantity}
            </span>
            <button
              type="button"
              className={styles.qtyBtn}
              onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
              aria-label={`Aumentar quantidade de ${product.title}`}
            >
              +
            </button>
          </div>
        ) : (
          <Button
            variant="solid"
            fullWidth
            onClick={() => onAddToCart(product)}
            ariaLabel={`Adicionar ${product.title} ao carrinho`}
          >
            Adicionar ao Carrinho
          </Button>
        )}

        <Button
          variant="outline"
          fullWidth
          onClick={() => onBuy(product)}
          ariaLabel={`Comprar ${product.title}`}
        >
          Comprar
        </Button>
      </div>
    </article>
  );
}
