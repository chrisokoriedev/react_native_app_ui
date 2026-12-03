export type PropertyCategory = 'House' | 'Office' | 'Apartment';

export type PricePeriod = 'Month' | 'Total';

export const PROPERTY_CATEGORIES: readonly PropertyCategory[] = [
  'House',
  'Office',
  'Apartment',
];

export function formatINR(amount: number, period: PricePeriod = 'Total'): string {
  const formatted = amount.toLocaleString('en-IN');
  if (period === 'Month') {
    return `₹${formatted}/Month`;
  }
  return `₹${formatted}`;
}

export function formatINRSpaced(amount: number, period: PricePeriod = 'Month'): string {
  const formatted = amount.toLocaleString('en-IN');
  if (period === 'Month') {
    return `₹ ${formatted}/ Month`;
  }
  return `₹ ${formatted}`;
}
