export type PropertyCategory = 'House' | 'Office' | 'Apartment' | 'Duplex';

export type PricePeriod = 'Month' | 'Year' | 'Total';

export type NigerianCity = 'All' | 'Lagos' | 'Abuja' | 'Aba';

export const PROPERTY_CATEGORIES: readonly PropertyCategory[] = [
  'House',
  'Apartment',
  'Duplex',
  'Office',
];

export const NIGERIAN_CITIES: readonly NigerianCity[] = [
  'All',
  'Lagos',
  'Abuja',
  'Aba',
];

export function formatNaira(amount: number, period: PricePeriod = 'Total'): string {
  const formatted = amount.toLocaleString('en-NG');
  if (period === 'Month') return `₦${formatted}/Mo`;
  if (period === 'Year') return `₦${formatted}/Yr`;
  return `₦${formatted}`;
}

export function formatNairaSpaced(amount: number, period: PricePeriod = 'Month'): string {
  const formatted = amount.toLocaleString('en-NG');
  if (period === 'Month') return `₦ ${formatted}/ Month`;
  if (period === 'Year') return `₦ ${formatted}/ Year`;
  return `₦ ${formatted}`;
}
