const VARIANT_CLASSES = {
  solid:
    'bg-brand-yellow text-[#333333] border-brand-yellow hover:bg-brand-yellowHover hover:border-brand-yellowHover dark:text-[#121212] px-[18px] py-3 text-[0.95rem]',
  outline:
    'bg-transparent text-brand-red border-brand-red hover:bg-brand-red hover:text-white dark:text-brand-redLight dark:border-brand-redLight dark:hover:bg-brand-redLight dark:hover:text-white px-[18px] py-3 text-[0.95rem]',
  ghost:
    'bg-transparent text-brand-red dark:text-brand-yellow border-transparent px-2.5 py-1.5 text-sm hover:opacity-80',
};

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
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      className={[
        'rounded font-bold border-2 transition-[background-color,color,transform,opacity] duration-200 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-red focus-visible:ring-offset-2 dark:focus-visible:ring-brand-yellow dark:focus-visible:ring-offset-[#121212]',
        'disabled:opacity-55 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.solid,
        fullWidth ? 'w-full' : '',
      ].join(' ')}
    >
      {children}
    </button>
  );
}
