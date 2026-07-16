import "server-only"; // build fails if any Client Component imports this file
import { PRODUCTS } from "@/lib/data/products";
import { SUPPLIERS, SECTOR_IMG } from "@/lib/data/suppliers";
import { SEED_RFQS } from "@/lib/data/rfqs";
import type { Product, Supplier, Rfq } from "@/lib/types";
import type { RfqInput } from "@/lib/validations";

/**
 * This is the ONLY module in the app allowed to touch the raw data arrays.
 * Pages, components, and API routes call these functions instead of
 * importing lib/data/* directly — that keeps a single, auditable seam where
 * you plug in a real database later (see prisma/schema.prisma) without
 * touching a single page or component.
 *
 * `import "server-only"` above means: if anyone ever imports this file from
 * a Client Component, the build fails immediately, instead of silently
 * shipping the full product/supplier/RFQ dataset to the browser bundle.
 */

// A mutable, module-scoped store standing in for a database table.
// NOTE: like lib/rate-limit.ts, this resets on redeploy and isn't shared
// across serverless instances. Swap for `prisma.rfq.*` calls for real
// persistence — see prisma/schema.prisma.
const rfqStore: Rfq[] = [...SEED_RFQS];

// ---------- Products ----------

export async function getAllProducts(): Promise<Product[]> {
  return PRODUCTS;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  if (category === "All Categories") return PRODUCTS;
  return PRODUCTS.filter((p) => p.cat === category);
}

export async function getProductById(id: number): Promise<Product | undefined> {
  return PRODUCTS.find((p) => p.id === id);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.hs.toLowerCase().includes(q) ||
      p.supplier.toLowerCase().includes(q)
  );
}

// ---------- Suppliers ----------

export async function getAllSuppliers(): Promise<Supplier[]> {
  return SUPPLIERS;
}

export async function getSupplierById(id: number): Promise<Supplier | undefined> {
  return SUPPLIERS.find((s) => s.id === id);
}

export async function getSuppliersBySector(sector: string): Promise<Supplier[]> {
  if (sector === "All Sectors") return SUPPLIERS;
  return SUPPLIERS.filter((s) => s.sector === sector);
}

export async function getProductsForSupplier(supplierId: number): Promise<Product[]> {
  const supplier = await getSupplierById(supplierId);
  if (!supplier) return [];
  return PRODUCTS.filter((p) => supplier.productIds.includes(p.id));
}

export function getSectorImageId(sector: string): string | undefined {
  return SECTOR_IMG[sector];
}

// ---------- RFQs ----------

export async function getAllRfqs(): Promise<Rfq[]> {
  // Sorted newest first, matching what a real ORDER BY created_at DESC would do.
  return [...rfqStore].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

function nextRfqId(): string {
  const n = rfqStore.length + 1;
  return `XPR-${String(n).padStart(5, "0")}`;
}

/**
 * Creates an RFQ from ALREADY-VALIDATED input (`RfqInput`, produced by
 * `rfqSchema.parse()` in the caller). This function deliberately does not
 * accept raw `FormData` or `unknown` — validation is not optional and must
 * happen before this is called.
 */
export async function createRfq(input: RfqInput, matchedSupplier?: string): Promise<Rfq> {
  const rfq: Rfq = {
    id: nextRfqId(),
    sector: input.sector,
    product: input.product,
    qty: input.qty,
    targetPrice: input.targetPrice || "—",
    incoterm: input.incoterm,
    port: input.port,
    paymentTerms: input.paymentTerms,
    contactName: input.contactName,
    contactEmail: input.contactEmail,
    companyName: input.companyName,
    supplier: matchedSupplier ?? "Matching in progress",
    status: "submitted",
    createdAt: new Date().toISOString(),
  };
  rfqStore.push(rfq);
  return rfq;
}
