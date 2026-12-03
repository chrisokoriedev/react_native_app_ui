import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onOpenFilter: () => void;
  hasActiveFilters?: boolean;
}

export function SearchBar({
  value,
  onChange,
  onOpenFilter,
  hasActiveFilters = false,
}: SearchBarProps) {
  return (
    <div className="flex items-center gap-2.5 px-5">
      <div className="flex-1 flex items-center gap-2.5 h-11 px-3.5 rounded-[15px] bg-white shadow-[0_4px_18px_rgba(13,74,62,0.06)] border border-[#E6ECEA] focus-within:border-[#0D4A3E]/45 transition-colors">
        <Search className="w-4 h-4 text-[#7D8C87] shrink-0" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search Lekki, Ikoyi, Abuja..."
          aria-label="Search Places"
          className="w-full bg-transparent text-[13px] font-medium text-[#0F1F1C] placeholder:text-[#8E9C97] focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="text-[#7D8C87] hover:text-[#0F1F1C] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        onClick={onOpenFilter}
        aria-label="Open property filters"
        className="relative w-11 h-11 rounded-[15px] bg-[#0D4A3E] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(13,74,62,0.26)] shrink-0"
      >
        <SlidersHorizontal className="w-[17px] h-[17px]" />
        {hasActiveFilters && (
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#E09F3E] ring-2 ring-white" />
        )}
      </motion.button>
    </div>
  );
}
