export type PropertyCategory =
  | 'House'
  | 'Apartment'
  | 'Duplex'
  | 'Penthouse'
  | 'Shortlet'
  | 'Office'
  | 'Land';

export type ListingConcept = 'All' | 'Rent' | 'Shortlet' | 'Sale';

export type PricePeriod = 'Month' | 'Night' | 'Year' | 'Total';

export type NigerianCity = 'All' | 'Lagos' | 'Abuja' | 'Port Harcourt' | 'Aba';

export const PROPERTY_CATEGORIES: readonly PropertyCategory[] = [
  'House',
  'Apartment',
  'Duplex',
  'Penthouse',
  'Shortlet',
  'Office',
  'Land',
];

export const LISTING_CONCEPTS: readonly ListingConcept[] = [
  'All',
  'Rent',
  'Shortlet',
  'Sale',
];

export const NIGERIAN_CITIES: readonly NigerianCity[] = [
  'All',
  'Lagos',
  'Abuja',
  'Port Harcourt',
  'Aba',
];

export function formatNaira(amount: number, period: PricePeriod = 'Total'): string {
  const formatted = amount.toLocaleString('en-NG');
  if (period === 'Month') return `₦${formatted}/Mo`;
  if (period === 'Night') return `₦${formatted}/Nt`;
  if (period === 'Year') return `₦${formatted}/Yr`;
  return `₦${formatted}`;
}

export function formatNairaSpaced(amount: number, period: PricePeriod = 'Month'): string {
  const formatted = amount.toLocaleString('en-NG');
  if (period === 'Month') return `₦ ${formatted}/ Month`;
  if (period === 'Night') return `₦ ${formatted}/ Night`;
  if (period === 'Year') return `₦ ${formatted}/ Year`;
  return `₦ ${formatted}`;
}
