import type { UiModuleManifest } from '@core/domain/UiModule';
import { RealEstateAppShell } from './presentation/RealEstateAppShell';

export const realEstateUiManifest: UiModuleManifest = {
  id: 'real-estate',
  title: 'HavenNG Real Estate',
  subtitle: 'Nigerian rentals, shortlets, land & agent chat',
  description:
    'A full-flow Nigerian real estate mobile UI built with Clean Architecture across Lagos, Abuja, Port Harcourt, and Aba with Naira pricing, cost breakdowns, and direct agent messaging.',
  category: 'Real Estate',
  tags: ['Clean Architecture', 'Naira Pricing', 'Interactive Map', 'Agent Chat'],
  screens: ['Intro & Auth', 'Discover', 'Explore', 'Property Detail', 'Messages'],
  accentColor: '#0D4A3E',
  Component: RealEstateAppShell,
};
