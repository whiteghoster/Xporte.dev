import Link from "next/link";
import Image from "next/image";
import { getAllSuppliers, getAllProducts, getSectorImageId } from "@/lib/repository";
import { unsplashUrl } from "@/lib/unsplash";
import { SECTORS } from "@/lib/validations";
import { IconGlobe, IconArrow, IconShield, IconSearch, IconBuilding } from "@/components/Icons";

export default async function HomePage() {
  const [suppliers, products] = await Promise.all([getAllSuppliers(), getAllProducts()]);
  const featuredIds = [1, 2, 4, 5, 6, 8];
  const featured = featuredIds.map((id) => suppliers.find((s) => s.id === id)).filter(Boolean) as typeof suppliers;

  return (
    <>
      <section className="hero-radial text-white py-16 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">
          <div>
            <span className="eyebrow bg-white/[.08] border-white/[.16] text-[#C7CEDB]">
              <IconGlobe /> GLOBAL B2B SOURCING
            </span>
            <h1 className="text-4xl sm:text-5xl leading-[1.06] font-bold mt-5 mb-5">
              India&rsquo;s Premium<br /><span className="text-gold">Manufacturing</span><br />Network
            </h1>
            <p className="text-[#B9C2D4] text-[16.5px] leading-relaxed max-w-lg mb-7">
              Connect with verified Indian supply partners. Institutional-grade verification, transparent pricing,
              and end-to-end export management for global enterprise buyers.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/rfq" className="btn btn-gold">Submit an RFQ <IconArrow /></Link>
              <Link href="/suppliers" className="btn btn-outline-dark">Browse Suppliers</Link>
            </div>
          </div>
          <div className="bg-white/[.06] backdrop-blur-md border border-white/[.14] rounded-lg p-7 grid grid-cols-2 gap-x-5 gap-y-6">
            <Stat label="VERIFIED PARTNERS" value={String(suppliers.length)} />
            <Stat label="ACTIVE RFQS" value="1,252" />
            <Stat label="AVG TURNAROUND" value="2.4" suffix="days" />
            <Stat label="GLOBAL REACH" value="48" suffix="countries" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-8">
            <div>
              <h2 className="text-[28px]">Sectors of Excellence</h2>
              <p className="text-slate text-[15px] mt-2 max-w-lg">Curated supply chains across India&rsquo;s strongest manufacturing verticals.</p>
            </div>
            <Link href="/products" className="text-sm font-semibold flex items-center gap-1.5 shrink-0">
              View All Products <IconArrow />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTORS.map((sec) => {
              const supCount = suppliers.filter((s) => s.sector === sec).length;
              const prodCount = products.filter((p) => p.cat === sec).length;
              const imgId = getSectorImageId(sec);
              return (
                <Link
                  key={sec}
                  href={`/suppliers?sector=${encodeURIComponent(sec)}`}
                  className="group relative block h-52 rounded-lg overflow-hidden bg-navy"
                >
                  {imgId && (
                    <Image
                      src={unsplashUrl(imgId, 800)}
                      alt={sec}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <h3 className="text-lg font-semibold">{sec}</h3>
                    <div className="text-sm text-white/80 mt-1">{supCount} Suppliers &middot; {prodCount} Products</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-2 pb-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-8">
            <div>
              <h2 className="text-[28px]">Featured Partners</h2>
              <p className="text-slate text-[15px] mt-2 flex items-center gap-1.5">
                <IconShield /> Identity protected — institutionally vetted manufacturers ready for global export.
              </p>
            </div>
            <Link href="/suppliers" className="text-sm font-semibold flex items-center gap-1.5 shrink-0">
              Directory <IconArrow />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((s) => (
              <Link key={s.id} href={`/suppliers/${s.id}`} className="group block bg-white border border-line rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-40">
                  <Image src={unsplashUrl(s.heroImageId, 900)} alt={`${s.sector} partner facility`} fill sizes="33vw" className="object-cover" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/95 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    <IconShield className="text-green" /> VERIFIED EXPORTER
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-[15.5px] font-semibold">Verified {s.sector} Partner &middot; #{String(s.id).padStart(3, "0")}</h3>
                  <div className="text-slate text-sm mt-1">{s.loc}</div>
                  <div className="flex justify-between mt-4">
                    <div><div className="font-mono text-[11px] text-slate-light">SECTOR</div><div className="text-sm font-semibold mt-0.5">{s.sector}</div></div>
                    <div className="text-right"><div className="font-mono text-[11px] text-slate-light">EXPORT MARKETS</div><div className="text-sm font-semibold mt-0.5">{s.markets} Countries</div></div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {s.tags.slice(0, 3).map((t) => <span key={t} className="pill">{t}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel-2 py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-[28px] sm:text-[32px]">Institutional Sourcing, Simplified.</h2>
            <p className="text-slate text-[15px] mt-3">End-to-end transaction management designed for serious enterprise volume.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <Process icon={<IconSearch />} title="1. Discovery & Verification" desc="Search through curated sector catalogs. Every supplier undergoes rigorous KYC, factory audits, and compliance checks." />
            <Process icon={<IconBuilding />} title="2. Structured RFQ" desc="Submit detailed technical specs. Our platform matches you with capable manufacturers for competitive quoting." />
            <Process icon={<IconShield />} title="3. Managed Execution" desc="From sampling to mass production and logistics, track the entire lifecycle through the Xporte terminal." />
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, suffix }: { label: string; value: string; suffix?: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] text-[#8E9BB5] tracking-wide mb-2">{label}</div>
      <div className="font-mono text-[28px] sm:text-[30px] font-bold text-white">
        {value}{suffix && <span className="text-sm text-[#8E9BB5] font-medium ml-1">{suffix}</span>}
      </div>
    </div>
  );
}

function Process({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="text-center sm:text-left">
      <div className="w-11 h-11 rounded-lg bg-white border border-line flex items-center justify-center mb-4 mx-auto sm:mx-0 text-navy">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
