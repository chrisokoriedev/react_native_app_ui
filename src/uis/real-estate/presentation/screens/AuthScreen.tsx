import { useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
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
    <Svg viewBox="0 0 24 24" width={18} height={18}>
      <Path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <Path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <Path
        fill="#FBBC05"
        d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <Path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </Svg>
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

  const handleEmailContinue = () => {
    setError(null);
    const check = onRequestEmailCode(email);
    if (!check.valid) {
      setError(check.error ?? 'Enter a valid email address.');
      return;
    }
    setStep('otp');
  };

  const handleVerifyCode = async () => {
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
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable
          onPress={() => {
            if (step === 'otp') {
              setStep('options');
              setError(null);
            } else if (onReplayIntro) {
              onReplayIntro();
            }
          }}
          accessibilityLabel="Go back"
          style={styles.backBtn}
        >
          <ArrowLeft size={16} color="#111827" />
        </Pressable>

        <Pressable onPress={() => onContinueAsGuest()}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      {step === 'options' ? (
        <View style={styles.body}>
          <View style={styles.headingBox}>
            <Text style={styles.title}>Sign in or create an account</Text>
            <Text style={styles.subtitle}>
              Save your favorite homes, message agents directly, and book viewings.
            </Text>
          </View>

          <Button
            variant="outline"
            fullWidth
            disabled={loading}
            onPress={() => setGoogleSheetOpen(true)}
          >
            <GoogleLogo />
            <Text style={styles.googleText}>Continue with Google</Text>
          </Button>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerLabel}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.formGap}>
            <Input
              label="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Mail size={16} color="#9CA3AF" />}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (error) setError(null);
              }}
              placeholder="name@example.com"
              error={error}
            />

            <Button fullWidth onPress={handleEmailContinue}>
              Continue with Email
            </Button>
          </View>

          <View style={styles.termsWrap}>
            <Text style={styles.termsText}>
              By continuing, you agree to Haven&apos;s Terms of Service and Privacy Policy.
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.body}>
          <View style={styles.headingBox}>
            <Text style={styles.title}>Enter verification code</Text>
            <Text style={styles.subtitle}>
              We sent a 4-digit sign-in code to{' '}
              <Text style={styles.emailHighlight}>{email}</Text>
            </Text>
          </View>

          <View style={styles.formGap}>
            <TextInput
              keyboardType="number-pad"
              maxLength={6}
              value={code}
              onChangeText={(text) => {
                setCode(text.replace(/\D/g, ''));
                if (error) setError(null);
              }}
              placeholder="4820"
              placeholderTextColor="#D1D5DB"
              style={styles.otpInput}
            />

            <View style={styles.otpHintRow}>
              <Text style={styles.otpHint}>Demo mode: enter any 4 digits</Text>
              <Pressable onPress={() => setCode('4820')}>
                <Text style={styles.fillCode}>Fill 4820</Text>
              </Pressable>
            </View>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Button fullWidth disabled={loading} onPress={handleVerifyCode}>
              {loading ? 'Signing in...' : 'Verify & Continue'}
            </Button>
          </View>
        </View>
      )}

      <BottomSheet
        isOpen={googleSheetOpen}
        onClose={() => setGoogleSheetOpen(false)}
        title="Choose an account"
        subtitle="to continue to Haven"
        headerAction={<GoogleLogo />}
      >
        <View style={styles.accList}>
          {GOOGLE_ACCOUNTS.map((acc, index) => (
            <Pressable
              key={acc.email}
              onPress={() => handleGoogleAccountSelect(acc)}
              style={[styles.accRow, index > 0 && styles.accBorder]}
            >
              <Avatar src={acc.avatar} alt={acc.name} size="md" />
              <View style={styles.accText}>
                <Text style={styles.accName}>{acc.name}</Text>
                <Text style={styles.accEmail}>{acc.email}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F4F6F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skip: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#6B7280',
  },
  body: {
    flex: 1,
  },
  headingBox: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 30,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 8,
    lineHeight: 19,
  },
  emailHighlight: {
    fontWeight: '700',
    color: '#111827',
  },
  googleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAEEEC',
  },
  dividerLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#8C9692',
  },
  formGap: {
    gap: 14,
  },
  termsWrap: {
    marginTop: 'auto',
    paddingTop: 24,
    alignItems: 'center',
  },
  termsText: {
    fontSize: 11,
    color: '#8C9692',
    textAlign: 'center',
    lineHeight: 16,
  },
  otpInput: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D8E0DD',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 10,
    color: '#111827',
  },
  otpHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  otpHint: {
    fontSize: 11,
    color: '#6B7280',
  },
  fillCode: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#DC2626',
  },
  accList: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    overflow: 'hidden',
  },
  accRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  accBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  accText: {
    flex: 1,
    minWidth: 0,
  },
  accName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  accEmail: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 1,
  },
});
