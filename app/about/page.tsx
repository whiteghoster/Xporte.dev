import type { Metadata } from "next";
import { IconBuilding, IconGlobe, IconShield, IconAward } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Xporte",
  description: "Xporte institutionalizes cross-border trade, connecting verified Indian manufacturers with global enterprise buyers through rigorous verification and managed execution.",
  alternates: { canonical: "/about" },
};

const CARDS = [
  { icon: <IconBuilding />, title: "Virtual Showrooms", desc: "We transform traditional factories into digital entities. Institutional buyers can review comprehensive capabilities, machinery specs, capacity metrics, and compliance documents before initiating contact." },
  { icon: <IconGlobe />, title: "Managed Aggregator", desc: "Beyond mere discovery, Xporte acts as a managed aggregator. We streamline the fragmented Indian supply base into a unified, reliable sourcing channel capable of executing large-scale POs globally." },
  { icon: <IconShield />, title: "Verified Network", desc: "Trust is institutionalized. Every supplier on the platform undergoes stringent verification including physical factory audits, financial KYC (GSTIN, IEC), and reference checks." },
  { icon: <IconAward />, title: "End-to-End Support", desc: "From structural RFQ formatting to sampling, production monitoring, quality control (QC), and origin port logistics. We digitize and manage the entire transaction lifecycle on-platform." },
];

const STANDARD = ["KYC & FINANCIALS", "FACILITY AUDIT", "COMPLIANCE CHECK", "PLATFORM LISTING"];

export default function AboutPage() {
  return (
    <>
      <div className="hero-radial text-white py-16 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl leading-tight mb-5">Institutionalizing<br />Cross-Border Trade</h1>
          <p className="text-[#B9C2D4] text-[16.5px] leading-relaxed max-w-2xl">
            Xporte is the premium sourcing infrastructure connecting verified Indian manufacturers with global
            enterprise buyers. We bring transparency, trust, and managed execution to international supply chains.
          </p>
        </div>
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {CARDS.map((c) => (
            <div key={c.title} className="border border-line rounded-lg p-6">
              <div className="w-11 h-11 rounded-lg bg-panel-2 flex items-center justify-center mb-4 text-navy">{c.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
              <p className="text-slate text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-panel-2 py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-[28px] mb-3">The Xporte Verification Standard</h2>
          <p className="text-slate max-w-xl mx-auto mb-10">
            Our rigorous qualification process ensures enterprise buyers only engage with export-ready manufacturers.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STANDARD.map((s, i) => (
              <div key={s}>
                <div className="font-mono text-3xl font-bold text-gold-dark mb-2">{String(i + 1).padStart(2, "0")}</div>
                <div className="font-mono text-xs tracking-wide text-slate">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
