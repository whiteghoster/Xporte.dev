import type { Metadata } from "next";
import Link from "next/link";
import { getAllRfqs } from "@/lib/repository";
import { IconClock } from "@/components/Icons";

export const metadata: Metadata = {
  title: "My RFQ Pipeline",
  description: "Track active requests, review quotes, and manage sourcing workflows.",
  robots: { index: false, follow: false }, // account-scoped view, nothing to index
};

const STATUS_STYLES: Record<string, string> = {
  submitted: "bg-badge text-slate",
  quoted: "bg-gold/15 text-gold-dark",
  closed: "bg-green/15 text-green",
};

export default async function MyRfqsPage({
  searchParams,
}: {
  searchParams: { submitted?: string };
}) {
  const rfqs = await getAllRfqs();

  return (
    <>
      <div className="bg-navy text-white py-12">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between sm:items-end gap-5">
          <div>
            <h1 className="text-3xl sm:text-[34px] mb-2">My RFQ Pipeline</h1>
            <p className="text-[#B9C2D4] max-w-xl">Track active requests, review quotes, and manage sourcing workflows.</p>
          </div>
          <Link href="/rfq" className="btn btn-white shrink-0">+ New RFQ</Link>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {searchParams.submitted && (
          <div role="status" className="mb-6 p-4 rounded-md bg-green/10 border border-green/30 text-green text-sm">
            RFQ <b>{searchParams.submitted}</b> submitted successfully. We&rsquo;ll match you with verified suppliers shortly.
          </div>
        )}

        <div className="border border-line rounded-lg overflow-hidden">
          <div className="hidden md:grid grid-cols-5 gap-4 bg-panel-2 px-5 py-3 font-mono text-[11px] text-slate-light">
            <div>RFQ DETAILS</div><div>SUPPLIER</div><div>VOLUME &amp; TARGET</div><div>STATUS</div><div>DATE</div>
          </div>
          {rfqs.map((r) => (
            <div key={r.id} className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-4 px-5 py-4 border-t border-line first:border-t-0 text-sm">
              <div><div className="font-semibold">{r.product}</div><div className="text-slate-light text-xs mt-0.5">ID: {r.id}</div></div>
              <div className="text-slate">{r.supplier}</div>
              <div><div>{r.qty}</div><div className="text-slate text-xs">{r.targetPrice}</div></div>
              <div><span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_STYLES[r.status]}`}>{r.status}</span></div>
              <div className="flex items-center gap-1.5 text-slate text-xs"><IconClock /> {r.createdAt}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
