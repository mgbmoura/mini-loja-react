import { formatPrice } from '../data/products';
import { Button } from './Button';

export function ProductCard({
  product,
  cartQuantity = 0,
  onAddToCart,
  onUpdateQuantity,
  onBuy,
}) {
  if (!product) return null;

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
          ★ {product.rating.rate.toFixed(1)}
        </p>
      )}

      <p className="product-price">{formatPrice(product.price)}</p>

      <div className="product-actions">
        {cartQuantity > 0 ? (
          <div className="card-qty-control" aria-label={`Quantidade de ${product.title} no carrinho`}>
            <button
              type="button"
              className="card-qty-btn"
              onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
              aria-label={`Diminuir quantidade de ${product.title}`}
            >
              -
            </button>
            <span className="card-qty-value" aria-live="polite">
              {cartQuantity}
            </span>
            <button
              type="button"
              className="card-qty-btn"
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
