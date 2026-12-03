import { useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, MapPin, Sparkles, User } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { springSnappy } from '@core/presentation/animations/motionPresets';
import type { LoginInput, SignUpInput } from '../../domain/entities/UserSession';

interface AuthScreenProps {
  onLogin: (input: LoginInput) => Promise<unknown>;
  onRegister: (input: SignUpInput) => Promise<unknown>;
  onContinueAsGuest: () => Promise<unknown>;
  onReplayIntro?: () => void;
}

export function AuthScreen({
  onLogin,
  onRegister,
  onContinueAsGuest,
  onReplayIntro,
}: AuthScreenProps) {
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('chidi@havenng.com');
  const [password, setPassword] = useState('demo1234');
  const [preferredCity, setPreferredCity] = useState('Lagos');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (authTab === 'login') {
        await onLogin({ emailOrPhone, password });
      } else {
        await onRegister({ fullName, emailOrPhone, password, preferredCity });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white px-5 pt-4 pb-4 overflow-y-auto no-scrollbar">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        {onReplayIntro ? (
          <button
            type="button"
            onClick={onReplayIntro}
            aria-label="Back to intro"
            className="w-9 h-9 rounded-full bg-[#F3F6F5] text-[#0F1F1C] flex items-center justify-center hover:bg-[#E7EEEC]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => onContinueAsGuest()}
          className="text-[12px] font-semibold text-[#0D4A3E] hover:underline"
        >
          Browse as Guest
        </button>
      </div>

      {/* Brand Header */}
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#E8F3F0] text-[#0D4A3E] text-[10.5px] font-bold mb-2.5">
          <Sparkles className="w-3 h-3" />
          Verified Nigerian Real Estate
        </div>
        <h1 className="text-[23px] font-extrabold text-[#0F1F1C] tracking-tight">
          {authTab === 'login' ? 'Welcome back!' : 'Create your account'}
        </h1>
        <p className="text-[12px] text-[#5E6D68] mt-1">
          {authTab === 'login'
            ? 'Sign in to track inspections, favorites & agent chats.'
            : 'Unlock verified listings with transparent Naira rent plans.'}
        </p>
      </div>

      {/* Auth Mode Toggle */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#F3F6F5] mb-5">
        {(['login', 'signup'] as const).map((tab) => {
          const active = authTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setAuthTab(tab);
                setError(null);
              }}
              className={`relative h-9 rounded-xl text-[12.5px] font-bold transition-colors ${
                active ? 'text-white' : 'text-[#5E6D68]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={springSnappy}
                  className="absolute inset-0 rounded-xl bg-[#0D4A3E] shadow-sm"
                />
              )}
              <span className="relative z-10">
                {tab === 'login' ? 'Sign In' : 'Sign Up'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5 flex-1">
        <AnimatePresence initial={false}>
          {authTab === 'signup' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3.5 overflow-hidden"
            >
              <div>
                <label className="block text-[11px] font-bold text-[#2F3E3A] mb-1">
                  Full Name
                </label>
                <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-[14px] bg-[#F8FAF9] border border-[#E2E9E6] focus-within:border-[#0D4A3E]">
                  <User className="w-4 h-4 text-[#7D8C87]" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Chidi Okonkwo"
                    className="w-full bg-transparent text-[12.5px] text-[#0F1F1C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#2F3E3A] mb-1">
                  Preferred City
                </label>
                <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-[14px] bg-[#F8FAF9] border border-[#E2E9E6] focus-within:border-[#0D4A3E]">
                  <MapPin className="w-4 h-4 text-[#7D8C87]" />
                  <select
                    value={preferredCity}
                    onChange={(e) => setPreferredCity(e.target.value)}
                    className="w-full bg-transparent text-[12.5px] text-[#0F1F1C] focus:outline-none"
                  >
                    <option value="Lagos">Lagos (Ikoyi, Lekki, VI)</option>
                    <option value="Abuja">Abuja (Maitama, Wuse II)</option>
                    <option value="Aba">Aba (GRA Phase 2)</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <label className="block text-[11px] font-bold text-[#2F3E3A] mb-1">
            Email or Phone
          </label>
          <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-[14px] bg-[#F8FAF9] border border-[#E2E9E6] focus-within:border-[#0D4A3E]">
            <Mail className="w-4 h-4 text-[#7D8C87]" />
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="name@email.com or +234..."
              className="w-full bg-transparent text-[12.5px] text-[#0F1F1C] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-[#2F3E3A] mb-1">
            Password
          </label>
          <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-[14px] bg-[#F8FAF9] border border-[#E2E9E6] focus-within:border-[#0D4A3E]">
            <Lock className="w-4 h-4 text-[#7D8C87]" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-transparent text-[12.5px] text-[#0F1F1C] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-[#7D8C87] hover:text-[#0F1F1C]"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11.5px] font-semibold text-[#DC2626]"
          >
            {error}
          </motion.p>
        )}

        <motion.button
          type="submit"
          disabled={loading}
          whileTap={{ scale: 0.97 }}
          className="w-full h-[50px] rounded-[16px] bg-[#0D4A3E] hover:bg-[#0A3B31] text-white text-[13.5px] font-semibold shadow-[0_12px_24px_rgba(13,74,62,0.26)] transition-colors disabled:opacity-60 mt-2"
        >
          {loading
            ? 'Please wait...'
            : authTab === 'login'
              ? 'Sign In'
              : 'Create Account'}
        </motion.button>
      </form>

      {/* Bottom Trust & Quick Demo */}
      <div className="pt-4 mt-2 border-t border-[#EFF3F1] text-center">
        <p className="text-[11px] text-[#5E6D68]">
          Demo credentials pre-filled — tap <span className="font-bold text-[#0D4A3E]">Sign In</span> or{' '}
          <button
            type="button"
            onClick={() => onContinueAsGuest()}
            className="font-bold text-[#0D4A3E] underline"
          >
            explore as guest
          </button>
          .
        </p>
      </div>
    </div>
  );
}
