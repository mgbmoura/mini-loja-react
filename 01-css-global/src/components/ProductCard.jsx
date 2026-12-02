import { useState } from 'react';
import { formatPrice } from '../data/products';
import { Button } from './Button';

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
    product.tag === 'Promo' ? 'product-tag product-tag--promo' : 'product-tag product-tag--new';

  return (
    <article className="product-card">
      {product.tag && <span className={tagClass}>{product.tag}</span>}

      <div className="product-media">
        <img
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          loading="lazy"
          className="product-image"
        />
      </div>

      <h3 className="product-title" title={product.title}>
        {product.title}
      </h3>

      {product.rating && (
        <p
          className="product-rating"
          aria-label={`Avaliação ${product.rating.rate.toFixed(1)} de 5`}
        >
          ★ {product.rating.rate.toFixed(1)} ({product.rating.count} reviews)
        </p>
      )}

      <p className="product-price">{formatPrice(product.price)}</p>

      <div className="product-actions">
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
