export interface UserProfile {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly avatarUrl: string;
  readonly authProvider: 'google' | 'email' | 'guest';
  readonly isGuest: boolean;
}

export interface EmailAuthInput {
  readonly email: string;
  readonly code: string;
  readonly fullName?: string;
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateOtpCode(code: string): { valid: boolean; error?: string } {
  if (code.trim().length < 4) {
    return { valid: false, error: 'Enter the 4-digit verification code.' };
  }
  return { valid: true };
}
