import { useRef, useState } from 'react';
import { LocateFixed, MapPin, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import type { PropertyLocation } from '../../domain/entities/Property';

interface InteractiveLocationMapProps {
  location: PropertyLocation;
  propertyTitle: string;
}

export function InteractiveLocationMap({
  location,
  propertyTitle,
}: InteractiveLocationMapProps) {
  const [zoom, setZoom] = useState(1.1);
  const [resetKey, setResetKey] = useState(0);
  const constraintsRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="px-4 mt-3.5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[14.5px] font-bold text-[#141821]">Location</h3>
        <span className="text-[10px] font-medium text-[#6B7280]">
          {location.regionLabel}
        </span>
      </div>

      <div
        ref={constraintsRef}
        className="relative h-[168px] w-full rounded-[20px] overflow-hidden border border-gray-200/70 shadow-sm bg-[#F4F2EA] select-none"
      >
        {/* Draggable & Zoomable Map Canvas */}
        <motion.div
          key={resetKey}
          drag
          dragConstraints={{ left: -45, right: 45, top: -30, bottom: 30 }}
          dragElastic={0.12}
          animate={{ scale: zoom }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="relative w-full h-full origin-center cursor-grab active:cursor-grabbing"
        >
          <svg
            viewBox="0 0 320 175"
            className="w-full h-full"
            aria-label={`Map showing ${propertyTitle}`}
          >
            <rect width="320" height="175" fill="#F5F3EC" />
            <path d="M 0 15 Q 45 25 65 65 L 0 90 Z" fill="#DDF0D8" />
            <path d="M 215 10 Q 260 5 295 45 L 255 80 Q 220 55 215 10 Z" fill="#DDF0D8" />
            <path d="M 95 120 Q 145 110 175 150 L 125 175 L 80 175 Z" fill="#DDF0D8" />
            <path
              d="M 195 0 C 185 45, 225 75, 245 115 C 260 140, 250 165, 235 175 L 260 175 C 275 155, 280 130, 265 105 C 245 68, 210 42, 215 0 Z"
              fill="#BFE3F7"
            />
            <path d="M 0 42 L 320 58" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 0 105 L 320 92" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M 55 0 L 82 175" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M 145 0 L 130 175" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 245 0 L 295 175" stroke="#FFFFFF" strokeWidth="3" />
            <path
              d="M 10 165 Q 110 95 175 88 T 315 24"
              fill="none"
              stroke="#FAD97F"
              strokeWidth="4.5"
            />
            <path
              d="M 110 0 Q 155 72 178 175"
              fill="none"
              stroke="#FAD97F"
              strokeWidth="4"
            />
            <circle cx="155" cy="90" r="14" fill="none" stroke="#F6C85F" strokeWidth="3" />

            <text x="58" y="34" fontSize="8" fontWeight="600" fill="#64748B">
              Sector 17
            </text>
            <text x="232" y="26" fontSize="8.5" fontWeight="700" fill="#475569">
              Rock Garden
            </text>
            <text x="172" y="96" fontSize="8.5" fontWeight="700" fill="#334155">
              Chandigarh
            </text>
            <text x="34" y="136" fontSize="7.5" fontWeight="600" fill="#64748B">
              Model Town
            </text>
            <text x="242" y="138" fontSize="7.5" fontWeight="600" fill="#64748B">
              Sukhna Lake
            </text>
          </svg>

          {/* Animated Pulsing Property Pin moves with map */}
          <div
            style={{
              left: `${location.markerXPercent}%`,
              top: `${location.markerYPercent}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
          >
            <span className="relative flex items-center justify-center">
              <motion.span
                animate={{ scale: [1, 2.1, 1], opacity: [0.55, 0, 0.55] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
                className="absolute w-7 h-7 rounded-full bg-[#6D5DD3]"
              />
              <span className="relative w-7 h-7 rounded-full bg-[#141821] text-white flex items-center justify-center shadow-lg ring-2 ring-white">
                <MapPin className="w-3.5 h-3.5 fill-white" />
              </span>
            </span>
          </div>
        </motion.div>

        {/* Interactive Map Controls */}
        <div className="absolute right-2.5 bottom-2.5 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.7, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in map"
            className="w-6 h-6 rounded-lg bg-white/95 shadow text-[#141821] flex items-center justify-center hover:bg-white"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out map"
            className="w-6 h-6 rounded-lg bg-white/95 shadow text-[#141821] flex items-center justify-center hover:bg-white"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1.1);
              setResetKey((k) => k + 1);
            }}
            aria-label="Recenter map"
            className="w-6 h-6 rounded-lg bg-white/95 shadow text-[#6D5DD3] flex items-center justify-center hover:bg-white"
          >
            <LocateFixed className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
