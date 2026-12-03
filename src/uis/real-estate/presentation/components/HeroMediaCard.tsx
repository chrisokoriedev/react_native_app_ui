import { useState } from 'react';
import { Check, ChevronLeft, Heart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { formatINRSpaced } from '../../domain/value-objects/PropertyCategory';

interface HeroMediaCardProps {
  property: Property;
  onToggleFavorite: (id: string) => void;
  onBack?: () => void;
}

export function HeroMediaCard({
  property,
  onToggleFavorite,
  onBack,
}: HeroMediaCardProps) {
  const [shared, setShared] = useState(false);

  const handleShare = () => {
    setShared(true);
    window.setTimeout(() => setShared(false), 1800);
  };

  return (
    <div className="px-3.5 pt-3.5">
      <div className="relative h-[268px] w-full rounded-[28px] overflow-hidden shadow-[0_14px_30px_rgba(20,24,33,0.12)]">
        <motion.img
          key={property.heroImage}
          initial={{ scale: 1.05, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          src={property.heroImage}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {/* Bottom Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017]/85 via-[#0D1017]/15 to-transparent" />

        {/* Sleek Frosted Glass Top Navigation Controls (only in Interactive Flow) */}
        {onBack && (
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={onBack}
              aria-label="Back to Discover"
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/45 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 -ml-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={handleShare}
              aria-label="Share property"
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/45 transition-colors"
            >
              {shared ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
            </motion.button>
          </div>
        )}

        {/* Bottom Overlay: Listing Type + Price + Favorite Square */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <span className="block text-[17px] font-semibold text-white/95 leading-tight">
              {property.listingType}
            </span>
            <span className="block text-[15px] font-bold text-white mt-0.5 tracking-tight">
              {formatINRSpaced(property.price, property.pricePeriod)}
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            animate={property.isFavorite ? { scale: [1, 1.28, 0.92, 1] } : { scale: 1 }}
            transition={{ duration: 0.32 }}
            onClick={() => onToggleFavorite(property.id)}
            aria-label={property.isFavorite ? 'Remove favorite' : 'Add favorite'}
            className="w-10 h-10 rounded-[13px] bg-[#141821]/65 backdrop-blur-md border border-white/25 flex items-center justify-center"
          >
            <Heart
              className={`w-[18px] h-[18px] transition-colors ${
                property.isFavorite ? 'fill-[#EF4444] text-[#EF4444]' : 'text-white'
              }`}
            />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
