export interface MangoVariety {
  id: string;
  name: string;
  pricePerKg: number;
  currency: string;
  unit: string;
  boxWeightKg: number;
  shortDescription: string;
  tastingNotes: string;
  harvestWindow: string;
  originNote: string;
  badge: string;
  tags: string[];
  image: string;
  imageAlt: string;
  referenceUrl: string;
}
