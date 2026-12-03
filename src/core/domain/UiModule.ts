import type { ComponentType } from 'react';

export type UiModuleCategory =
  | 'Real Estate'
  | 'Fintech'
  | 'Hospitality'
  | 'E-Commerce'
  | 'Health'
  | 'Social'
  | 'Productivity';

export interface UiModuleManifest {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly category: UiModuleCategory;
  readonly tags: readonly string[];
  readonly screens: readonly string[];
  readonly accentColor: string;
  readonly Component: ComponentType;
}
