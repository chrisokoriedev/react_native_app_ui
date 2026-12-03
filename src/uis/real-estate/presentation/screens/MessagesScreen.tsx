import { useState, type FormEvent } from 'react';
import { ChevronLeft, Send, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import type { AgentConversation } from '../../domain/entities/Message';

interface MessagesScreenProps {
  conversations: readonly AgentConversation[];
  activeConversation: AgentConversation | null;
  onOpenConversation: (conversationId: string) => void;
  onBackToInbox: () => void;
  onSendMessage: (conversationId: string, text: string) => Promise<void>;
  onSelectProperty: (propertyId: string) => void;
}

const QUICK_PROMPTS = [
  'Is 24/7 solar power included?',
  'Can I book a live video tour?',
  'Share total move-in cost in ₦',
];

export function MessagesScreen({
  conversations,
  activeConversation,
  onOpenConversation,
  onBackToInbox,
  onSendMessage,
  onSelectProperty,
}: MessagesScreenProps) {
  const [draft, setDraft] = useState('');

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !draft.trim()) return;
    const text = draft;
    setDraft('');
    await onSendMessage(activeConversation.id, text);
  };

  if (activeConversation) {
    return (
      <div className="flex flex-col h-full bg-white">
        {/* Chat Thread Header */}
        <div className="flex items-center gap-2.5 px-4 pt-4 pb-3 border-b border-[#EDF2F0]">
          <button
            type="button"
            onClick={onBackToInbox}
            aria-label="Back to messages inbox"
            className="w-8 h-8 rounded-full bg-[#F3F6F5] flex items-center justify-center text-[#0F1F1C]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <img
            src={activeConversation.agentAvatar}
            alt={activeConversation.agentName}
            className="w-9 h-9 rounded-full object-cover shrink-0"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="text-[13.5px] font-bold text-[#0F1F1C] truncate">
                {activeConversation.agentName}
              </h3>
              <ShieldCheck className="w-3.5 h-3.5 text-[#0D4A3E] shrink-0" />
            </div>
            <button
              type="button"
              onClick={() => onSelectProperty(activeConversation.propertyId)}
              className="text-[10.5px] font-semibold text-[#0D4A3E] truncate hover:underline block text-left"
            >
              {activeConversation.propertyTitle}
            </button>
          </div>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-2.5 bg-[#F8FAF9]">
          {activeConversation.messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#0D4A3E] text-white rounded-br-sm'
                    : 'bg-white text-[#0F1F1C] border border-[#E6ECEA] shadow-xs rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9.5px] text-[#7D8C87] mt-1 px-1">
                {msg.timestamp}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Quick Reply Chips */}
        <div className="px-4 py-2 bg-white border-t border-[#EDF2F0] flex gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onSendMessage(activeConversation.id, prompt)}
              className="px-2.5 py-1 rounded-full bg-[#E8F3F0] text-[#0D4A3E] text-[10.5px] font-semibold shrink-0 hover:bg-[#D6EAE4] transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border-t border-[#EDF2F0]"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message ${activeConversation.agentName}...`}
            className="flex-1 h-10 px-3.5 rounded-xl bg-[#F3F6F5] text-[12px] text-[#0F1F1C] placeholder:text-[#7D8C87] focus:outline-none"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.9 }}
            aria-label="Send message"
            className="w-10 h-10 rounded-xl bg-[#0D4A3E] text-white flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </form>
      </div>
    );
  }

  return (
    <div className="px-5 pt-4 pb-4 space-y-3">
      <div>
        <h2 className="text-[20px] font-extrabold text-[#0F1F1C]">
          Agent Messages
        </h2>
        <p className="text-[11px] text-[#5E6D68]">
          Direct line to verified LASRERA &amp; REDAN advisors
        </p>
      </div>

      <div className="space-y-2.5">
        {conversations.map((conv) => {
          const lastMsg = conv.messages[conv.messages.length - 1];
          return (
            <motion.button
              key={conv.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenConversation(conv.id)}
              className="w-full text-left flex items-center gap-3 p-3 rounded-2xl bg-white shadow-[0_6px_20px_rgba(13,74,62,0.05)] border border-[#E6ECEA] hover:border-[#0D4A3E]/30 transition-colors"
            >
              <div className="relative shrink-0">
                <img
                  src={conv.agentAvatar}
                  alt={conv.agentName}
                  className="w-11 h-11 rounded-full object-cover"
                />
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[13px] font-bold text-[#0F1F1C] truncate">
                    {conv.agentName}
                  </h4>
                  <span className="text-[10px] font-medium text-[#7D8C87] shrink-0">
                    {lastMsg?.timestamp}
                  </span>
                </div>
                <p className="text-[10.5px] font-semibold text-[#0D4A3E] truncate">
                  {conv.propertyTitle}
                </p>
                <p className="text-[11px] text-[#5E6D68] truncate mt-0.5">
                  {lastMsg?.text}
                </p>
              </div>

              {conv.unreadCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#0D4A3E] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {conv.unreadCount}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
