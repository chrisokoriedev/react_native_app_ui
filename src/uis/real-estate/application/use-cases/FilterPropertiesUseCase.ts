import type { Property } from '../../domain/entities/Property';
import type { PropertyCategory } from '../../domain/value-objects/PropertyCategory';

export interface PropertyFilterCriteria {
  readonly category?: PropertyCategory | 'All';
  readonly query?: string;
  readonly maxMonthlyRent?: number | null;
  readonly minBedrooms?: number | null;
}

export class FilterPropertiesUseCase {
  execute(properties: readonly Property[], criteria: PropertyFilterCriteria): Property[] {
    const normalizedQuery = criteria.query?.trim().toLowerCase() ?? '';

    return properties.filter((property) => {
      if (criteria.category && criteria.category !== 'All' && property.category !== criteria.category) {
        return false;
      }

      if (normalizedQuery) {
        const haystack = `${property.title} ${property.neighborhood} ${property.cityState} ${property.category}`.toLowerCase();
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
