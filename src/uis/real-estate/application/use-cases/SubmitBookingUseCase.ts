import {
  type BookingConfirmation,
  type BookingRequest,
  validateBookingRequest,
} from '../../domain/entities/BookingRequest';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class SubmitBookingUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async execute(request: BookingRequest): Promise<BookingConfirmation> {
    const validation = validateBookingRequest(request);
    if (!validation.valid) {
      throw new Error(validation.error ?? 'Invalid booking request');
    }
    return this.repository.submitBooking(request);
  }
}
