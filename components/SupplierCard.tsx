import Link from "next/link";
import Image from "next/image";
import type { Supplier } from "@/lib/types";
import { unsplashUrl } from "@/lib/unsplash";
import { IconShield, IconStar } from "./Icons";

export default function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <Link
      href={`/suppliers/${supplier.id}`}
      className="group block bg-white border border-line rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all"
    >
      <div className="relative h-[170px] bg-navy">
        <Image
          src={unsplashUrl(supplier.heroImageId, 1400)}
          alt={`${supplier.sector} facility — ${supplier.loc}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-70"
        />
        <div className="absolute bottom-3 left-4 text-white text-sm font-semibold">{supplier.sector}</div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/95 text-ink font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full">
          <IconShield className="text-green" /> VERIFIED EXPORTER
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-[16.5px] font-semibold leading-snug">
          Verified {supplier.sector} Partner &middot; #{String(supplier.id).padStart(3, "0")}
        </h3>
        <div className="text-slate text-sm mt-1">{supplier.loc}</div>
        <div className="grid grid-cols-2 gap-y-3 mt-4">
          <Info k="SECTOR" v={supplier.sector} />
          <Info k="EST. YEAR" v={String(supplier.est)} />
          <Info k="FACTORY AREA" v={supplier.area} />
          <Info k="RATING" v={
            <span className="flex items-center gap-1">
              <IconStar /> {supplier.rating} <span className="text-slate-light font-normal">({supplier.reviews})</span>
            </span>
          } />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {supplier.tags.map((t) => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}

function Info({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="font-mono text-[11px] text-slate-light">{k}</div>
      <div className="text-[13.5px] font-semibold mt-0.5">{v}</div>
    </div>
  );
}
