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
    <div className="flex items-center gap-2.5 px-5">
      {PROPERTY_CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <motion.button
            key={category}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(isActive ? 'All' : category)}
            className={`relative flex-1 h-9 rounded-[12px] text-[12.5px] font-semibold transition-colors ${
              isActive
                ? 'text-white'
                : 'text-[#374151] bg-white shadow-[0_2px_10px_rgba(20,24,33,0.04)] border border-gray-100 hover:border-gray-200'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`category-pill-${layoutScope}`}
                transition={springSnappy}
                className="absolute inset-0 rounded-[12px] bg-[#141821] shadow-[0_6px_14px_rgba(20,24,33,0.18)]"
              />
            )}
            <span className="relative z-10">{category}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
