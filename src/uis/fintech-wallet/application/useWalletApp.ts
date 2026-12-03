import { useCallback, useState } from 'react';
import type { TransferInput, WalletState, WalletTransaction } from '../domain/entities/Wallet';
import {
  INITIAL_WALLET_STATE,
  addFundsToWallet,
  executeWalletTransfer,
  topUpSavingsPot,
} from '../infrastructure/walletService';

export type WalletTab = 'wallet' | 'pots' | 'activity';

export function useWalletApp() {
  const [state, setState] = useState<WalletState>(INITIAL_WALLET_STATE);
  const [activeTab, setActiveTab] = useState<WalletTab>('wallet');
  const [hideBalance, setHideBalance] = useState(false);
  const [selectedTx, setSelectedTx] = useState<WalletTransaction | null>(null);

  const sendTransfer = useCallback((input: TransferInput) => {
    setState((prev) => executeWalletTransfer(prev, input));
  }, []);

  const fundPot = useCallback((potId: string, amount: number) => {
    setState((prev) => topUpSavingsPot(prev, potId, amount));
  }, []);

  const quickTopUp = useCallback((amount: number) => {
    setState((prev) => addFundsToWallet(prev, amount));
  }, []);

  const toggleFreezeCard = useCallback(() => {
    setState((prev) => ({ ...prev, cardFrozen: !prev.cardFrozen }));
  }, []);

  return {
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
  };
}
