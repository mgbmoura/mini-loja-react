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
  const classes = ['button', `button--${variant}`, fullWidth ? 'button--full' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
    >
      {children}
    </button>
  );
}
