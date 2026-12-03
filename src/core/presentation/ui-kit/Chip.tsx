import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { springSnappy } from '../animations/motionPresets';

interface ChipProps {
  active?: boolean;
  layoutId?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}

export function Chip({
  active = false,
  layoutId,
  onClick,
  children,
  className = '',
}: ChipProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative px-4 h-9 rounded-[12px] text-[12px] font-semibold shrink-0 transition-colors cursor-pointer ${
        active
          ? 'text-white'
          : 'text-[#374151] bg-white border border-[#EAEFED] shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:border-[#0D4A3E]/30'
      } ${className}`}
    >
      {active && layoutId ? (
        <motion.span
          layoutId={layoutId}
          transition={springSnappy}
          className="absolute inset-0 rounded-[12px] bg-[#0D4A3E] shadow-[0_6px_14px_rgba(13,74,62,0.2)]"
        />
      ) : active ? (
        <span className="absolute inset-0 rounded-[12px] bg-[#0D4A3E]" />
      ) : null}
      <span className="relative z-10 flex items-center justify-center gap-1.5">{children}</span>
    </motion.button>
  );
}
