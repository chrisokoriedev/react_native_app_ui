import type { NigerianCity } from '../value-objects/PropertyCategory';

export interface NeighborhoodGuide {
  readonly id: string;
  readonly name: string;
  readonly city: Exclude<NigerianCity, 'All'>;
  readonly avgMonthlyRent: number;
  readonly powerHoursLabel: string;
  readonly securityScore: string;
  readonly floodFree: boolean;
  readonly highlight: string;
  readonly imageUrl: string;
}
