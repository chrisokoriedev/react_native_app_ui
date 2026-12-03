import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0D4A3E] hover:bg-[#0A3B31] text-white shadow-[0_6px_18px_rgba(13,74,62,0.2)]',
  secondary:
    'bg-[#EFF5F3] hover:bg-[#E2ECE9] text-[#0D4A3E]',
  outline:
    'bg-white hover:bg-[#F9FBFA] text-[#111827] border border-[#D8E0DD] shadow-[0_1px_2px_rgba(0,0,0,0.03)]',
  ghost:
    'bg-transparent hover:bg-[#F4F6F5] text-[#4B5563]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[12px] rounded-[11px]',
  md: 'h-11 px-4 text-[13px] rounded-[13px]',
  lg: 'h-[50px] px-5 text-[14px] rounded-[14px]',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  className = '',
  disabled,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors focus:outline-none disabled:opacity-55 disabled:pointer-events-none cursor-pointer ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
