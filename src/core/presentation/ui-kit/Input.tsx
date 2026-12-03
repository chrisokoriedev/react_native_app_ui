import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  error?: string | null;
}

export function Input({
  label,
  leftIcon,
  rightSlot,
  error,
  className = '',
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label ? (
        <label className="block text-[11.5px] font-semibold text-[#374151] mb-1.5">
          {label}
        </label>
      ) : null}
      <div
        className={`flex items-center gap-2.5 h-11 px-3.5 rounded-[13px] bg-white border transition-colors ${
          error
            ? 'border-[#DC2626]'
            : 'border-[#E2E8E5] focus-within:border-[#0D4A3E]'
        } ${className}`}
      >
        {leftIcon ? <span className="text-[#9CA3AF] shrink-0">{leftIcon}</span> : null}
        <input
          className="w-full bg-transparent text-[13px] font-medium text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
          {...props}
        />
        {rightSlot ? <span className="shrink-0">{rightSlot}</span> : null}
      </div>
      {error ? (
        <p className="mt-1 text-[11px] font-medium text-[#DC2626]">{error}</p>
      ) : null}
    </div>
  );
}
