import type { Property } from '../../domain/entities/Property';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class GetPropertiesUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(): Promise<Property[]> {
    return this.repository.getAll();
  }
}
