import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { springGentle } from '../animations/motionPresets';

interface PhoneFrameProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
  label?: string;
  size?: 'app' | 'compact';
}

export function PhoneFrame({
  children,
  className = '',
  elevated = false,
  label,
  size = 'app',
}: PhoneFrameProps) {
  const frameSizeClasses =
    size === 'compact'
      ? 'w-[318px] h-[676px] rounded-[42px] border-[5px]'
      : 'w-full h-[100dvh] sm:w-[376px] sm:h-[min(788px,calc(100dvh-48px))] sm:rounded-[46px] sm:border-[6px]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springGentle}
      className={`flex flex-col items-center ${size === 'app' ? 'w-full sm:w-auto' : ''} ${className}`}
    >
      <div
        className={`relative ${frameSizeClasses} bg-white border-white/95 overflow-hidden flex flex-col ${
          elevated
            ? 'sm:shadow-[0_32px_72px_-16px_rgba(20,24,33,0.24),0_12px_28px_-8px_rgba(20,24,33,0.1)]'
            : 'sm:shadow-[0_24px_56px_-14px_rgba(20,24,33,0.16),0_8px_20px_-8px_rgba(20,24,33,0.08)]'
        }`}
      >
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-white">
          {children}
        </div>
        {/* Home Indicator Bar */}
        <div className="shrink-0 h-5 w-full bg-white flex items-center justify-center pointer-events-none">
          <div className="w-28 h-[4px] rounded-full bg-[#141821]/85" />
        </div>
      </div>
      {label ? (
        <span className="mt-2.5 text-[11px] font-semibold tracking-wider text-[#525866] uppercase">
          {label}
        </span>
      ) : null}
    </motion.div>
  );
}
