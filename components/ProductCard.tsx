import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { unsplashUrl } from "@/lib/unsplash";
import { IconBox, IconArrow } from "./Icons";

function fmtPrice(p: number) {
  return p >= 100 ? `$${p.toLocaleString()}` : `$${p.toFixed(2)}`;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block bg-white border border-line rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all"
    >
      <div className="relative aspect-[4/3] placeholder-img">
        <IconBox className="absolute inset-0 m-auto text-ink/30" />
        <Image
          src={unsplashUrl(product.imageId)}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-3 left-3 font-mono text-[11px] font-semibold bg-white/95 text-ink px-2.5 py-1 rounded">
          {product.cat.toUpperCase()}
        </div>
        <div className="absolute top-3 right-3 font-mono text-[11px] font-semibold bg-white/95 text-ink px-2.5 py-1 rounded">
          HS: {product.hs}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-[16.5px] font-semibold leading-snug line-clamp-2">{product.title}</h3>
        <div className="text-slate text-sm mt-1.5">By {product.supplier}</div>
        <div className="flex justify-between mt-4">
          <div>
            <div className="font-mono text-[11px] text-slate-light">PRICE RANGE</div>
            <div className="font-semibold text-[15px] mt-0.5">
              {fmtPrice(product.priceLo)} – {fmtPrice(product.priceHi)}/{product.unit}
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[11px] text-slate-light">MOQ</div>
            <div className="font-semibold text-[15px] mt-0.5">{product.moq}</div>
          </div>
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-line">
          <div className="font-mono text-[11px] text-slate-light">
            LEAD TIME<br /><b className="text-ink text-[13px]">{product.lead}</b>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-semibold group-hover:text-gold-dark">
            Details <IconArrow />
          </div>
        </div>
      </div>
    </Link>
  );
}
