import type { UiModuleManifest } from '@core/domain/UiModule';
import { RealEstateAppShell } from './presentation/RealEstateAppShell';

export const realEstateUiManifest: UiModuleManifest = {
  id: 'real-estate',
  title: 'HavenNG Real Estate',
  subtitle: 'Intro, auth, Naira listings, neighborhood insights & agent chat',
  description:
    'A full mobile real estate experience built with Clean Architecture (Domain, Application, Infrastructure, Presentation), Framer Motion animations, Naira pricing, and verified agent flows.',
  category: 'Real Estate',
  tags: ['Framer Motion', 'Clean Architecture', 'Naira (₦)', 'Onboarding & Auth', 'Agent Chat'],
  screens: ['Intro', 'Login / Sign Up', 'Discover', 'Explore & ₦ Planner', 'Property Detail', 'Agent Messages'],
  accentColor: '#0D4A3E',
  Component: RealEstateAppShell,
};
