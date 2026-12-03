import { RotateCcw } from 'lucide-react';
import { BottomSheet, Button } from '@core/presentation/ui-kit';
import {
  LISTING_CONCEPTS,
  type ListingConcept,
} from '../../domain/value-objects/PropertyCategory';

interface FilterModalProps {
  isOpen: boolean;
  listingType: ListingConcept;
  maxMonthlyRent: number | null;
  minBedrooms: number | null;
  verifiedOnly: boolean;
  onChangeListingType: (value: ListingConcept) => void;
  onChangeMaxRent: (value: number | null) => void;
  onChangeMinBedrooms: (value: number | null) => void;
  onChangeVerifiedOnly: (value: boolean) => void;
  onReset: () => void;
  onClose: () => void;
}

const RENT_LIMITS = [
  { label: 'Any', value: null },
  { label: '≤ ₦350k', value: 350000 },
  { label: '≤ ₦500k', value: 500000 },
  { label: '≤ ₦650k', value: 650000 },
];

const BEDROOM_OPTIONS = [
  { label: 'Any', value: null },
  { label: '2+', value: 2 },
  { label: '3+', value: 3 },
  { label: '4+', value: 4 },
];

export function FilterModal({
  isOpen,
  listingType,
  maxMonthlyRent,
  minBedrooms,
  verifiedOnly,
  onChangeListingType,
  onChangeMaxRent,
  onChangeMinBedrooms,
  onChangeVerifiedOnly,
  onReset,
  onClose,
}: FilterModalProps) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Properties"
      headerAction={
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 text-[11.5px] font-semibold text-[#0D4A3E]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      }
    >
      <div className="space-y-4">
        <div>
          <p className="text-[12px] font-bold text-[#111827] mb-2">Listing Type</p>
          <div className="grid grid-cols-4 gap-2">
            {LISTING_CONCEPTS.map((mode) => {
              const active = listingType === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onChangeListingType(mode)}
                  className={`h-9 rounded-xl text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0D4A3E] text-white'
                      : 'bg-[#F4F6F5] text-[#374151] hover:bg-[#EAEFED]'
                  }`}
                >
                  {mode === 'Sale' ? 'Buy' : mode}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[12px] font-bold text-[#111827] mb-2">
            Monthly Rent Budget (₦)
          </p>
          <div className="grid grid-cols-4 gap-2">
            {RENT_LIMITS.map((option) => {
              const active = maxMonthlyRent === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => onChangeMaxRent(option.value)}
                  className={`h-9 rounded-xl text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0D4A3E] text-white'
                      : 'bg-[#F4F6F5] text-[#374151] hover:bg-[#EAEFED]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[12px] font-bold text-[#111827] mb-2">Bedrooms</p>
          <div className="grid grid-cols-4 gap-2">
            {BEDROOM_OPTIONS.map((option) => {
              const active = minBedrooms === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => onChangeMinBedrooms(option.value)}
                  className={`h-9 rounded-xl text-[11px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0D4A3E] text-white'
                      : 'bg-[#F4F6F5] text-[#374151] hover:bg-[#EAEFED]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onChangeVerifiedOnly(!verifiedOnly)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#E2E8E5] bg-[#F9FAFB]"
        >
          <span className="text-[12px] font-semibold text-[#111827]">
            Verified listings only
          </span>
          <span
            className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
              verifiedOnly ? 'bg-[#0D4A3E] justify-end' : 'bg-[#CBD5E1] justify-start'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white shadow" />
          </span>
        </button>

        <Button fullWidth size="md" onClick={onClose}>
          Apply Filters
        </Button>
      </div>
    </BottomSheet>
  );
}
