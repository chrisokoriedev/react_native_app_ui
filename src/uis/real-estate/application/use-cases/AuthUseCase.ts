import {
  type EmailAuthInput,
  type UserProfile,
  validateEmail,
  validateOtpCode,
} from '../../domain/entities/UserSession';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class AuthUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async getSession(): Promise<UserProfile | null> {
    return this.repository.getUserSession();
  }

  requestEmailCode(email: string): { valid: boolean; error?: string } {
    return validateEmail(email);
  }

  async signInWithEmail(input: EmailAuthInput): Promise<UserProfile> {
    const emailCheck = validateEmail(input.email);
    if (!emailCheck.valid) {
      throw new Error(emailCheck.error ?? 'Invalid email address.');
    }
    const codeCheck = validateOtpCode(input.code);
    if (!codeCheck.valid) {
      throw new Error(codeCheck.error ?? 'Invalid verification code.');
    }
    return this.repository.signInWithEmail(input);
  }

  async signInWithGoogle(email: string, fullName: string): Promise<UserProfile> {
    return this.repository.signInWithGoogle(email, fullName);
  }

  async continueAsGuest(): Promise<UserProfile> {
    return this.repository.continueAsGuest();
  }

  async logout(): Promise<void> {
    return this.repository.logout();
  }
}
