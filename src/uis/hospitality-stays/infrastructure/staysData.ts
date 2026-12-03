import type { BoutiqueStay, StayBooking } from '../domain/entities/Stay';

export const INITIAL_STAYS: readonly BoutiqueStay[] = [
  {
    id: 'stay-banana-deck',
    name: 'Lagoon Sky Deck',
    location: 'Banana Island, Lagos',
    vibe: 'Waterfront',
    nightlyRate: 185000,
    rating: 4.9,
    maxGuests: 4,
    imageUrl: '/images/banana-penthouse.jpg',
    summary:
      'Private waterfront terrace with heated plunge deck, espresso bar, and sunset views over the Lagos Lagoon.',
    perks: ['Private Deck', '24/7 Concierge', 'Starlink Fiber'],
    isFavorite: true,
  },
  {
    id: 'stay-eko-suite',
    name: 'Eko Ocean Loft',
    location: 'Eko Atlantic, Lagos',
    vibe: 'City Suite',
    nightlyRate: 145000,
    rating: 4.8,
    maxGuests: 3,
    imageUrl: '/images/eko-shortlet.jpg',
    summary:
      'Sun-drenched oceanfront corner residence with daily housekeeping, infinity pool access, and ocean breeze balcony.',
    perks: ['Ocean View', 'Housekeeping', 'Infinity Pool'],
    isFavorite: false,
  },
  {
    id: 'stay-maitama-retreat',
    name: 'Maitama Pavilion',
    location: 'Maitama Hills, Abuja',
    vibe: 'Highlands',
    nightlyRate: 160000,
    rating: 4.9,
    maxGuests: 6,
    imageUrl: '/images/abuja-villa.jpg',
    summary:
      'Quiet hillside sanctuary surrounded by mature gardens, outdoor firepit lounge, and private security detail.',
    perks: ['Garden Courtyard', 'Private Chef Ready', 'Airport 25m'],
    isFavorite: false,
  },
  {
    id: 'stay-ph-palms',
    name: 'Old GRA Palm House',
    location: 'Old GRA, Port Harcourt',
    vibe: 'Highlands',
    nightlyRate: 115000,
    rating: 4.7,
    maxGuests: 4,
    imageUrl: '/images/ph-residence.jpg',
    summary:
      'Airy courtyard escape lined with royal palms, travertine dining patio, and quiet studio workspace.',
    perks: ['Solar Backup', 'Courtyard Patio', 'Fast Wi-Fi'],
    isFavorite: false,
  },
];

export const INITIAL_STAY_BOOKINGS: readonly StayBooking[] = [
  {
    id: 'trip-1',
    stayId: 'stay-eko-suite',
    stayName: 'Eko Ocean Loft',
    location: 'Eko Atlantic, Lagos',
    imageUrl: '/images/eko-shortlet.jpg',
    nights: 2,
    guests: 2,
    addons: ['Private Breakfast Chef'],
    totalAmount: 318000,
    checkInLabel: 'Dec 19 – Dec 21',
  },
];
