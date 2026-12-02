import { formatPrice } from '../data/products';

export function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  return (
    <div className="flex items-center gap-3 pb-3 border-b border-[#dddddd] dark:border-[#333333]">
      <img
        src={item.image}
        alt={item.title}
        className="w-14 h-14 object-contain bg-white rounded p-1 shrink-0"
      />

      <div className="flex-1 min-w-0">
        <h4 className="m-0 mb-1.5 text-sm font-semibold line-clamp-2" title={item.title}>
          {item.title}
        </h4>
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label={`Diminuir quantidade de ${item.title}`}
            className="w-7 h-7 rounded border border-[#dddddd] dark:border-[#333333] bg-[#f5f5f5] dark:bg-[#121212] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
          >
            -
          </button>
          <span className="min-w-[20px] text-center font-semibold">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label={`Aumentar quantidade de ${item.title}`}
            className="w-7 h-7 rounded border border-[#dddddd] dark:border-[#333333] bg-[#f5f5f5] dark:bg-[#121212] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red dark:focus-visible:ring-brand-yellow"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="font-bold text-brand-price dark:text-brand-priceDark text-[0.95rem]">
          {formatPrice(item.price * item.quantity)}
        </span>
        <button
          type="button"
          onClick={() => onRemoveFromCart(item.id)}
          className="bg-transparent border-0 text-brand-red dark:text-brand-redLight text-xs font-semibold cursor-pointer px-1 py-0.5 hover:underline"
        >
          Remover
        </button>
      </div>
    </div>
  );
}
