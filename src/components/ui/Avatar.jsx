export function Avatar({
  src,
  initial,
  name = '',
  size = 24,
  variant = 'light',
  className = '',
}) {
  const sizeStyles = {
    24: 'size-[24px] text-[12px]',
    32: 'size-[32px] text-[12px]',
    40: 'size-[40px] text-[15px]',
    52: 'size-[52px] text-[18px]',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover shrink-0 ${sizeStyles[size] || 'size-[24px]'} ${className}`}
      />
    );
  }

  const bgClass =
    variant === 'dark'
      ? 'bg-[#32313a] text-white'
      : 'bg-[#f1f0f4] text-[#353241] border border-[#e5e4ea]';

  return (
    <div
      className={`rounded-full flex items-center justify-center font-semibold shrink-0 ${bgClass} ${
        sizeStyles[size] || 'size-[24px] text-[12px]'
      } ${className}`}
    >
      {initial}
    </div>
  );
}
