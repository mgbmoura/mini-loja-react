import styled from 'styled-components';
import { formatPrice } from '../data/products';
import { Button } from './Button';

const Card = styled.article`
  position: relative;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.card};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: transform ${({ theme }) => theme.transition},
    box-shadow ${({ theme }) => theme.transition};
  padding: 16px;
  text-align: center;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Tag = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  background-color: ${({ theme, $isPromo }) =>
    $isPromo ? theme.colors.secondary : theme.colors.primary};
  color: ${({ $isPromo }) => ($isPromo ? '#ffffff' : '#222222')};
`;

const Media = styled.div`
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: 200px;
  margin-bottom: 1rem;
  background-color: #ffffff;
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
`;

const Title = styled.h3`
  font-size: 1.05rem;
  margin: 0.5rem 0;
  width: 100%;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.75rem;
  line-height: 1.3;
`;

const Rating = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0 0 0.5rem;
`;

const Price = styled.p`
  font-size: 1.45rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.price};
  margin: 0 0 1rem;
`;

const Actions = styled.div`
  width: 100%;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const QtyControl = styled.div`
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radii.sm};
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.buttonText};
  overflow: hidden;
`;

const QtyBtn = styled.button`
  width: 44px;
  height: 40px;
  border: none;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.buttonText};
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color ${({ theme }) => theme.transition};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: -3px;
  }
`;

const QtyValue = styled.span`
  font-size: 1rem;
  font-weight: 700;
`;

export function ProductCard({
  product,
  cartQuantity = 0,
  onAddToCart,
  onUpdateQuantity,
  onBuy,
}) {
  if (!product) return null;

  return (
    <Card>
      {product.tag && <Tag $isPromo={product.tag === 'Promo'}>{product.tag}</Tag>}

      <Media>
        <ProductImage
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
          loading="lazy"
        />
      </Media>

      <Title title={product.title}>{product.title}</Title>

      {product.rating && (
        <Rating aria-label={`Avaliação ${product.rating.rate.toFixed(1)} de 5`}>
          ★ {product.rating.rate.toFixed(1)}
        </Rating>
      )}

      <Price>{formatPrice(product.price)}</Price>

      <Actions>
        {cartQuantity > 0 ? (
          <QtyControl aria-label={`Quantidade de ${product.title} no carrinho`}>
            <QtyBtn
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity - 1)}
              aria-label={`Diminuir quantidade de ${product.title}`}
            >
              -
            </QtyBtn>
            <QtyValue aria-live="polite">{cartQuantity}</QtyValue>
            <QtyBtn
              type="button"
              onClick={() => onUpdateQuantity(product.id, cartQuantity + 1)}
              aria-label={`Aumentar quantidade de ${product.title}`}
            >
              +
            </QtyBtn>
          </QtyControl>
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
      </Actions>
    </Card>
  );
}
