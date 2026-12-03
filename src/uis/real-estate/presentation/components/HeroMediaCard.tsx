import { useState } from 'react';
import { Check, ChevronLeft, Heart, Share2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { formatNairaSpaced } from '../../domain/value-objects/PropertyCategory';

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
      <div className="relative h-[268px] w-full rounded-[28px] overflow-hidden shadow-[0_14px_30px_rgba(13,74,62,0.14)]">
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#07261F]/90 via-[#07261F]/18 to-transparent" />

        {/* Sleek Frosted Glass Top Navigation Controls */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          {onBack ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={onBack}
              aria-label="Back to Discover"
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/45 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 -ml-0.5" />
            </motion.button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            {property.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#0D4A3E] shadow-sm">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            )}
            {onBack && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={handleShare}
                aria-label="Share property"
                className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/45 transition-colors"
              >
                {shared ? (
                  <Check className="w-4 h-4 text-emerald-300" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Bottom Overlay: Listing Type + Naira Price + Favorite Square */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div>
            <span className="block text-[17px] font-semibold text-white/95 leading-tight">
              {property.listingType} · {property.paymentFlexibility}
            </span>
            <span className="block text-[15.5px] font-bold text-white mt-0.5 tracking-tight">
              {formatNairaSpaced(property.price, property.pricePeriod)}
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            animate={property.isFavorite ? { scale: [1, 1.28, 0.92, 1] } : { scale: 1 }}
            transition={{ duration: 0.32 }}
            onClick={() => onToggleFavorite(property.id)}
            aria-label={property.isFavorite ? 'Remove favorite' : 'Add favorite'}
            className="w-10 h-10 rounded-[13px] bg-[#0D4A3E]/80 backdrop-blur-md border border-white/25 flex items-center justify-center"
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
