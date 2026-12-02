import styled, { css } from 'styled-components';

const variantStyles = {
  solid: css`
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.buttonText};
    border-color: ${({ theme }) => theme.colors.primary};
    padding: 12px 18px;
    font-size: 0.95rem;

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.primaryHover};
      border-color: ${({ theme }) => theme.colors.primaryHover};
    }
  `,
  outline: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.secondary};
    border-color: ${({ theme }) => theme.colors.secondary};
    padding: 12px 18px;
    font-size: 0.95rem;

    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.secondary};
      color: #ffffff;
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.navbarLogo};
    border-color: transparent;
    padding: 6px 10px;
    font-size: 0.875rem;

    &:hover:not(:disabled) {
      opacity: 0.8;
    }
  `,
};

const StyledButton = styled.button`
  border: 2px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  font-weight: bold;
  font-family: inherit;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  transition: background-color ${({ theme }) => theme.transition},
    color ${({ theme }) => theme.transition},
    transform ${({ theme }) => theme.transition},
    opacity ${({ theme }) => theme.transition};

  ${({ $variant }) => variantStyles[$variant] || variantStyles.solid}

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.focus};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export function Button({
  children,
  variant = 'solid',
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  ariaLabel,
  ariaPressed,
}) {
  return (
    <StyledButton
      type={type}
      $variant={variant}
      $fullWidth={fullWidth}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
    >
      {children}
    </StyledButton>
  );
}
