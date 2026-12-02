import styled from 'styled-components';
import { formatPrice } from '../data/products';

const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const ItemImage = styled.img`
  width: 56px;
  height: 56px;
  object-fit: contain;
  background-color: #ffffff;
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 4px;
  flex-shrink: 0;
`;

const Details = styled.div`
  flex: 1;
  min-width: 0;
`;

const Title = styled.h4`
  margin: 0 0 6px;
  font-size: 0.9rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const QtyRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const QtyButton = styled.button`
  width: 28px;
  height: 28px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }
`;

const QtyValue = styled.span`
  min-width: 20px;
  text-align: center;
  font-weight: 600;
`;

const Subtotal = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  flex-shrink: 0;
`;

const Price = styled.span`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.price};
  font-size: 0.95rem;
`;

const RemoveButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  padding: 2px 4px;

  &:hover {
    text-decoration: underline;
  }
`;

export function CartItem({ item, onUpdateQuantity, onRemoveFromCart }) {
  return (
    <ItemRow>
      <ItemImage src={item.image} alt={item.title} />

      <Details>
        <Title title={item.title}>{item.title}</Title>
        <QtyRow>
          <QtyButton
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label={`Diminuir quantidade de ${item.title}`}
          >
            -
          </QtyButton>
          <QtyValue>{item.quantity}</QtyValue>
          <QtyButton
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            aria-label={`Aumentar quantidade de ${item.title}`}
          >
            +
          </QtyButton>
        </QtyRow>
      </Details>

      <Subtotal>
        <Price>{formatPrice(item.price * item.quantity)}</Price>
        <RemoveButton type="button" onClick={() => onRemoveFromCart(item.id)}>
          Remover
        </RemoveButton>
      </Subtotal>
    </ItemRow>
  );
}
