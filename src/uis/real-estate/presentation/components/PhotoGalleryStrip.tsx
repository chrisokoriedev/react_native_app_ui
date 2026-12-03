import { motion } from 'framer-motion';

interface PhotoGalleryStripProps {
  photos: readonly string[];
  onSelectPhoto: (index: number) => void;
  onSeeAll: () => void;
}

export function PhotoGalleryStrip({
  photos,
  onSelectPhoto,
  onSeeAll,
}: PhotoGalleryStripProps) {
  return (
    <section className="px-4 mt-4">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-[14.5px] font-bold text-[#111827]">Photos</h3>
        <button
          type="button"
          onClick={onSeeAll}
          className="text-[11.5px] font-semibold text-[#0D4A3E] hover:text-[#0A3B31] transition-colors"
        >
          See all
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {photos.slice(0, 4).map((photo, index) => (
          <motion.button
            key={`${photo}-${index}`}
            type="button"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.25 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectPhoto(index)}
            className="aspect-square rounded-[14px] overflow-hidden shadow-sm ring-1 ring-black/5"
          >
            <img
              src={photo}
              alt={`Property photo ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.button>
        ))}
      </div>
    </section>
  );
}
