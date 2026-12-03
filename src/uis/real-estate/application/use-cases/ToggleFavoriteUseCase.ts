import type { Property } from '../../domain/entities/Property';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class ToggleFavoriteUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(propertyId: string): Promise<Property[]> {
    return this.repository.toggleFavorite(propertyId);
  }
}
