import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface IntroScreenProps {
  onFinish: () => void;
  onSkipToApp: () => void;
}

const SLIDES = [
  {
    id: 'discover',
    title: 'Find homes you can actually trust',
    description:
      'Browse physically inspected houses, duplexes, and apartments across Lagos, Abuja, and Aba.',
    image: '/images/classical-house.jpg',
  },
  {
    id: 'pricing',
    title: 'Clear Naira pricing from day one',
    description:
      'Know the rent, service charge, and payment schedule upfront with zero surprise fees.',
    image: '/images/lekki-duplex.jpg',
  },
  {
    id: 'tours',
    title: 'Message advisors & book visits',
    description:
      'Schedule an in-person inspection or live video walkthrough directly with verified estate agents.',
    image: '/images/abuja-villa.jpg',
  },
];

export function IntroScreen({ onFinish, onSkipToApp }: IntroScreenProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="flex flex-col h-full bg-white px-5 pt-4 pb-4">
      {/* Minimal Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[15px] font-extrabold tracking-tight text-[#0D4A3E]">
          haven
        </span>
        <button
          type="button"
          onClick={onSkipToApp}
          className="text-[12.5px] font-semibold text-[#6B7773] hover:text-[#0F1F1C] transition-colors px-1 py-1"
        >
          Skip
        </button>
      </div>

      {/* Editorial Photo & Copy */}
      <div className="flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 min-h-0 flex flex-col"
          >
            <div className="flex-1 min-h-[250px] max-h-[360px] rounded-[26px] overflow-hidden shadow-[0_14px_32px_rgba(15,31,28,0.08)]">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6">
              <h1 className="text-[23px] font-bold text-[#111827] leading-[1.22] tracking-[-0.02em]">
                {current.title}
              </h1>
              <p className="mt-2.5 text-[13px] leading-[1.6] text-[#6B7280]">
                {current.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots + Action */}
      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((slide, idx) => {
            const active = idx === step;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setStep(idx)}
                className="py-1"
              >
                <motion.span
                  layout
                  transition={springSnappy}
                  className={`block h-1.5 rounded-full transition-colors ${
                    active ? 'w-6 bg-[#0D4A3E]' : 'w-1.5 bg-[#D1D8D5]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => (isLast ? onFinish() : setStep((s) => s + 1))}
          className="w-full h-[50px] rounded-[14px] bg-[#0D4A3E] hover:bg-[#0A3B31] text-white text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <span>{isLast ? 'Get Started' : 'Next'}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
