import { motion } from 'framer-motion';
import {
  PROPERTY_CATEGORIES,
  type PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface CategoryPillsProps {
  selected: PropertyCategory | 'All';
  onSelect: (category: PropertyCategory | 'All') => void;
  layoutScope?: string;
}

export function CategoryPills({
  selected,
  onSelect,
  layoutScope = 'discover',
}: CategoryPillsProps) {
  return (
    <div className="flex items-center gap-2 px-5 overflow-x-auto no-scrollbar">
      {PROPERTY_CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <motion.button
            key={category}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(isActive ? 'All' : category)}
            className={`relative px-4 h-9 rounded-[12px] text-[12px] font-semibold shrink-0 transition-colors ${
              isActive
                ? 'text-white'
                : 'text-[#3B4B46] bg-white shadow-[0_2px_10px_rgba(13,74,62,0.05)] border border-[#E6ECEA] hover:border-[#0D4A3E]/30'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`category-pill-${layoutScope}`}
                transition={springSnappy}
                className="absolute inset-0 rounded-[12px] bg-[#0D4A3E] shadow-[0_6px_14px_rgba(13,74,62,0.22)]"
              />
            )}
            <span className="relative z-10">{category}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
