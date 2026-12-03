import type { UiModuleManifest } from '@core/domain/UiModule';
import { RealEstateAppShell } from './presentation/RealEstateAppShell';

export const realEstateUiManifest: UiModuleManifest = {
  id: 'real-estate',
  title: 'Real Estate Discovery',
  subtitle: 'Property search, details, interactive map & agent booking',
  description:
    'A 3-screen mobile real estate experience built with Clean Architecture (Domain, Application, Infrastructure, Presentation) and Framer Motion animations.',
  category: 'Real Estate',
  tags: ['Framer Motion', 'Clean Architecture', 'Interactive Map', 'Booking Flow'],
  screens: ['Discover', 'Property Detail', 'Agent & Location'],
  accentColor: '#6D5DD3',
  Component: RealEstateAppShell,
};
