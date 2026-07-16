import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllSuppliers, getSupplierById, getProductsForSupplier } from "@/lib/repository";
import { unsplashUrl } from "@/lib/unsplash";
import ProductCard from "@/components/ProductCard";
import { IconBack, IconShield, IconStar, IconArrow } from "@/components/Icons";

type Props = { params: { id: string } };

export async function generateStaticParams() {
  const suppliers = await getAllSuppliers();
  return suppliers.map((s) => ({ id: String(s.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supplier = await getSupplierById(Number(params.id));
  if (!supplier) return {};
  const name = `Verified ${supplier.sector} Partner #${String(supplier.id).padStart(3, "0")}`;
  return {
    title: name,
    description: `${supplier.sector} manufacturer in ${supplier.loc}, established ${supplier.est}. Exports to ${supplier.markets} countries with a ${supplier.rating}/5 rating from ${supplier.reviews} reviews.`,
    alternates: { canonical: `/suppliers/${supplier.id}` },
  };
}

export default async function SupplierDetailPage({ params }: Props) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();
  const supplier = await getSupplierById(id);
  if (!supplier) notFound();
  const products = await getProductsForSupplier(id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Verified ${supplier.sector} Partner #${String(supplier.id).padStart(3, "0")}`,
    address: { "@type": "PostalAddress", addressRegion: supplier.loc },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: supplier.rating,
      reviewCount: supplier.reviews,
    },
  };

  return (
    <div>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="relative h-64 sm:h-80 bg-navy">
        <Image
          src={unsplashUrl(supplier.heroImageId, 1600)}
          alt={`${supplier.sector} manufacturing facility in ${supplier.loc}`}
          fill
          sizes="100vw"
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Link href="/suppliers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white mb-3">
            <IconBack /> Back to Directory
          </Link>
          <div className="inline-flex items-center gap-1.5 bg-white/95 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full mb-3">
            <IconShield className="text-green" /> VERIFIED EXPORTER
          </div>
          <h1 className="text-2xl sm:text-3xl text-white">
            Verified {supplier.sector} Partner &middot; #{String(supplier.id).padStart(3, "0")}
          </h1>
          <p className="text-white/80 mt-1">{supplier.loc}</p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 p-6 bg-panel-2 rounded-lg mb-10">
          <Stat k="Established" v={String(supplier.est)} />
          <Stat k="Factory Area" v={supplier.area} />
          <Stat k="Team Size" v={supplier.employees} />
          <Stat k="Rating" v={<span className="flex items-center gap-1"><IconStar /> {supplier.rating} <span className="text-slate-light font-normal text-sm">({supplier.reviews} reviews)</span></span>} />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          <div>
            <h2 className="text-xl mb-4">Capabilities</h2>
            <ul className="flex flex-col gap-2.5">
              {supplier.capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-[14.5px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl mb-4">Certifications</h2>
            <div className="flex flex-wrap gap-2">
              {supplier.certs.map((c) => <span key={c} className="pill !text-[12.5px] !px-3 !py-1.5">{c}</span>)}
            </div>
            <h2 className="text-xl mb-4 mt-8">Export Markets</h2>
            <p className="text-slate text-sm">Currently exporting to <b className="text-ink">{supplier.markets} countries</b> worldwide.</p>
          </div>
        </div>

        {products.length > 0 && (
          <div>
            <div className="flex justify-between items-end mb-5">
              <h2 className="text-xl">Products from this Supplier</h2>
              <Link href="/rfq" className="text-sm font-semibold flex items-center gap-1.5">Request Quote <IconArrow /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="font-mono text-[11px] text-slate-light">{k.toUpperCase()}</div>
      <div className="font-semibold text-lg mt-1">{v}</div>
    </div>
  );
}
