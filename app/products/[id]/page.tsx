import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllProducts, getProductById } from "@/lib/repository";
import { unsplashUrl } from "@/lib/unsplash";
import { IconBack, IconArrow, IconBox } from "@/components/Icons";

type Props = { params: { id: string } };

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductById(Number(params.id));
  if (!product) return {};
  return {
    title: product.title,
    description: product.desc,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: product.title,
      description: product.desc,
      images: [unsplashUrl(product.imageId, 1200)],
    },
  };
}

function fmtPrice(p: number) {
  return p >= 100 ? `$${p.toLocaleString()}` : `$${p.toFixed(2)}`;
}

export default async function ProductDetailPage({ params }: Props) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();
  const product = await getProductById(id);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.desc,
    image: unsplashUrl(product.imageId, 1200),
    sku: product.hs,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: product.priceLo,
      highPrice: product.priceHi,
      availability: "https://schema.org/InStock",
    },
    brand: { "@type": "Organization", name: product.supplier },
  };

  return (
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate hover:text-ink mb-6">
        <IconBack /> Back to Catalog
      </Link>

      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden placeholder-img">
          <IconBox className="absolute inset-0 m-auto text-ink/30" />
          <Image
            src={unsplashUrl(product.imageId, 1200)}
            alt={product.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div>
          <div className="flex gap-2 mb-3">
            <span className="pill">{product.cat}</span>
            <span className="pill">HS: {product.hs}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl mb-3">{product.title}</h1>
          <Link href={`/suppliers`} className="text-slate text-sm hover:text-ink">By {product.supplier}</Link>
          <p className="text-slate leading-relaxed mt-5">{product.desc}</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-8 p-5 bg-panel-2 rounded-lg">
            <Spec k="Price Range" v={`${fmtPrice(product.priceLo)} – ${fmtPrice(product.priceHi)}/${product.unit}`} />
            <Spec k="MOQ" v={product.moq} />
            <Spec k="Lead Time" v={product.lead} />
            <Spec k="Capacity" v={product.cap} />
            <Spec k="Origin Port" v={product.port} />
            <Spec k="HS Code" v={product.hs} />
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/rfq" className="btn btn-gold">Request a Quote <IconArrow /></Link>
            <Link href="/suppliers" className="btn btn-outline">View Supplier Profile</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] text-slate-light">{k.toUpperCase()}</div>
      <div className="font-semibold text-[14.5px] mt-1">{v}</div>
    </div>
  );
}
