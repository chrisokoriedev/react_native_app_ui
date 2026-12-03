import { Bath, BedDouble, CarFront, Clock, Maximize2, Sofa } from 'lucide-react';
import { motion } from 'framer-motion';
import type { PropertySpecs } from '../../domain/entities/Property';
import { staggerContainer, fadeSlideUp } from '@core/presentation/animations/motionPresets';

interface PropertySpecsGridProps {
  specs: PropertySpecs;
}

export function PropertySpecsGrid({ specs }: PropertySpecsGridProps) {
  const items = [
    { icon: BedDouble, value: String(specs.bedrooms), label: 'Bedrooms' },
    { icon: Bath, value: String(specs.bathrooms), label: 'Bathrooms' },
    { icon: Maximize2, value: String(specs.areaSqft), label: 'Area (in sqft)' },
    { icon: Clock, value: String(specs.builtYear), label: 'Built in year' },
    { icon: Sofa, value: String(specs.livingRooms), label: 'Living Room' },
    { icon: CarFront, value: `${specs.parkingCars} Cars`, label: 'Parking (indoor)' },
  ];

  return (
    <section className="px-4 mt-4">
      <h3 className="text-[14.5px] font-bold text-[#141821] mb-3">Property Details</h3>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-x-2 gap-y-3.5"
      >
        {items.map(({ icon: Icon, value, label }) => (
          <motion.div
            key={label}
            variants={fadeSlideUp}
            className="flex flex-col items-start"
          >
            <div className="flex items-center gap-1.5 text-[#141821]">
              <Icon className="w-[15px] h-[15px] text-[#6B7280] stroke-[1.7]" />
              <span className="text-[12px] font-bold">{value}</span>
            </div>
            <span className="text-[10px] font-medium text-[#6B7280] mt-0.5 leading-tight">
              {label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
