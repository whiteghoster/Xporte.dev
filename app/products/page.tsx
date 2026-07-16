import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "@/lib/repository";
import { SECTORS } from "@/lib/validations";
import ProductCard from "@/components/ProductCard";
import { IconFilter } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Product Catalog",
  description: "Search specialized B2B products from verified Indian manufacturers. Review specifications, MOQs, and lead times.",
  alternates: { canonical: "/products" },
};

const CATEGORIES = ["All Categories", ...SECTORS] as const;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const category = CATEGORIES.includes(searchParams.category as (typeof CATEGORIES)[number])
    ? (searchParams.category as string)
    : "All Categories";

  const products = await getProductsByCategory(category);

  return (
    <>
      <div className="bg-navy text-white py-12">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-[34px] mb-2">Product Catalog</h1>
          <p className="text-[#B9C2D4] max-w-xl">
            Search specialized B2B products from verified Indian manufacturers. Review specifications, MOQs, and lead times.
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          <aside className="border border-line rounded-lg p-5 h-fit">
            <div className="flex items-center gap-2 font-mono text-xs tracking-wide text-slate mb-4">
              <IconFilter /> REFINE SEARCH
            </div>
            <h5 className="font-mono text-[11px] tracking-wide text-slate-light mb-3">INDUSTRY</h5>
            <ul className="flex flex-col gap-1">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link
                    href={c === "All Categories" ? "/products" : `/products?category=${encodeURIComponent(c)}`}
                    className={`block px-2.5 py-2 rounded text-[14px] ${
                      category === c ? "bg-badge font-semibold text-ink" : "text-slate hover:text-ink"
                    }`}
                    aria-current={category === c ? "true" : undefined}
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <div className="text-sm text-slate mb-5">
              Showing <b className="text-ink">{products.length}</b> products
            </div>
            {products.length === 0 ? (
              <p className="text-slate">No products match this category yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
