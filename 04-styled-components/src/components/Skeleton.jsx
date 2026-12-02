import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.45;
  }
`;

const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.card};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  padding: 16px;
`;

const Box = styled.div`
  background-color: ${({ theme }) => theme.colors.skeleton};
  border-radius: ${({ theme }) => theme.radii.sm};
  animation: ${pulse} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const MediaBox = styled(Box)`
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: 200px;
  margin-bottom: 1rem;
`;

const Line = styled(Box)`
  height: 16px;
  width: ${({ $width }) => $width || '90%'};
  margin-bottom: 8px;
`;

const PriceBox = styled(Box)`
  height: 24px;
  width: 45%;
  margin: 6px 0 16px;
`;

const Actions = styled.div`
  width: 100%;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ButtonBox = styled(Box)`
  height: 44px;
  width: 100%;
`;

export function Skeleton() {
  return (
    <Card aria-hidden="true">
      <MediaBox />
      <Line />
      <Line $width="60%" />
      <PriceBox />
      <Actions>
        <ButtonBox />
        <ButtonBox />
      </Actions>
    </Card>
  );
}
