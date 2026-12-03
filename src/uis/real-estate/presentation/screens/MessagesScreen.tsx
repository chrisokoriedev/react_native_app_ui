import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { Avatar } from '@core/presentation/ui-kit';
import type { AgentConversation } from '../../domain/entities/Message';

interface MessagesScreenProps {
  conversations: readonly AgentConversation[];
  activeConversation: AgentConversation | null;
  onOpenConversation: (conversationId: string) => void;
  onBackToInbox: () => void;
  onSendMessage: (conversationId: string, text: string) => Promise<void>;
  onSelectProperty: (propertyId: string) => void;
}

export function MessagesScreen({
  conversations,
  activeConversation,
  onOpenConversation,
  onBackToInbox,
  onSendMessage,
  onSelectProperty,
}: MessagesScreenProps) {
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.id, activeConversation?.messages.length]);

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
        <div className="flex items-center gap-2.5 px-4 pt-4 pb-3 border-b border-gray-100 shrink-0">
          <button
            type="button"
            onClick={onBackToInbox}
            aria-label="Back to messages inbox"
            className="w-8 h-8 rounded-full bg-[#F4F6F5] flex items-center justify-center text-[#111827] hover:bg-[#EAEFED] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <Avatar
            src={activeConversation.agentAvatar}
            alt={activeConversation.agentName}
            size="sm"
            online={activeConversation.online}
          />

          <div className="flex-1 min-w-0">
            <h3 className="text-[13.5px] font-bold text-[#111827] truncate">
              {activeConversation.agentName}
            </h3>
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
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-4 space-y-2.5 bg-[#FAFAFB]">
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
                className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[12.5px] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#0D4A3E] text-white rounded-br-sm'
                    : 'bg-white text-[#111827] border border-gray-100 shadow-xs rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9.5px] text-[#9CA3AF] mt-1 px-1">
                {msg.timestamp}
              </span>
            </motion.div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Clean Pinned Chat Composer (no bottom tab dock underneath) */}
        <form
          onSubmit={handleSend}
          className="shrink-0 flex items-center gap-2 px-4 py-3 bg-white border-t border-gray-100"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Message ${activeConversation.agentName}...`}
            className="flex-1 h-11 px-4 rounded-2xl bg-[#F3F5F4] text-[12.5px] text-[#111827] placeholder:text-[#8E9692] focus:outline-none"
          />
          <motion.button
            type="submit"
            whileTap={{ scale: 0.9 }}
            aria-label="Send message"
            className="w-11 h-11 rounded-2xl bg-[#0D4A3E] text-white flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </form>
      </div>
    );
  }

  return (
    <div className="px-5 pt-2 pb-4 space-y-3">
      <h2 className="text-[20px] font-bold text-[#111827]">Messages</h2>

      <div className="divide-y divide-gray-100">
        {conversations.map((conv) => {
          const lastMsg = conv.messages[conv.messages.length - 1];
          return (
            <motion.button
              key={conv.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenConversation(conv.id)}
              className="w-full text-left flex items-center gap-3 py-3 hover:bg-gray-50/70 transition-colors rounded-xl px-1"
            >
              <Avatar
                src={conv.agentAvatar}
                alt={conv.agentName}
                size="lg"
                online={conv.online}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[13.5px] font-bold text-[#111827] truncate">
                    {conv.agentName}
                  </h4>
                  <span className="text-[10.5px] text-[#9CA3AF] shrink-0">
                    {lastMsg?.timestamp}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#0D4A3E] truncate">
                  {conv.propertyTitle}
                </p>
                <p className="text-[11.5px] text-[#6B7280] truncate mt-0.5">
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
