import { useState } from 'react';
import {
  Bus,
  GraduationCap,
  Hospital,
  Landmark,
  TrainFront,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { FacilityIconKey, PublicFacility } from '../../domain/entities/Property';

interface PublicFacilitiesGridProps {
  facilities: readonly PublicFacility[];
}

const ICON_MAP: Record<FacilityIconKey, typeof Landmark> = {
  temple: Landmark,
  railway: TrainFront,
  restaurant: UtensilsCrossed,
  school: GraduationCap,
  bus: Bus,
  hospital: Hospital,
};

export function PublicFacilitiesGrid({ facilities }: PublicFacilitiesGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section className="px-4 mt-3">
      <h3 className="text-[14.5px] font-bold text-[#141821] mb-3">
        Public Facilities
      </h3>

      <div className="grid grid-cols-3 gap-x-2 gap-y-3">
        {facilities.map((facility) => {
          const Icon = ICON_MAP[facility.iconKey];
          const isSelected = selectedId === facility.id;

          return (
            <motion.button
              key={facility.id}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedId(isSelected ? null : facility.id)}
              className={`flex items-center gap-1.5 py-1.5 px-1.5 rounded-xl text-left transition-colors ${
                isSelected ? 'bg-[#6D5DD3]/10' : 'hover:bg-gray-50'
              }`}
            >
              <Icon
                className={`w-[15px] h-[15px] shrink-0 stroke-[1.7] ${
                  isSelected ? 'text-[#6D5DD3]' : 'text-[#6B7280]'
                }`}
              />
              <div className="min-w-0">
                <span className="block text-[10.5px] font-semibold text-[#374151] truncate">
                  {facility.label}
                </span>
                {isSelected && (
                  <motion.span
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="block text-[9px] font-medium text-[#6D5DD3]"
                  >
                    {facility.distanceLabel}
                  </motion.span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
