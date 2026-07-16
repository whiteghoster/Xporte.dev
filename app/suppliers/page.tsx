import type { Metadata } from "next";
import Link from "next/link";
import { getSuppliersBySector } from "@/lib/repository";
import { SECTORS } from "@/lib/validations";
import SupplierCard from "@/components/SupplierCard";

export const metadata: Metadata = {
  title: "Verified Supplier Directory",
  description: "Browse institutionally verified Indian manufacturers ready for global export, audited for compliance and factory capability.",
  alternates: { canonical: "/suppliers" },
};

const SECTOR_OPTIONS = ["All Sectors", ...SECTORS] as const;

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: { sector?: string };
}) {
  const sector = SECTOR_OPTIONS.includes(searchParams.sector as (typeof SECTOR_OPTIONS)[number])
    ? (searchParams.sector as string)
    : "All Sectors";

  const suppliers = await getSuppliersBySector(sector);

  return (
    <>
      <div className="bg-navy text-white py-12">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-[34px] mb-2">Supplier Directory</h1>
          <p className="text-[#B9C2D4] max-w-xl">
            Institutionally vetted manufacturers across India, verified through factory audits and financial KYC.
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {SECTOR_OPTIONS.map((s) => (
            <Link
              key={s}
              href={s === "All Sectors" ? "/suppliers" : `/suppliers?sector=${encodeURIComponent(s)}`}
              className={`pill !text-[13px] !px-3.5 !py-2 ${sector === s ? "!bg-navy !text-white !border-navy" : ""}`}
              aria-current={sector === s ? "true" : undefined}
            >
              {s}
            </Link>
          ))}
        </div>

        <div className="text-sm text-slate mb-5">
          Showing <b className="text-ink">{suppliers.length}</b> verified suppliers
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {suppliers.map((s) => (
            <SupplierCard key={s.id} supplier={s} />
          ))}
        </div>
      </div>
    </>
  );
}
