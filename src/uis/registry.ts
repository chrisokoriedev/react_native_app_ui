import type { UiModuleManifest } from '@core/domain/UiModule';
import { realEstateUiManifest } from './real-estate';
import { fintechWalletUiManifest } from './fintech-wallet';
import { hospitalityStaysUiManifest } from './hospitality-stays';

/**
 * Central Registry of React UIs in this repository.
 * Add new Clean Architecture UI modules under `src/uis/<feature>/`
 * and register their manifest here.
 */
export const UI_REGISTRY: readonly UiModuleManifest[] = [
  realEstateUiManifest,
  fintechWalletUiManifest,
  hospitalityStaysUiManifest,
];

export function getUiModuleById(id: string): UiModuleManifest {
  return UI_REGISTRY.find((ui) => ui.id === id) ?? UI_REGISTRY[0];
}
