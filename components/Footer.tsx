import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-white border-t border-line mt-16">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] gap-8 py-14">
          <div>
            <h4 className="font-mono text-[13px] tracking-wide font-semibold mb-4">XPORTE</h4>
            <p className="text-slate text-sm leading-relaxed max-w-[320px]">
              The premium sourcing infrastructure connecting verified Indian manufacturers with global enterprise buyers.
            </p>
          </div>
          <FooterCol title="Platform" links={[
            { href: "/products", label: "Product Catalog" },
            { href: "/suppliers", label: "Supplier Directory" },
            { href: "/rfq", label: "Submit RFQ" },
            { href: "/my-rfqs", label: "My RFQ Pipeline" },
          ]} />
          <FooterCol title="Company" links={[
            { href: "/about", label: "About Xporte" },
            { href: "/about", label: "Verification Standard" },
          ]} />
          <FooterCol title="Sectors" links={[
            { href: "/products?category=Apparel+%26+Textiles", label: "Apparel & Textiles" },
            { href: "/products?category=Gems+%26+Jewellery", label: "Gems & Jewellery" },
            { href: "/products?category=Home+Decor", label: "Home Decor" },
            { href: "/products?category=Health+%26+Wellness", label: "Health & Wellness" },
          ]} />
        </div>
        <div className="border-t border-line py-5 flex flex-col sm:flex-row gap-3 justify-between items-center font-mono text-xs text-slate">
          <span>© {year} Xporte. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-ink">Privacy</Link>
            <Link href="/about" className="hover:text-ink">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-mono text-[13px] tracking-wide font-semibold mb-4">{title.toUpperCase()}</h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((l, i) => (
          <li key={`${l.href}-${i}`}>
            <Link href={l.href} className="text-slate text-sm hover:text-ink">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
