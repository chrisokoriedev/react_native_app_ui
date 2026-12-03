import { Chip } from '@core/presentation/ui-kit';
import {
  PROPERTY_CATEGORIES,
  type PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';

interface CategoryPillsProps {
  selected: PropertyCategory | 'All';
  onSelect: (category: PropertyCategory | 'All') => void;
  layoutScope?: string;
}

export function CategoryPills({
  selected,
  onSelect,
  layoutScope = 'discover',
}: CategoryPillsProps) {
  return (
    <div className="flex items-center gap-2 px-5 overflow-x-auto no-scrollbar">
      {PROPERTY_CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <Chip
            key={category}
            active={isActive}
            layoutId={`category-pill-${layoutScope}`}
            onClick={() => onSelect(isActive ? 'All' : category)}
          >
            {category}
          </Chip>
        );
      })}
    </div>
  );
}
