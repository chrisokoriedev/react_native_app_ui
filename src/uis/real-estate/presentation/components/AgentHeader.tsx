import { useState } from 'react';
import { MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Agent } from '../../domain/entities/Property';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface AgentHeaderProps {
  agent: Agent;
  onMessageAgent?: () => void;
}

export function AgentHeader({ agent, onMessageAgent }: AgentHeaderProps) {
  const [toast, setToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  return (
    <div className="relative px-4 pt-4 pb-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#E8F3F0] shadow-sm shrink-0">
            <img
              src={agent.avatarUrl}
              alt={agent.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h3 className="text-[14px] font-bold text-[#0F1F1C] leading-tight">
                {agent.name}
              </h3>
              <ShieldCheck className="w-3.5 h-3.5 text-[#0D4A3E]" />
            </div>
            <p className="text-[11px] font-medium text-[#5E6D68] mt-0.5">
              {agent.role} · {agent.verifiedLicense}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => triggerToast(`Calling ${agent.name} (${agent.phone})...`)}
            aria-label={`Call ${agent.name}`}
            className="w-9 h-9 rounded-full text-[#0D4A3E] flex items-center justify-center hover:bg-[#E8F3F0] transition-colors"
          >
            <Phone className="w-[18px] h-[18px] stroke-[1.8]" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => {
              if (onMessageAgent) {
                onMessageAgent();
              } else {
                triggerToast(`Opening chat with ${agent.name}...`);
              }
            }}
            aria-label={`Message ${agent.name}`}
            className="w-9 h-9 rounded-full text-[#0D4A3E] flex items-center justify-center hover:bg-[#E8F3F0] transition-colors"
          >
            <MessageCircle className="w-[18px] h-[18px] stroke-[1.8]" />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={springSnappy}
            className="mt-2 px-3 py-1.5 rounded-xl bg-[#0D4A3E] text-white text-[11px] font-medium shadow-md"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
