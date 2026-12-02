import { useState } from 'react';
import { formatPrice } from '../data/products';
import { Button } from './Button';
import styles from './ProductCard.module.css';

export function ProductCard({ product, onAddToCart, onBuy }) {
  const [isAdding, setIsAdding] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 300);
  };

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
          ★ {product.rating.rate.toFixed(1)} ({product.rating.count} reviews)
        </p>
      )}

      <p className={styles.price}>{formatPrice(product.price)}</p>

      <div className={styles.actions}>
        <Button
          variant="solid"
          fullWidth
          disabled={isAdding}
          onClick={handleAdd}
          ariaLabel={`Adicionar ${product.title} ao carrinho`}
        >
          {isAdding ? 'Adicionado' : 'Adicionar ao Carrinho'}
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={() => (onBuy ? onBuy(product) : handleAdd())}
          ariaLabel={`Comprar ${product.title}`}
        >
          Comprar
        </Button>
      </div>
    </article>
  );
}
