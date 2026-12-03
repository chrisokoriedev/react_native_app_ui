export interface UserProfile {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly avatarUrl: string;
  readonly preferredCity: string;
  readonly isGuest: boolean;
}

export interface LoginInput {
  readonly emailOrPhone: string;
  readonly password: string;
}

export interface SignUpInput {
  readonly fullName: string;
  readonly emailOrPhone: string;
  readonly password: string;
  readonly preferredCity: string;
}

export function validateLoginInput(input: LoginInput): { valid: boolean; error?: string } {
  if (!input.emailOrPhone.trim()) {
    return { valid: false, error: 'Enter your email address or phone number.' };
  }
  if (input.password.trim().length < 4) {
    return { valid: false, error: 'Password must be at least 4 characters.' };
  }
  return { valid: true };
}

export function validateSignUpInput(input: SignUpInput): { valid: boolean; error?: string } {
  if (!input.fullName.trim()) {
    return { valid: false, error: 'Enter your full name.' };
  }
  if (!input.emailOrPhone.trim()) {
    return { valid: false, error: 'Enter a valid email or Nigerian phone number.' };
  }
  if (input.password.trim().length < 4) {
    return { valid: false, error: 'Create a password with at least 4 characters.' };
  }
  return { valid: true };
}
