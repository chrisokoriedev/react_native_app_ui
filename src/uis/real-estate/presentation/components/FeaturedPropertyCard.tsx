import { Heart, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { formatINR } from '../../domain/value-objects/PropertyCategory';
import { cardReveal } from '@core/presentation/animations/motionPresets';

interface FeaturedPropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function FeaturedPropertyCard({
  property,
  onSelect,
  onToggleFavorite,
}: FeaturedPropertyCardProps) {
  return (
    <motion.article
      variants={cardReveal}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(property.id)}
      className="group relative w-[166px] h-[196px] shrink-0 rounded-[24px] overflow-hidden cursor-pointer shadow-[0_12px_26px_rgba(20,24,33,0.1)] select-none"
    >
      <img
        src={property.heroImage}
        alt={property.title}
        draggable={false}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Bottom Gradient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017]/90 via-[#0D1017]/20 to-transparent" />

      {/* Top-right Price Pill */}
      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#141821]/55 backdrop-blur-md text-[10px] font-semibold text-white tracking-tight">
        {formatINR(property.price, property.pricePeriod)}
      </div>

      {/* Bottom Info + Heart */}
      <div className="absolute bottom-3.5 left-3.5 right-3 flex items-end justify-between gap-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1 mb-0.5">
            <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
            <span className="text-[10.5px] font-semibold text-white/95">
              {property.rating.toFixed(1)}
            </span>
          </div>
          <h3 className="text-[14px] font-bold text-white leading-tight truncate">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 mt-0.5 text-white/85">
            <MapPin className="w-2.5 h-2.5 shrink-0" />
            <span className="text-[10px] font-medium truncate">
              {property.neighborhood}
            </span>
          </div>
        </div>

        {/* Clean Minimal Heart matching reference UI */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.75 }}
          animate={property.isFavorite ? { scale: [1, 1.35, 0.9, 1] } : { scale: 1 }}
          transition={{ duration: 0.34 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(property.id);
          }}
          aria-label={
            property.isFavorite
              ? `Remove ${property.title} from favorites`
              : `Save ${property.title} to favorites`
          }
          className="p-1.5 -mr-1 -mb-0.5 rounded-full hover:bg-white/10 transition-colors shrink-0"
        >
          <Heart
            className={`w-[17px] h-[17px] transition-colors ${
              property.isFavorite ? 'fill-[#EF4444] text-[#EF4444]' : 'text-white stroke-[1.9]'
            }`}
          />
        </motion.button>
      </div>
    </motion.article>
  );
}
