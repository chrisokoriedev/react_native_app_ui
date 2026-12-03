import type {
  NigerianCity,
  PricePeriod,
  PropertyCategory,
} from '../value-objects/PropertyCategory';

export interface PropertySpecs {
  readonly bedrooms: number;
  readonly bathrooms: number;
  readonly areaSqft: number;
  readonly builtYear: number;
  readonly livingRooms: number;
  readonly parkingCars: number;
}

export type FacilityIconKey =
  | 'worship'
  | 'transit'
  | 'restaurant'
  | 'school'
  | 'bus'
  | 'hospital';

export interface PublicFacility {
  readonly id: string;
  readonly label: string;
  readonly iconKey: FacilityIconKey;
  readonly distanceLabel: string;
}

export interface Agent {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly avatarUrl: string;
  readonly phone: string;
  readonly verifiedLicense: string;
}

export interface Review {
  readonly id: string;
  readonly authorName: string;
  readonly authorRole: string;
  readonly avatarUrl: string;
  readonly rating: number;
  readonly comment: string;
}

export interface PropertyLocation {
  readonly regionLabel: string;
  readonly coordinatesLabel: string;
  readonly markerXPercent: number;
  readonly markerYPercent: number;
}

export interface Property {
  readonly id: string;
  readonly title: string;
  readonly neighborhood: string;
  readonly cityState: string;
  readonly cityKey: Exclude<NigerianCity, 'All'>;
  readonly category: PropertyCategory;
  readonly listingType: 'Rent' | 'Sale' | 'Shortlet';
  readonly price: number;
  readonly pricePeriod: PricePeriod;
  readonly serviceCharge: number;
  readonly cautionDeposit: number;
  readonly paymentFlexibility: 'Monthly' | 'Quarterly' | 'Annual';
  readonly verified: boolean;
  readonly powerRating: string;
  readonly amenityTags: readonly string[];
  readonly rating: number;
  readonly heroImage: string;
  readonly photos: readonly string[];
  readonly description: string;
  readonly specs: PropertySpecs;
  readonly agent: Agent;
  readonly facilities: readonly PublicFacility[];
  readonly location: PropertyLocation;
  readonly reviews: readonly Review[];
  readonly totalReviewsCount: number;
  readonly isFeatured: boolean;
  readonly isNearby: boolean;
  readonly isFavorite: boolean;
}
