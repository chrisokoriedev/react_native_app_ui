import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Video } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface IntroScreenProps {
  onFinish: () => void;
  onSkipToApp: () => void;
}

const SLIDES = [
  {
    id: 'verified',
    badge: '100% Physically Vetted',
    icon: ShieldCheck,
    title: 'Find verified homes across Nigeria',
    description:
      'Every terrace, duplex, and apartment in Lagos, Abuja & Aba is inspected before listing—no fake agents or bait photos.',
    image: '/images/classical-house.jpg',
    stat: '1,400+ Verified Homes',
  },
  {
    id: 'transparent',
    badge: 'Clear Naira Breakdown',
    icon: Sparkles,
    title: 'Zero hidden fees, flexible payment plans',
    description:
      'See base rent, service charge, and caution deposit upfront—with monthly and quarterly split options in Naira (₦).',
    image: '/images/lekki-duplex.jpg',
    stat: 'Monthly & Quarterly Pay',
  },
  {
    id: 'tours',
    badge: 'In-Person or Live Video',
    icon: Video,
    title: 'Chat with advisors & book instant tours',
    description:
      'Message licensed LASRERA & REDAN advisors directly and schedule physical or live video walkthroughs in seconds.',
    image: '/images/abuja-villa.jpg',
    stat: 'Same-Week Inspections',
  },
];

export function IntroScreen({ onFinish, onSkipToApp }: IntroScreenProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="flex flex-col h-full bg-white px-5 pt-4 pb-4">
      {/* Top Row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0D4A3E] text-white flex items-center justify-center text-xs font-extrabold">
            H
          </span>
          <span className="text-[13.5px] font-bold text-[#0F1F1C]">HavenNG</span>
        </div>
        <button
          type="button"
          onClick={onSkipToApp}
          className="text-[12px] font-semibold text-[#5E6D68] hover:text-[#0D4A3E] transition-colors px-2 py-1"
        >
          Skip
        </button>
      </div>

      {/* Animated Slide Media */}
      <div className="relative flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 26 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -26 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 min-h-0 flex flex-col"
          >
            <div className="relative flex-1 min-h-[240px] max-h-[340px] rounded-[28px] overflow-hidden shadow-[0_18px_40px_rgba(13,74,62,0.16)]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#082A23]/85 via-[#082A23]/15 to-transparent" />

              <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[#0D4A3E] shadow-sm">
                <Icon className="w-3.5 h-3.5" />
                {current.badge}
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D4A3E]/85 backdrop-blur-md text-[11px] font-semibold border border-white/20">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F6C86E]" />
                  {current.stat}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h1 className="text-[22px] font-extrabold text-[#0F1F1C] leading-[1.2] tracking-tight">
                {current.title}
              </h1>
              <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#5E6D68]">
                {current.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots + CTA */}
      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((slide, idx) => {
            const active = idx === step;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setStep(idx)}
                className="py-1"
              >
                <motion.span
                  layout
                  transition={springSnappy}
                  className={`block h-1.5 rounded-full transition-colors ${
                    active ? 'w-7 bg-[#0D4A3E]' : 'w-2 bg-[#D3DDD9]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => (isLast ? onFinish() : setStep((s) => s + 1))}
          className="w-full h-[52px] rounded-[16px] bg-[#0D4A3E] hover:bg-[#0A3B31] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-[0_12px_26px_rgba(13,74,62,0.28)] transition-colors"
        >
          <span>{isLast ? 'Get Started' : 'Continue'}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
