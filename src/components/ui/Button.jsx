export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed select-none';

  const variants = {
    primary: disabled
      ? 'bg-[#e5e5e8] text-[#a6a6ad]'
      : 'bg-[#18171d] text-white hover:bg-[#2a2833]',
    purple: disabled
      ? 'bg-[#e5e5e8] text-[#a6a6ad]'
      : 'bg-[#523df5] text-white hover:bg-[#4431d8]',
    secondary:
      'bg-white text-[#18171d] border border-[#e2e0e6] hover:bg-[#fafaf8]',
    secondaryWarm:
      'bg-[#fafaf8] text-[#353241] border border-[#e2e0e6] hover:bg-[#f1f0ec]',
    danger: 'bg-[#c8534f] text-white hover:bg-[#b54743]',
    dangerOutline:
      'bg-white text-[#c8534f] border border-[#e5b5b3] hover:bg-[#fdf4f4]',
    ghost: 'bg-transparent text-[#5f5f69] hover:text-[#18171d]',
    white: 'bg-white text-[#18171d] hover:bg-[#f5f5f7]',
  };

  const sizes = {
    xs: 'h-[33px] px-3.5 text-[13px] rounded-[8px]',
    sm: 'h-[35px] px-4 text-[13.5px] rounded-[8px]',
    md: 'h-[40px] px-[18px] text-[14px] rounded-[8px]',
    lg: 'h-[48px] px-6 text-[16px] rounded-[8px]',
    xl: 'h-[64px] px-7 text-[16px] rounded-[12px]',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
