export interface BookingRequest {
  readonly propertyId: string;
  readonly fullName: string;
  readonly phoneOrEmail: string;
  readonly moveInDate: string;
  readonly tourType: 'In-Person Inspection' | 'Live Video Tour';
  readonly timeSlot: string;
  readonly message?: string;
}

export interface BookingConfirmation {
  readonly confirmationId: string;
  readonly propertyId: string;
  readonly propertyTitle: string;
  readonly moveInDate: string;
  readonly tourType: 'In-Person Inspection' | 'Live Video Tour';
  readonly timeSlot: string;
  readonly createdAt: string;
}

export interface BookingValidationResult {
  readonly valid: boolean;
  readonly error?: string;
}

export function validateBookingRequest(request: BookingRequest): BookingValidationResult {
  if (!request.fullName.trim()) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!request.phoneOrEmail.trim()) {
    return { valid: false, error: 'Please provide a phone number or email.' };
  }
  if (!request.moveInDate.trim()) {
    return { valid: false, error: 'Please select a preferred inspection date.' };
  }
  return { valid: true };
}
