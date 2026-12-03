import { Heart, ShieldCheck } from 'lucide-react';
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
      className="flex items-center gap-2.5 w-[206px] shrink-0 p-2 rounded-[16px] bg-white shadow-[0_6px_22px_rgba(13,74,62,0.06)] border border-[#E6ECEA] cursor-pointer select-none"
    >
      <div className="w-12 h-12 rounded-[12px] overflow-hidden shrink-0">
        <img
          src={property.heroImage}
          alt={property.title}
          draggable={false}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <h4 className="text-[12.5px] font-bold text-[#0F1F1C] truncate">
            {property.title}
          </h4>
          {property.verified && (
            <ShieldCheck className="w-3 h-3 text-[#0D4A3E] shrink-0" />
          )}
        </div>
        <p className="text-[11.5px] font-extrabold text-[#0D4A3E] mt-0.5 truncate">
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
              : 'fill-[#D3DDD9] text-[#D3DDD9]'
          }`}
        />
      </motion.button>
    </motion.div>
  );
}
