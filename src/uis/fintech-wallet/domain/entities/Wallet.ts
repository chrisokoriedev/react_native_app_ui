export type TransactionType = 'credit' | 'debit';

export interface WalletTransaction {
  readonly id: string;
  readonly title: string;
  readonly counterparty: string;
  readonly bankOrChannel: string;
  readonly amount: number;
  readonly type: TransactionType;
  readonly category: 'Transfer' | 'Rent' | 'Savings' | 'Bills' | 'Deposit';
  readonly timestamp: string;
  readonly reference: string;
}

export interface SavingsPot {
  readonly id: string;
  readonly name: string;
  readonly targetAmount: number;
  readonly savedAmount: number;
  readonly dueDateLabel: string;
  readonly apyPercent: number;
}

export interface TransferInput {
  readonly recipientName: string;
  readonly bankName: string;
  readonly accountNumber: string;
  readonly amount: number;
  readonly note: string;
}

export interface WalletState {
  readonly accountName: string;
  readonly accountNumber: string;
  readonly bankName: string;
  readonly balance: number;
  readonly cardFrozen: boolean;
  readonly pots: readonly SavingsPot[];
  readonly transactions: readonly WalletTransaction[];
}

export function formatNairaWallet(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
