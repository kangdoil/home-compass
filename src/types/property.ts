export interface Property {
  id: string;
  name: string;
  address: string;
  district: string;
  city: string;
  price_manwon: number;
  size_sqm: number;
  floor: number;
  condition: 'new' | 'good' | 'normal' | 'old';
  image_url?: string;
}
