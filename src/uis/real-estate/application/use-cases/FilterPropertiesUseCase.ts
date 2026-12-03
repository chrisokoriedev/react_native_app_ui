import type { Property } from '../../domain/entities/Property';
import type {
  NigerianCity,
  PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';

export interface PropertyFilterCriteria {
  readonly category?: PropertyCategory | 'All';
  readonly city?: NigerianCity;
  readonly query?: string;
  readonly maxMonthlyRent?: number | null;
  readonly minBedrooms?: number | null;
  readonly verifiedOnly?: boolean;
}

export class FilterPropertiesUseCase {
  execute(properties: readonly Property[], criteria: PropertyFilterCriteria): Property[] {
    const normalizedQuery = criteria.query?.trim().toLowerCase() ?? '';

    return properties.filter((property) => {
      if (criteria.category && criteria.category !== 'All' && property.category !== criteria.category) {
        return false;
      }

      if (criteria.city && criteria.city !== 'All' && property.cityKey !== criteria.city) {
        return false;
      }

      if (criteria.verifiedOnly && !property.verified) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = `${property.title} ${property.neighborhood} ${property.cityState} ${property.category} ${property.amenityTags.join(' ')}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      if (
        criteria.maxMonthlyRent != null &&
        property.pricePeriod === 'Month' &&
        property.price > criteria.maxMonthlyRent
      ) {
        return false;
      }

      if (criteria.minBedrooms != null && property.specs.bedrooms < criteria.minBedrooms) {
        return false;
      }

      return true;
    });
  }
}
