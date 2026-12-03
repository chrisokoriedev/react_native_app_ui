import type { UiModuleManifest } from '@core/domain/UiModule';
import { StaysAppShell } from './presentation/StaysAppShell';

export const hospitalityStaysUiManifest: UiModuleManifest = {
  id: 'hospitality-stays',
  title: 'Zuri Stays & Concierge',
  subtitle: 'Boutique shortlets, trip planner & concierge',
  description:
    'A warm editorial Nigerian boutique stays & weekend getaway UI featuring vibe filtering, interactive guest/night calculators, concierge add-ons, and trip itineraries.',
  category: 'Hospitality',
  tags: ['Boutique Stays', 'Concierge Add-ons', 'Trip Planner', 'Framer Motion'],
  screens: ['Curated Stays', 'Stay Calculator', 'Upcoming Trips'],
  accentColor: '#B85A3A',
  Component: StaysAppShell,
};
