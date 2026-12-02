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

  const tagClasses =
    product.tag === 'Promo'
      ? 'bg-brand-red text-white dark:bg-brand-redLight'
      : 'bg-brand-yellow text-[#222222]';

  return (
    <article className="relative border border-[#dddddd] dark:border-[#333333] rounded-lg flex flex-col items-center bg-white dark:bg-[#1e1e1e] shadow-md hover:-translate-y-1.5 hover:shadow-xl transition-[transform,box-shadow] duration-200 p-4 text-center">
      {product.tag && (
        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${tagClasses}`}
        >
          {product.tag}
        </span>
      )}

      <div className="w-full aspect-square max-h-[200px] mb-4 bg-white rounded p-2 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          loading="lazy"
          className="w-full h-full object-contain block"
        />
      </div>

      <h3
        className="w-full text-[1.05rem] font-bold my-2 line-clamp-2 min-h-[2.75rem] leading-snug"
        title={product.title}
      >
        {product.title}
      </h3>

      {product.rating && (
        <p
          className="text-sm text-[#666666] dark:text-[#bdbdbd] mb-2"
          aria-label={`Avaliação ${product.rating.rate.toFixed(1)} de 5`}
        >
          ★ {product.rating.rate.toFixed(1)}
        </p>
      )}

      <p className="text-[1.45rem] font-bold text-brand-price dark:text-brand-priceDark mb-4">
        {formatPrice(product.price)}
      </p>

      <div className="w-full mt-auto flex flex-col gap-2">
        {cartQuantity > 0 ? (
          <div
            className="w-full min-h-[44px] flex items-center justify-between border-2 border-brand-yellow rounded bg-brand-yellow text-[#333333] dark:text-[#121212] overflow-hidden"
            aria-label={`Quantidade de ${product.title} no carrinho`}
          >
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
              aria-label={`Diminuir quantidade de ${product.title}`}
              className="w-11 h-10 bg-transparent border-0 text-xl font-bold cursor-pointer hover:bg-brand-yellowHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red"
            >
              -
            </button>
            <span className="text-base font-bold" aria-live="polite">
              {cartQuantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
              aria-label={`Aumentar quantidade de ${product.title}`}
              className="w-11 h-10 bg-transparent border-0 text-xl font-bold cursor-pointer hover:bg-brand-yellowHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red"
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
