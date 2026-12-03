import { useState, type FormEvent } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Avatar, BottomSheet, Button, Input } from '@core/presentation/ui-kit';
import type { EmailAuthInput } from '../../domain/entities/UserSession';

interface AuthScreenProps {
  onRequestEmailCode: (email: string) => { valid: boolean; error?: string };
  onSignInWithEmail: (input: EmailAuthInput) => Promise<unknown>;
  onSignInWithGoogle: (email: string, fullName: string) => Promise<unknown>;
  onContinueAsGuest: () => Promise<unknown>;
  onReplayIntro?: () => void;
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

const GOOGLE_ACCOUNTS = [
  {
    name: 'Chidi Okonkwo',
    email: 'chidi.okonkwo@gmail.com',
    avatar: '/images/avatar-user.jpg',
  },
  {
    name: 'Amara Eze',
    email: 'amara.eze@gmail.com',
    avatar: '/images/avatar-reviewer.jpg',
  },
];

export function AuthScreen({
  onRequestEmailCode,
  onSignInWithEmail,
  onSignInWithGoogle,
  onContinueAsGuest,
  onReplayIntro,
}: AuthScreenProps) {
  const [step, setStep] = useState<'options' | 'otp'>('options');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleSheetOpen, setGoogleSheetOpen] = useState(false);

  const handleEmailContinue = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const check = onRequestEmailCode(email);
    if (!check.valid) {
      setError(check.error ?? 'Enter a valid email address.');
      return;
    }
    setStep('otp');
  };

  const handleVerifyCode = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await onSignInWithEmail({ email, code });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to verify code.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAccountSelect = async (acc: (typeof GOOGLE_ACCOUNTS)[number]) => {
    setGoogleSheetOpen(false);
    setLoading(true);
    try {
      await onSignInWithGoogle(acc.email, acc.name);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col h-full bg-white px-5 pt-4 pb-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={() => {
            if (step === 'otp') {
              setStep('options');
              setError(null);
            } else if (onReplayIntro) {
              onReplayIntro();
            }
          }}
          aria-label="Go back"
          className="w-9 h-9 rounded-full bg-[#F4F6F5] text-[#111827] flex items-center justify-center hover:bg-[#E8ECEA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => onContinueAsGuest()}
          className="text-[12.5px] font-semibold text-[#6B7280] hover:text-[#111827] transition-colors"
        >
          Skip
        </button>
      </div>

      <AnimatePresence mode="wait">
        {step === 'options' ? (
          <motion.div
            key="auth-options"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            className="flex-1 flex flex-col"
          >
            <div className="mb-7">
              <h1 className="text-[24px] font-bold text-[#111827] tracking-[-0.02em] leading-tight">
                Sign in or create an account
              </h1>
              <p className="text-[13px] text-[#6B7280] mt-2 leading-relaxed">
                Save your favorite homes, message agents directly, and book viewings.
              </p>
            </div>

            <Button
              variant="outline"
              fullWidth
              disabled={loading}
              onClick={() => setGoogleSheetOpen(true)}
            >
              <GoogleLogo />
              <span>Continue with Google</span>
            </Button>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-[#EAEEEC]" />
              <span className="text-[11.5px] font-medium text-[#8C9692]">or</span>
              <div className="flex-1 h-px bg-[#EAEEEC]" />
            </div>

            <form onSubmit={handleEmailContinue} className="space-y-3.5">
              <Input
                label="Email address"
                type="email"
                leftIcon={<Mail className="w-4 h-4" />}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="name@example.com"
                error={error}
                className="h-[50px] rounded-[14px]"
              />

              <Button type="submit" fullWidth>
                Continue with Email
              </Button>
            </form>

            <div className="mt-auto pt-6 text-center">
              <p className="text-[11px] text-[#8C9692] leading-relaxed">
                By continuing, you agree to Haven&apos;s Terms of Service and Privacy Policy.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="auth-otp"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.22 }}
            className="flex-1 flex flex-col"
          >
            <div className="mb-6">
              <h1 className="text-[23px] font-bold text-[#111827] tracking-[-0.02em]">
                Enter verification code
              </h1>
              <p className="text-[13px] text-[#6B7280] mt-2 leading-relaxed">
                We sent a 4-digit sign-in code to{' '}
                <span className="font-semibold text-[#111827]">{email}</span>
              </p>
            </div>

            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, ''));
                    if (error) setError(null);
                  }}
                  placeholder="4820"
                  aria-label="Verification code"
                  className="w-full h-14 px-4 rounded-[14px] border border-[#D8E0DD] focus:border-[#0D4A3E] text-center text-[22px] font-bold tracking-[0.4em] text-[#111827] placeholder:text-[#D1D5DB] focus:outline-none"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[11px] text-[#6B7280]">
                    Demo mode: enter any 4 digits
                  </span>
                  <button
                    type="button"
                    onClick={() => setCode('4820')}
                    className="text-[11.5px] font-semibold text-[#0D4A3E] hover:underline"
                  >
                    Fill 4820
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-[11.5px] font-medium text-[#DC2626]">{error}</p>
              )}

              <Button type="submit" fullWidth disabled={loading}>
                {loading ? 'Signing in...' : 'Verify & Continue'}
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Google Account Chooser using UI Kit BottomSheet */}
      <BottomSheet
        isOpen={googleSheetOpen}
        onClose={() => setGoogleSheetOpen(false)}
        title="Choose an account"
        subtitle="to continue to Haven"
        headerAction={<GoogleLogo />}
      >
        <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
          {GOOGLE_ACCOUNTS.map((acc) => (
            <button
              key={acc.email}
              type="button"
              onClick={() => handleGoogleAccountSelect(acc)}
              className="w-full flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#F7FAF9] transition-colors"
            >
              <Avatar src={acc.avatar} alt={acc.name} size="md" />
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[#111827] truncate">
                  {acc.name}
                </div>
                <div className="text-[11px] text-[#6B7280] truncate">
                  {acc.email}
                </div>
              </div>
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}
