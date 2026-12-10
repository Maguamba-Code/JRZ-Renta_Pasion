export type PackageTierId = 'premium' | 'extra' | 'charral';

export interface ModelPhysicalSpecs {
  complexion: string;
  age: string;
  trait: string;
  highlight: string;
}

export interface ModelProfile {
  id: string;
  stageName: string;
  tier: PackageTierId;
  imageKey: string;
  physicalDescription: string;
  parodyBio: string;
  specs: ModelPhysicalSpecs;
  sessionRate: number;
}

export interface RentalPackage {
  id: PackageTierId;
  name: string;
  subtitle: string;
  tagline: string;
  multiplier: number;
  featured?: boolean;
  perks: string[];
  warningNote: string;
  badgeColor: string;
}

export interface ServiceOption {
  id: string;
  title: string;
  category: string;
  description: string;
  darkJoke: string;
  surcharge: number;
  iconName: 'wine' | 'flame' | 'users' | 'moon' | 'eyeOff' | 'heartCrack';
}

export interface RentalExtra {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface AgencyStat {
  value: string;
  label: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
  modelRented: string;
}

export interface RentalReceipt {
  receiptCode: string;
  model: ModelProfile;
  selectedPackage: RentalPackage;
  selectedService: ServiceOption;
  selectedExtras: RentalExtra[];
  sessions: number;
  totalPrice: number;
  parodyClause: string;
}
