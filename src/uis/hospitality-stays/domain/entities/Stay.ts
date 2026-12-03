export type StayVibe = 'All' | 'Waterfront' | 'Highlands' | 'City Suite';

export interface BoutiqueStay {
  readonly id: string;
  readonly name: string;
  readonly location: string;
  readonly vibe: Exclude<StayVibe, 'All'>;
  readonly nightlyRate: number;
  readonly rating: number;
  readonly maxGuests: number;
  readonly imageUrl: string;
  readonly summary: string;
  readonly perks: readonly string[];
  readonly isFavorite: boolean;
}

export interface StayBooking {
  readonly id: string;
  readonly stayId: string;
  readonly stayName: string;
  readonly location: string;
  readonly imageUrl: string;
  readonly nights: number;
  readonly guests: number;
  readonly addons: readonly string[];
  readonly totalAmount: number;
  readonly checkInLabel: string;
}

export const STAY_ADDONS = [
  { id: 'boat', label: 'Private Boat Transfer', price: 35000 },
  { id: 'chef', label: 'Private Breakfast Chef', price: 28000 },
  { id: 'airport', label: 'Chauffeur Pickup', price: 42000 },
] as const;

export function formatNairaNight(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
