import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { formatNaira } from '../../domain/value-objects/PropertyCategory';

interface NearbyPropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function NearbyPropertyCard({
  property,
  onSelect,
  onToggleFavorite,
}: NearbyPropertyCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(property.id)}
      className="flex items-center gap-3 w-[212px] shrink-0 p-2.5 rounded-[18px] bg-white shadow-[0_4px_18px_rgba(17,24,39,0.05)] border border-[#EEF1F0] cursor-pointer select-none"
    >
      <div className="w-[52px] h-[52px] rounded-[13px] overflow-hidden shrink-0">
        <img
          src={property.heroImage}
          alt={property.title}
          draggable={false}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-[13px] font-bold text-[#111827] truncate">
          {property.title}
        </h4>
        <p className="text-[10.5px] text-[#6B7280] truncate">{property.neighborhood}</p>
        <p className="text-[11.5px] font-bold text-[#0D4A3E] mt-0.5 truncate">
          {formatNaira(property.price, property.pricePeriod)}
        </p>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.76 }}
        animate={property.isFavorite ? { scale: [1, 1.3, 0.92, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(property.id);
        }}
        aria-label={property.isFavorite ? 'Unfavorite' : 'Favorite'}
        className="p-1.5 shrink-0"
      >
        <Heart
          className={`w-[16px] h-[16px] transition-colors ${
            property.isFavorite
              ? 'fill-[#EF4444] text-[#EF4444]'
              : 'fill-[#D1D5DB] text-[#D1D5DB]'
          }`}
        />
      </motion.button>
    </motion.div>
  );
}
