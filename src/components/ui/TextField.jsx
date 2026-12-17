import { useState } from 'react';
import iconEye from '../../assets/icons/icon-eye.svg';

export function TextField({
  value,
  onChange,
  placeholder,
  type = 'text',
  error = false,
  showPasswordToggle = false,
  className = '',
  inputClassName = '',
  ...props
}) {
  const [revealed, setRevealed] = useState(false);
  const resolvedType = showPasswordToggle ? (revealed ? 'text' : 'password') : type;

  return (
    <div
      className={`relative flex h-[56px] w-full items-center rounded-[8px] bg-white px-4 transition-colors ${
        error
          ? 'border-[1.5px] border-[#db332e]'
          : 'border border-[#e2e0e6] focus-within:border-[#353241]'
      } ${className}`}
    >
      <input
        type={resolvedType}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full min-w-0 bg-transparent text-[16px] leading-[24px] text-[#353241] placeholder:text-[#6c6c77] focus:outline-none ${
          showPasswordToggle ? 'pr-8' : ''
        } ${inputClassName}`}
        {...props}
      />
      {showPasswordToggle && (
        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          aria-label={revealed ? 'Hide password' : 'Show password'}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex size-[20px] items-center justify-center cursor-pointer opacity-80 hover:opacity-100"
        >
          <img src={iconEye} alt="" className="size-[20px]" />
        </button>
      )}
    </div>
  );
}
