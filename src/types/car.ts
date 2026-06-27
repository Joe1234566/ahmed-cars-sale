export type Spec = 'gulf' | 'oman_agency' | 'imported';
export type Transmission = 'automatic' | 'manual';
export type Fuel = 'petrol' | 'diesel' | 'hybrid' | 'electric';
export type BodyType = 'sedan' | 'suv' | 'pickup' | 'coupe' | 'hatchback' | 'van' | 'convertible';
export type Condition = 'new' | 'used';
export type Status = 'available' | 'sold';
export type MileageUnit = 'km' | 'mi';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  negotiable: boolean;
  mileage: number;
  mileageUnit: MileageUnit;
  spec: Spec;
  transmission: Transmission;
  fuel: Fuel;
  exteriorColor: string;
  exteriorColorAr: string;
  interiorColor: string;
  interiorColorAr: string;
  bodyType: BodyType;
  engine: string;
  condition: Condition;
  status: Status;
  features: string[];
  featuresAr: string[];
  descriptionAr: string;
  descriptionEn: string;
  images: string[];
  featured: boolean;
  dateAdded: string;
}
