import type { UiModuleManifest } from '@core/domain/UiModule';
import { WalletAppShell } from './presentation/WalletAppShell';

export const fintechWalletUiManifest: UiModuleManifest = {
  id: 'fintech-wallet',
  title: 'KoloPay Naira Wallet',
  subtitle: 'NIP transfers, rent savings pots & receipts',
  description:
    'A Nigerian Naira mobile wallet & goal savings UI built with Clean Architecture, instant NIP transfer sheets, card freeze controls, and transaction receipts.',
  category: 'Fintech',
  tags: ['Naira Wallet', 'Savings Pots', 'NIP Transfers', 'Clean Architecture'],
  screens: ['Wallet Home', 'Savings Pots', 'Activity & Receipts'],
  accentColor: '#0D4A3E',
  Component: WalletAppShell,
};
