import { useState } from 'react';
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
} from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { Avatar, BottomSheet, Button, Chip, Input } from '@core/presentation/ui-kit';
import { useWalletApp, type WalletTab } from '../application/useWalletApp';
import { formatNairaWallet } from '../domain/entities/Wallet';
import { NIGERIAN_BANKS } from '../infrastructure/walletService';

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
    setTimeout(() => setCopied(false), 1800);
  };

  const handleTransferSubmit = () => {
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
      setTimeout(() => setPotNotice(null), 2200);
    } catch (err) {
      setPotNotice(err instanceof Error ? err.message : 'Unable to fund pot');
      setTimeout(() => setPotNotice(null), 2200);
    }
  };

  const visibleTx = state.transactions.filter((tx) =>
    txFilter === 'all' ? true : tx.type === txFilter,
  );

  return (
    <View style={styles.shell}>
      <PhoneFrame elevated size="app">
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.userRow}>
              <Avatar src="/images/avatar-user.jpg" alt={state.accountName} size="sm" />
              <View>
                <Text style={styles.greeting}>Good afternoon</Text>
                <Text style={styles.userName}>{state.accountName}</Text>
              </View>
            </View>

            <Pressable onPress={handleCopyAccount} style={styles.acctPill}>
              <Text style={styles.acctText}>
                {copied ? 'Copied!' : state.accountNumber}
              </Text>
              <Copy size={12} color="#0D4A3E" />
            </Pressable>
          </View>

          <ScrollView
            style={styles.flexOne}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {activeTab === 'wallet' ? (
              <View style={styles.sectionGap}>
                <View style={styles.balanceCard}>
                  <View style={styles.balanceTop}>
                    <Text style={styles.balanceSub}>
                      Available Balance · {state.bankName}
                    </Text>
                    <Pressable onPress={() => setHideBalance((prev) => !prev)}>
                      {hideBalance ? (
                        <Eye size={16} color="rgba(255,255,255,0.85)" />
                      ) : (
                        <EyeOff size={16} color="rgba(255,255,255,0.85)" />
                      )}
                    </Pressable>
                  </View>

                  <Text style={styles.balanceValue}>
                    {hideBalance ? '₦ •••••••' : formatNairaWallet(state.balance)}
                  </Text>

                  <View style={styles.balanceBtns}>
                    <Pressable
                      onPress={() => setSendOpen(true)}
                      style={styles.sendMoneyBtn}
                    >
                      <Send size={14} color="#0D4A3E" />
                      <Text style={styles.sendMoneyText}>Send Money</Text>
                    </Pressable>

                    <Pressable
                      onPress={() => quickTopUp(100000)}
                      style={styles.topUpBtn}
                    >
                      <Plus size={14} color="#FFFFFF" />
                      <Text style={styles.topUpText}>Add ₦100k</Text>
                    </Pressable>
                  </View>
                </View>

                <View style={styles.cardStrip}>
                  <View style={styles.cardLeft}>
                    <View style={styles.cardIcon}>
                      <CreditCard size={18} color="#0D4A3E" />
                    </View>
                    <View>
                      <Text style={styles.cardTitle}>
                        Kolo Virtual Card · •• 4829
                      </Text>
                      <Text style={styles.cardSub}>
                        {state.cardFrozen
                          ? 'Card temporarily frozen'
                          : 'Active for online & rent pay'}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={toggleFreezeCard}
                    style={[
                      styles.freezeBtn,
                      state.cardFrozen ? styles.freezeBtnOn : styles.freezeBtnOff,
                    ]}
                  >
                    {state.cardFrozen ? (
                      <Unlock size={12} color="#DC2626" />
                    ) : (
                      <Lock size={12} color="#111827" />
                    )}
                    <Text
                      style={[
                        styles.freezeText,
                        state.cardFrozen && { color: '#DC2626' },
                      ]}
                    >
                      {state.cardFrozen ? 'Unfreeze' : 'Freeze'}
                    </Text>
                  </Pressable>
                </View>

                <View>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Kolo Pots</Text>
                    <Pressable onPress={() => setActiveTab('pots')}>
                      <Text style={styles.manageLink}>Manage</Text>
                    </Pressable>
                  </View>

                  <View style={styles.potsStack}>
                    {state.pots.slice(0, 2).map((pot) => {
                      const pct = Math.min(
                        100,
                        Math.round((pot.savedAmount / pot.targetAmount) * 100),
                      );
                      return (
                        <View key={pot.id} style={styles.potCard}>
                          <View style={styles.potTop}>
                            <Text style={styles.potName}>{pot.name}</Text>
                            <Text style={styles.potPct}>
                              {pct}% · {pot.apyPercent}% APY
                            </Text>
                          </View>
                          <View style={styles.barBg}>
                            <View style={[styles.barFill, { width: `${pct}%` }]} />
                          </View>
                          <View style={styles.potFoot}>
                            <Text style={styles.potMeta}>
                              {formatNairaWallet(pot.savedAmount)} saved
                            </Text>
                            <Text style={styles.potMeta}>
                              Goal {formatNairaWallet(pot.targetAmount)}
                            </Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </View>

                <View>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    <Pressable onPress={() => setActiveTab('activity')}>
                      <Text style={styles.manageLink}>See all</Text>
                    </Pressable>
                  </View>

                  <View style={styles.txList}>
                    {state.transactions.slice(0, 3).map((tx, idx) => (
                      <Pressable
                        key={tx.id}
                        onPress={() => setSelectedTx(tx)}
                        style={[styles.txRow, idx > 0 && styles.txBorder]}
                      >
                        <View
                          style={[
                            styles.txIcon,
                            tx.type === 'credit'
                              ? styles.txIconCredit
                              : styles.txIconDebit,
                          ]}
                        >
                          {tx.type === 'credit' ? (
                            <ArrowDownLeft size={16} color="#0D4A3E" />
                          ) : (
                            <ArrowUpRight size={16} color="#374151" />
                          )}
                        </View>
                        <View style={styles.txBody}>
                          <Text style={styles.txTitle} numberOfLines={1}>
                            {tx.title}
                          </Text>
                          <Text style={styles.txTime}>{tx.timestamp}</Text>
                        </View>
                        <Text
                          style={[
                            styles.txAmount,
                            tx.type === 'credit' && styles.txAmountCredit,
                          ]}
                        >
                          {tx.type === 'credit' ? '+' : '-'}
                          {formatNairaWallet(tx.amount)}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>
            ) : null}

            {activeTab === 'pots' ? (
              <View style={styles.sectionGap}>
                <Text style={styles.pageTitle}>Goal Savings Pots</Text>
                {potNotice ? (
                  <View style={styles.noticeBox}>
                    <Text style={styles.noticeText}>{potNotice}</Text>
                  </View>
                ) : null}
                {state.pots.map((pot) => {
                  const pct = Math.min(
                    100,
                    Math.round((pot.savedAmount / pot.targetAmount) * 100),
                  );
                  return (
                    <View key={pot.id} style={styles.potCard}>
                      <View style={styles.potTop}>
                        <View>
                          <Text style={styles.potName}>{pot.name}</Text>
                          <Text style={styles.potMeta}>
                            {pot.dueDateLabel} · {pot.apyPercent}% p.a.
                          </Text>
                        </View>
                        <Text style={styles.potPct}>{pct}%</Text>
                      </View>

                      <View style={styles.barBg}>
                        <View style={[styles.barFill, { width: `${pct}%` }]} />
                      </View>

                      <View style={styles.potActionRow}>
                        <Text style={styles.potProgressText}>
                          {formatNairaWallet(pot.savedAmount)} /{' '}
                          {formatNairaWallet(pot.targetAmount)}
                        </Text>
                        <Button
                          size="sm"
                          variant="secondary"
                          onPress={() => handlePotTopUp(pot.id, pot.name)}
                        >
                          + ₦50k
                        </Button>
                      </View>
                    </View>
                  );
                })}
              </View>
            ) : null}

            {activeTab === 'activity' ? (
              <View style={styles.sectionGap}>
                <Text style={styles.pageTitle}>Activity</Text>
                <View style={styles.filterRow}>
                  {(['all', 'credit', 'debit'] as const).map((f) => (
                    <Chip
                      key={f}
                      active={txFilter === f}
                      onPress={() => setTxFilter(f)}
                    >
                      {f === 'all' ? 'All' : f === 'credit' ? 'Money In' : 'Money Out'}
                    </Chip>
                  ))}
                </View>

                <View style={styles.txList}>
                  {visibleTx.map((tx, idx) => (
                    <Pressable
                      key={tx.id}
                      onPress={() => setSelectedTx(tx)}
                      style={[styles.txRow, idx > 0 && styles.txBorder]}
                    >
                      <View
                        style={[
                          styles.txIcon,
                          tx.type === 'credit'
                            ? styles.txIconCredit
                            : styles.txIconDebit,
                        ]}
                      >
                        {tx.type === 'credit' ? (
                          <ArrowDownLeft size={16} color="#0D4A3E" />
                        ) : (
                          <ArrowUpRight size={16} color="#374151" />
                        )}
                      </View>
                      <View style={styles.txBody}>
                        <Text style={styles.txTitle} numberOfLines={1}>
                          {tx.title}
                        </Text>
                        <Text style={styles.txTime} numberOfLines={1}>
                          {tx.counterparty} · {tx.timestamp}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.txAmount,
                          tx.type === 'credit' && styles.txAmountCredit,
                        ]}
                      >
                        {tx.type === 'credit' ? '+' : '-'}
                        {formatNairaWallet(tx.amount)}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.bottomNav}>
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
                <Pressable
                  key={item.id}
                  onPress={() => setActiveTab(item.id as WalletTab)}
                  style={styles.navBtn}
                >
                  <Icon size={20} color={active ? '#0D4A3E' : '#9CA3AF'} />
                  <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <BottomSheet
            isOpen={sendOpen}
            onClose={() => setSendOpen(false)}
            title="Send Naira"
            subtitle="Zero-fee NIP instant transfer"
          >
            <View style={styles.sheetForm}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.bankRow}
              >
                {NIGERIAN_BANKS.map((bank) => (
                  <Chip
                    key={bank}
                    active={bankName === bank}
                    onPress={() => setBankName(bank)}
                  >
                    {bank}
                  </Chip>
                ))}
              </ScrollView>

              <Input
                label="Account Number (NUBAN)"
                keyboardType="number-pad"
                value={accountNumber}
                onChangeText={(t) => setAccountNumber(t.replace(/\D/g, '').slice(0, 10))}
                placeholder="0149283710"
              />

              <Input
                label="Recipient Name"
                value={recipientName}
                onChangeText={setRecipientName}
              />

              <Input
                label="Amount (₦)"
                keyboardType="number-pad"
                value={amountText}
                onChangeText={setAmountText}
              />

              <Input label="Narration" value={note} onChangeText={setNote} />

              {transferError ? (
                <Text style={styles.errorText}>{transferError}</Text>
              ) : null}

              <Button fullWidth onPress={handleTransferSubmit}>
                Send {amountText ? formatNairaWallet(Number(amountText) || 0) : '₦0'}
              </Button>
            </View>
          </BottomSheet>

          <BottomSheet
            isOpen={selectedTx !== null}
            onClose={() => setSelectedTx(null)}
            title="Transaction Receipt"
            subtitle={selectedTx?.reference}
          >
            {selectedTx ? (
              <View style={styles.sheetForm}>
                <View style={styles.receiptHead}>
                  <View style={styles.receiptBadge}>
                    <ShieldCheck size={20} color="#0D4A3E" />
                  </View>
                  <Text style={styles.receiptAmount}>
                    {selectedTx.type === 'credit' ? '+' : '-'}
                    {formatNairaWallet(selectedTx.amount)}
                  </Text>
                  <Text style={styles.receiptTitle}>{selectedTx.title}</Text>
                </View>

                <View style={styles.receiptCard}>
                  <View style={styles.receiptRow}>
                    <Text style={styles.receiptLabel}>Counterparty</Text>
                    <Text style={styles.receiptVal}>{selectedTx.counterparty}</Text>
                  </View>
                  <View style={[styles.receiptRow, styles.txBorder]}>
                    <Text style={styles.receiptLabel}>Channel</Text>
                    <Text style={styles.receiptVal}>{selectedTx.bankOrChannel}</Text>
                  </View>
                  <View style={[styles.receiptRow, styles.txBorder]}>
                    <Text style={styles.receiptLabel}>Timestamp</Text>
                    <Text style={styles.receiptVal}>{selectedTx.timestamp}</Text>
                  </View>
                </View>

                <Button fullWidth size="md" onPress={() => setSelectedTx(null)}>
                  Close Receipt
                </Button>
              </View>
            ) : null}
          </BottomSheet>
        </View>
      </PhoneFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8FAF9',
  },
  flexOne: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  greeting: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  userName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
  },
  acctPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: '#EFF5F3',
  },
  acctText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  sectionGap: {
    gap: 14,
  },
  balanceCard: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#0D4A3E',
  },
  balanceTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceSub: {
    fontSize: 11.5,
    color: 'rgba(255,255,255,0.78)',
    fontWeight: '500',
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 6,
  },
  balanceBtns: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  sendMoneyBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  sendMoneyText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  topUpBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  topUpText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cardStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEFED',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  cardIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F4F6F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#111827',
  },
  cardSub: {
    fontSize: 10.5,
    color: '#6B7280',
  },
  freezeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  freezeBtnOn: {
    backgroundColor: '#FEF2F2',
  },
  freezeBtnOff: {
    backgroundColor: '#F4F6F5',
  },
  freezeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#111827',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
  },
  manageLink: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  potsStack: {
    gap: 10,
  },
  potCard: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEFED',
    gap: 8,
  },
  potTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  potName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  potPct: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  barBg: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EEF2F0',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#0D4A3E',
  },
  potFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  potMeta: {
    fontSize: 11,
    color: '#6B7280',
  },
  potActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  potProgressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  txList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAEFED',
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  txBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  txIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txIconCredit: {
    backgroundColor: '#EFF5F3',
  },
  txIconDebit: {
    backgroundColor: '#F4F6F5',
  },
  txBody: {
    flex: 1,
    minWidth: 0,
  },
  txTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#111827',
  },
  txTime: {
    fontSize: 10.5,
    color: '#6B7280',
    marginTop: 1,
  },
  txAmount: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#111827',
  },
  txAmountCredit: {
    color: '#0D4A3E',
  },
  pageTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
  },
  noticeBox: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#0D4A3E',
  },
  noticeText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  navBtn: {
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 16,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  navLabelActive: {
    color: '#0D4A3E',
  },
  sheetForm: {
    gap: 12,
  },
  bankRow: {
    gap: 8,
    paddingBottom: 4,
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#DC2626',
  },
  receiptHead: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  receiptBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EFF5F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  receiptAmount: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  receiptTitle: {
    fontSize: 11.5,
    color: '#6B7280',
    marginTop: 2,
  },
  receiptCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    paddingHorizontal: 14,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  receiptLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  receiptVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
});
