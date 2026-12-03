import type {
  SavingsPot,
  TransferInput,
  WalletState,
  WalletTransaction,
} from '../domain/entities/Wallet';

export const INITIAL_WALLET_STATE: WalletState = {
  accountName: 'Chidi Okonkwo',
  accountNumber: '8104927531',
  bankName: 'KoloPay MFB',
  balance: 1845000,
  cardFrozen: false,
  pots: [
    {
      id: 'pot-rent',
      name: 'Ikoyi Rent Reserve',
      targetAmount: 5400000,
      savedAmount: 3650000,
      dueDateLabel: 'Due Dec 2026',
      apyPercent: 14.5,
    },
    {
      id: 'pot-solar',
      name: '10kVA Solar Upgrade',
      targetAmount: 1800000,
      savedAmount: 1120000,
      dueDateLabel: 'Target Mar 2027',
      apyPercent: 13.0,
    },
    {
      id: 'pot-emergency',
      name: 'Rainy Day Buffer',
      targetAmount: 1000000,
      savedAmount: 780000,
      dueDateLabel: 'Flexible',
      apyPercent: 12.0,
    },
  ],
  transactions: [
    {
      id: 'tx-1',
      title: 'HavenNG Escrow Deposit',
      counterparty: 'Parkview Estate Trust',
      bankOrChannel: 'Providus NIP',
      amount: 450000,
      type: 'debit',
      category: 'Rent',
      timestamp: 'Today, 10:24 AM',
      reference: 'KP-90481203',
    },
    {
      id: 'tx-2',
      title: 'Client Milestone Payout',
      counterparty: 'Paystack Checkout',
      bankOrChannel: 'Instant Settlement',
      amount: 1250000,
      type: 'credit',
      category: 'Deposit',
      timestamp: 'Yesterday, 4:15 PM',
      reference: 'KP-90479912',
    },
    {
      id: 'tx-3',
      title: 'Ikoyi Rent Reserve Auto-Save',
      counterparty: 'Kolo Pot #1',
      bankOrChannel: 'Internal Vault',
      amount: 150000,
      type: 'debit',
      category: 'Savings',
      timestamp: 'Dec 01, 9:00 AM',
      reference: 'KP-90474208',
    },
    {
      id: 'tx-4',
      title: 'EKEDC Prepaid Meter',
      counterparty: 'Meter 4502-8812-09',
      bankOrChannel: 'Utility Token',
      amount: 45000,
      type: 'debit',
      category: 'Bills',
      timestamp: 'Nov 29, 6:40 PM',
      reference: 'KP-90468115',
    },
  ],
};

export const NIGERIAN_BANKS = [
  'GTBank',
  'Access Bank',
  'Zenith Bank',
  'OPay',
  'Moniepoint MFB',
  'UBA',
] as const;

export function executeWalletTransfer(
  state: WalletState,
  input: TransferInput,
): WalletState {
  const recipient = input.recipientName.trim();
  if (!recipient) throw new Error('Enter recipient name.');
  if (input.accountNumber.trim().length < 10) {
    throw new Error('Enter a valid 10-digit NUBAN account number.');
  }
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new Error('Enter a valid amount in Naira.');
  }
  if (input.amount > state.balance) {
    throw new Error('Insufficient wallet balance.');
  }

  const tx: WalletTransaction = {
    id: `tx-${Date.now()}`,
    title: input.note.trim() || `Transfer to ${recipient}`,
    counterparty: recipient,
    bankOrChannel: input.bankName,
    amount: input.amount,
    type: 'debit',
    category: 'Transfer',
    timestamp: 'Just now',
    reference: `KP-${Math.floor(10000000 + Math.random() * 89999999)}`,
  };

  return {
    ...state,
    balance: state.balance - input.amount,
    transactions: [tx, ...state.transactions],
  };
}

export function topUpSavingsPot(
  state: WalletState,
  potId: string,
  amount: number,
): WalletState {
  if (amount > state.balance) {
    throw new Error('Insufficient balance to top up this pot.');
  }

  let potName = 'Savings Pot';
  const pots: SavingsPot[] = state.pots.map((pot) => {
    if (pot.id !== potId) return pot;
    potName = pot.name;
    return { ...pot, savedAmount: pot.savedAmount + amount };
  });

  const tx: WalletTransaction = {
    id: `tx-${Date.now()}`,
    title: `${potName} Top-Up`,
    counterparty: potName,
    bankOrChannel: 'Internal Vault',
    amount,
    type: 'debit',
    category: 'Savings',
    timestamp: 'Just now',
    reference: `KP-${Math.floor(10000000 + Math.random() * 89999999)}`,
  };

  return {
    ...state,
    balance: state.balance - amount,
    pots,
    transactions: [tx, ...state.transactions],
  };
}

export function addFundsToWallet(state: WalletState, amount: number): WalletState {
  const tx: WalletTransaction = {
    id: `tx-${Date.now()}`,
    title: 'Instant Card Top-Up',
    counterparty: 'Verve / Mastercard',
    bankOrChannel: 'Instant Deposit',
    amount,
    type: 'credit',
    category: 'Deposit',
    timestamp: 'Just now',
    reference: `KP-${Math.floor(10000000 + Math.random() * 89999999)}`,
  };
  return {
    ...state,
    balance: state.balance + amount,
    transactions: [tx, ...state.transactions],
  };
}
