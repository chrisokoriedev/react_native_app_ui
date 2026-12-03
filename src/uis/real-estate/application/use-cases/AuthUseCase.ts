import {
  type LoginInput,
  type SignUpInput,
  type UserProfile,
  validateLoginInput,
  validateSignUpInput,
} from '../../domain/entities/UserSession';
import type { PropertyRepository } from '../../domain/repositories/PropertyRepository';

export class AuthUseCase {
  constructor(private readonly repository: PropertyRepository) {}

  async getSession(): Promise<UserProfile | null> {
    return this.repository.getUserSession();
  }

  async login(input: LoginInput): Promise<UserProfile> {
    const validation = validateLoginInput(input);
    if (!validation.valid) {
      throw new Error(validation.error ?? 'Invalid login credentials.');
    }
    return this.repository.login(input);
  }

  async register(input: SignUpInput): Promise<UserProfile> {
    const validation = validateSignUpInput(input);
    if (!validation.valid) {
      throw new Error(validation.error ?? 'Invalid registration details.');
    }
    return this.repository.register(input);
  }

  async continueAsGuest(): Promise<UserProfile> {
    return this.repository.continueAsGuest();
  }

  async logout(): Promise<void> {
    return this.repository.logout();
  }
}
