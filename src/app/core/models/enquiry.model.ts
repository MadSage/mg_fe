export type EnquiryStatus = 'New' | 'Quoted' | 'Confirmed';
export type BuyerType = 'Retail' | 'Wholesale';

export interface EnquiryItem {
  id: string;
  customer: string;
  requirement: string;
  quantityKg: number;
  quantityDisplay: string;
  buyerType: BuyerType;
  phone: string;
  city: string;
  notes: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface NewEnquiryInput {
  customer: string;
  requirement: string;
  quantityKg: number;
  buyerType: BuyerType;
  phone: string;
  city: string;
  notes: string;
}
