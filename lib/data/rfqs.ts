import "server-only";
import type { Rfq } from "@/lib/types";

export const SEED_RFQS: Rfq[] = [
  { id: "XPR-00001", sector: "Apparel & Textiles", product: "Organic Cotton T-Shirts", qty: "10,000 pcs", targetPrice: "$3.50/pc", incoterm: "FOB", port: "Chennai", paymentTerms: "30% Advance / 70% on BL", contactName: "—", contactEmail: "—", companyName: "—", supplier: "Tiruppur Fabrics Pvt. Ltd.", status: "quoted", createdAt: "2026-07-14" },
  { id: "XPR-00002", sector: "Home Decor", product: "Hand-Carved Console Tables", qty: "150 pcs", targetPrice: "$250/pc", incoterm: "FOB", port: "Mundra", paymentTerms: "30% Advance / 70% on BL", contactName: "—", contactEmail: "—", companyName: "—", supplier: "Jodhpur Heritage Crafts", status: "submitted", createdAt: "2026-07-14" },
  { id: "XPR-00003", sector: "Health & Wellness", product: "Ashwagandha Capsules Private Label", qty: "50,000 units", targetPrice: "$0.25/unit", incoterm: "FOB", port: "Kochi", paymentTerms: "30% Advance / 70% on BL", contactName: "—", contactEmail: "—", companyName: "—", supplier: "Kerala Wellness Labs", status: "quoted", createdAt: "2026-07-14" },
  { id: "XPR-00004", sector: "Gems & Jewellery", product: "Gold Gemstone Rings", qty: "50 pcs", targetPrice: "$1,200/pc", incoterm: "FOB", port: "Mumbai", paymentTerms: "100% Advance", contactName: "—", contactEmail: "—", companyName: "—", supplier: "Jaipur Gem Works", status: "closed", createdAt: "2026-07-14" },
];
