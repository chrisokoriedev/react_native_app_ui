import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class GetNeighborhoodGuidesUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(): Promise<NeighborhoodGuide[]> {
    return this.repository.getNeighborhoodGuides();
  }
}
