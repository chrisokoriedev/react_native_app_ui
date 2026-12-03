import { useState, type FormEvent } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Home,
  Lock,
  PiggyBank,
  Plus,
  ReceiptText,
  Send,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { Avatar, BottomSheet, Button, Chip, Input } from '@core/presentation/ui-kit';
import { formatNairaWallet } from '../domain/entities/Wallet';
import { NIGERIAN_BANKS } from '../infrastructure/walletService';
import { useWalletApp, type WalletTab } from '../application/useWalletApp';

export function WalletAppShell() {
  const {
    state,
    activeTab,
    setActiveTab,
    hideBalance,
    setHideBalance,
    selectedTx,
    setSelectedTx,
    sendTransfer,
    fundPot,
    quickTopUp,
    toggleFreezeCard,
  } = useWalletApp();

  const [sendOpen, setSendOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [txFilter, setTxFilter] = useState<'all' | 'credit' | 'debit'>('all');
  const [recipientName, setRecipientName] = useState('Amina Bello');
  const [bankName, setBankName] = useState<string>(NIGERIAN_BANKS[0]);
  const [accountNumber, setAccountNumber] = useState('0149283710');
  const [amountText, setAmountText] = useState('50000');
  const [note, setNote] = useState('Inspection deposit');
  const [transferError, setTransferError] = useState<string | null>(null);
  const [potNotice, setPotNotice] = useState<string | null>(null);

  const handleCopyAccount = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleTransferSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTransferError(null);
    try {
      sendTransfer({
        recipientName,
        bankName,
        accountNumber,
        amount: Number(amountText),
        note,
      });
      setSendOpen(false);
    } catch (err) {
      setTransferError(err instanceof Error ? err.message : 'Transfer failed.');
    }
  };

  const handlePotTopUp = (potId: string, name: string) => {
    try {
      fundPot(potId, 50000);
      setPotNotice(`Added ₦50,000 to ${name}`);
      window.setTimeout(() => setPotNotice(null), 2200);
    } catch (err) {
      setPotNotice(err instanceof Error ? err.message : 'Unable to fund pot');
      window.setTimeout(() => setPotNotice(null), 2200);
    }
  };

  const visibleTx = state.transactions.filter((tx) =>
    txFilter === 'all' ? true : tx.type === txFilter,
  );

  return (
    <div className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center sm:py-5">
      <PhoneFrame elevated size="app">
        <div className="relative flex flex-col h-full bg-[#F8FAF9]">
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3 bg-white">
            <div className="flex items-center gap-2.5">
              <Avatar src="/images/avatar-user.jpg" alt={state.accountName} size="sm" />
              <div>
                <p className="text-[11px] text-[#6B7280] font-medium">Good afternoon</p>
                <h1 className="text-[14.5px] font-bold text-[#111827] leading-tight">
                  {state.accountName}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyAccount}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#EFF5F3] text-[11px] font-semibold text-[#0D4A3E]"
            >
              <span>{copied ? 'Copied!' : state.accountNumber}</span>
              <Copy className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 pt-3 pb-4 space-y-4">
            {activeTab === 'wallet' && (
              <>
                {/* Balance Card */}
                <div className="p-5 rounded-[24px] bg-[#0D4A3E] text-white shadow-[0_14px_30px_rgba(13,74,62,0.22)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] text-white/75 font-medium">
                      Available Balance · {state.bankName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setHideBalance((prev) => !prev)}
                      aria-label="Toggle balance visibility"
                      className="p-1 rounded-full hover:bg-white/10"
                    >
                      {hideBalance ? (
                        <Eye className="w-4 h-4 text-white/80" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-white/80" />
                      )}
                    </button>
                  </div>

                  <div className="text-[28px] font-bold tracking-tight mt-1.5">
                    {hideBalance ? '₦ •••••••' : formatNairaWallet(state.balance)}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-5">
                    <button
                      type="button"
                      onClick={() => setSendOpen(true)}
                      className="h-10 rounded-xl bg-white text-[#0D4A3E] text-[12.5px] font-bold flex items-center justify-center gap-1.5 hover:bg-white/95 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send Money
                    </button>
                    <button
                      type="button"
                      onClick={() => quickTopUp(100000)}
                      className="h-10 rounded-xl bg-white/15 text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 hover:bg-white/20 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add ₦100k
                    </button>
                  </div>
                </div>

                {/* Virtual Card Quick Strip */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#EAEFED]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F6F5] text-[#0D4A3E] flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-bold text-[#111827]">
                        Kolo Virtual Card · •• 4829
                      </h3>
                      <p className="text-[11px] text-[#6B7280]">
                        {state.cardFrozen ? 'Card temporarily frozen' : 'Active for online & rent pay'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={toggleFreezeCard}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold ${
                      state.cardFrozen
                        ? 'bg-red-50 text-[#DC2626]'
                        : 'bg-[#F4F6F5] text-[#111827]'
                    }`}
                  >
                    {state.cardFrozen ? (
                      <>
                        <Unlock className="w-3 h-3" />
                        Unfreeze
                      </>
                    ) : (
                      <>
                        <Lock className="w-3 h-3" />
                        Freeze
                      </>
                    )}
                  </button>
                </div>

                {/* Rent & Goal Pots Preview */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h2 className="text-[14.5px] font-bold text-[#111827]">Kolo Pots</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('pots')}
                      className="text-[11.5px] font-semibold text-[#0D4A3E]"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {state.pots.slice(0, 2).map((pot) => {
                      const pct = Math.min(
                        100,
                        Math.round((pot.savedAmount / pot.targetAmount) * 100),
                      );
                      return (
                        <div
                          key={pot.id}
                          className="p-3.5 rounded-2xl bg-white border border-[#EAEFED]"
                        >
                          <div className="flex items-center justify-between text-[12.5px]">
                            <span className="font-bold text-[#111827]">{pot.name}</span>
                            <span className="font-semibold text-[#0D4A3E]">
                              {pct}% · {pot.apyPercent}% APY
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#EEF2F0] mt-2 overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full rounded-full bg-[#0D4A3E]"
                            />
                          </div>
                          <div className="flex items-center justify-between mt-2 text-[11px] text-[#6B7280]">
                            <span>{formatNairaWallet(pot.savedAmount)} saved</span>
                            <span>Goal {formatNairaWallet(pot.targetAmount)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Activity */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-[14.5px] font-bold text-[#111827]">
                      Recent Activity
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('activity')}
                      className="text-[11.5px] font-semibold text-[#0D4A3E]"
                    >
                      See all
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl border border-[#EAEFED] divide-y divide-gray-100">
                    {state.transactions.slice(0, 3).map((tx) => (
                      <button
                        key={tx.id}
                        type="button"
                        onClick={() => setSelectedTx(tx)}
                        className="w-full flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FAFBFB] transition-colors"
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            tx.type === 'credit'
                              ? 'bg-[#EFF5F3] text-[#0D4A3E]'
                              : 'bg-[#F4F6F5] text-[#374151]'
                          }`}
                        >
                          {tx.type === 'credit' ? (
                            <ArrowDownLeft className="w-4 h-4" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[12.5px] font-semibold text-[#111827] truncate">
                            {tx.title}
                          </h4>
                          <p className="text-[10.5px] text-[#6B7280] truncate">
                            {tx.timestamp}
                          </p>
                        </div>
                        <span
                          className={`text-[12.5px] font-bold shrink-0 ${
                            tx.type === 'credit' ? 'text-[#0D4A3E]' : 'text-[#111827]'
                          }`}
                        >
                          {tx.type === 'credit' ? '+' : '-'}
                          {formatNairaWallet(tx.amount)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'pots' && (
              <div className="space-y-3">
                <h2 className="text-[19px] font-bold text-[#111827]">
                  Goal Savings Pots
                </h2>
                {potNotice && (
                  <div className="px-3 py-2 rounded-xl bg-[#0D4A3E] text-white text-[11.5px] font-medium">
                    {potNotice}
                  </div>
                )}
                {state.pots.map((pot) => {
                  const pct = Math.min(
                    100,
                    Math.round((pot.savedAmount / pot.targetAmount) * 100),
                  );
                  return (
                    <div
                      key={pot.id}
                      className="p-4 rounded-2xl bg-white border border-[#EAEFED] space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-[14px] font-bold text-[#111827]">
                            {pot.name}
                          </h3>
                          <p className="text-[11px] text-[#6B7280]">
                            {pot.dueDateLabel} · {pot.apyPercent}% p.a.
                          </p>
                        </div>
                        <span className="text-[12px] font-bold text-[#0D4A3E]">
                          {pct}%
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-[#EEF2F0] overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#0D4A3E]"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[12px] font-semibold text-[#111827]">
                          {formatNairaWallet(pot.savedAmount)} /{' '}
                          {formatNairaWallet(pot.targetAmount)}
                        </span>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handlePotTopUp(pot.id, pot.name)}
                        >
                          + ₦50k
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-3">
                <h2 className="text-[19px] font-bold text-[#111827]">Activity</h2>
                <div className="flex gap-2">
                  {(['all', 'credit', 'debit'] as const).map((f) => (
                    <Chip
                      key={f}
                      active={txFilter === f}
                      layoutId="wallet-tx-filter"
                      onClick={() => setTxFilter(f)}
                    >
                      {f === 'all' ? 'All' : f === 'credit' ? 'Money In' : 'Money Out'}
                    </Chip>
                  ))}
                </div>

                <div className="bg-white rounded-2xl border border-[#EAEFED] divide-y divide-gray-100">
                  {visibleTx.map((tx) => (
                    <button
                      key={tx.id}
                      type="button"
                      onClick={() => setSelectedTx(tx)}
                      className="w-full flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FAFBFB]"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          tx.type === 'credit'
                            ? 'bg-[#EFF5F3] text-[#0D4A3E]'
                            : 'bg-[#F4F6F5] text-[#374151]'
                        }`}
                      >
                        {tx.type === 'credit' ? (
                          <ArrowDownLeft className="w-4 h-4" />
                        ) : (
                          <ArrowUpRight className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[12.5px] font-semibold text-[#111827] truncate">
                          {tx.title}
                        </h4>
                        <p className="text-[10.5px] text-[#6B7280] truncate">
                          {tx.counterparty} · {tx.timestamp}
                        </p>
                      </div>
                      <span
                        className={`text-[12.5px] font-bold shrink-0 ${
                          tx.type === 'credit' ? 'text-[#0D4A3E]' : 'text-[#111827]'
                        }`}
                      >
                        {tx.type === 'credit' ? '+' : '-'}
                        {formatNairaWallet(tx.amount)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Nav */}
          <nav className="flex items-center justify-around px-4 py-2.5 bg-white border-t border-gray-100">
            {(
              [
                { id: 'wallet', label: 'Wallet', icon: Home },
                { id: 'pots', label: 'Pots', icon: PiggyBank },
                { id: 'activity', label: 'Activity', icon: ReceiptText },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as WalletTab)}
                  className={`relative flex flex-col items-center gap-0.5 px-4 py-1 text-[11px] font-semibold transition-colors ${
                    active ? 'text-[#0D4A3E]' : 'text-[#9CA3AF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="wallet-nav-dot"
                      className="w-1 h-1 rounded-full bg-[#0D4A3E] mb-0.5"
                    />
                  )}
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Send Naira Transfer BottomSheet */}
          <BottomSheet
            isOpen={sendOpen}
            onClose={() => setSendOpen(false)}
            title="Send Naira"
            subtitle="Zero-fee NIP instant transfer"
          >
            <form onSubmit={handleTransferSubmit} className="space-y-3">
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {NIGERIAN_BANKS.map((bank) => (
                  <Chip
                    key={bank}
                    active={bankName === bank}
                    onClick={() => setBankName(bank)}
                  >
                    {bank}
                  </Chip>
                ))}
              </div>

              <Input
                label="Account Number (NUBAN)"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="0149283710"
              />

              <Input
                label="Recipient Name"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
              />

              <Input
                label="Amount (₦)"
                type="number"
                value={amountText}
                onChange={(e) => setAmountText(e.target.value)}
              />

              <Input
                label="Narration"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              {transferError && (
                <p className="text-[11.5px] font-medium text-[#DC2626]">{transferError}</p>
              )}

              <Button type="submit" fullWidth>
                Send {amountText ? formatNairaWallet(Number(amountText) || 0) : '₦0'}
              </Button>
            </form>
          </BottomSheet>

          {/* Transaction Receipt BottomSheet */}
          <BottomSheet
            isOpen={selectedTx !== null}
            onClose={() => setSelectedTx(null)}
            title="Transaction Receipt"
            subtitle={selectedTx?.reference}
          >
            {selectedTx && (
              <div className="space-y-3">
                <div className="text-center py-2">
                  <div className="w-10 h-10 rounded-full bg-[#EFF5F3] text-[#0D4A3E] flex items-center justify-center mx-auto mb-2">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-[22px] font-bold text-[#111827]">
                    {selectedTx.type === 'credit' ? '+' : '-'}
                    {formatNairaWallet(selectedTx.amount)}
                  </div>
                  <p className="text-[11.5px] text-[#6B7280] mt-0.5">{selectedTx.title}</p>
                </div>

                <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 px-3.5 text-[12px]">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#6B7280]">Counterparty</span>
                    <span className="font-semibold text-[#111827]">{selectedTx.counterparty}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#6B7280]">Channel</span>
                    <span className="font-semibold text-[#111827]">{selectedTx.bankOrChannel}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#6B7280]">Timestamp</span>
                    <span className="font-semibold text-[#111827]">{selectedTx.timestamp}</span>
                  </div>
                </div>

                <Button fullWidth size="md" onClick={() => setSelectedTx(null)}>
                  Close Receipt
                </Button>
              </div>
            )}
          </BottomSheet>
        </div>
      </PhoneFrame>
    </div>
  );
}
