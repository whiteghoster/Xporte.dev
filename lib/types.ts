export type Sector =
  | "Apparel & Textiles"
  | "Gems & Jewellery"
  | "Home Decor"
  | "Health & Wellness";

export interface Product {
  id: number;
  cat: Sector;
  hs: string;
  title: string;
  supplierId: number;
  supplier: string;
  priceLo: number;
  priceHi: number;
  unit: string;
  moq: string;
  lead: string;
  cap: string;
  port: string;
  desc: string;
  imageId: string; // Unsplash photo id, resolved via lib/unsplash.ts
}

export interface Supplier {
  id: number;
  sector: Sector;
  loc: string;
  est: number;
  area: string;
  rating: number;
  reviews: number;
  tags: string[];
  markets: number;
  employees: string;
  capabilities: string[];
  certs: string[];
  productIds: number[];
  heroImageId: string;
}

export type RfqStatus = "submitted" | "quoted" | "closed";

export interface Rfq {
  id: string;
  sector: string;
  product: string;
  qty: string;
  targetPrice: string;
  incoterm: string;
  port: string;
  paymentTerms: string;
  contactName: string;
  contactEmail: string;
  companyName: string;
  supplier: string;
  status: RfqStatus;
  createdAt: string;
}
