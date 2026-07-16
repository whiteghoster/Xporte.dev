"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitRfq } from "@/app/rfq/actions";
import { SECTORS, INCOTERMS, PAYMENT_TERMS } from "@/lib/validations";
import { IconBack, IconArrow, IconCheck, IconDoc } from "@/components/Icons";

const STEPS = [
  { n: 1, label: "Specifications" },
  { n: 2, label: "Commercial Terms" },
  { n: 3, label: "Contact & Review" },
];

type FormState = {
  sector: string;
  product: string;
  qty: string;
  unit: string;
  targetPrice: string;
  incoterm: string;
  port: string;
  paymentTerms: string;
  contactName: string;
  contactEmail: string;
  companyName: string;
  website: string; // honeypot, always left blank by real users
};

const inputClass =
  "w-full border border-line rounded-md px-3 py-2.5 text-[14.5px] bg-white focus:outline-2 focus:outline-gold focus:outline-offset-2";

const initialState: FormState = {
  sector: SECTORS[0],
  product: "",
  qty: "",
  unit: "pcs",
  targetPrice: "",
  incoterm: INCOTERMS[0],
  port: "",
  paymentTerms: PAYMENT_TERMS[0],
  contactName: "",
  contactEmail: "",
  companyName: "",
  website: "",
};

export default function RfqForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setData((d) => ({ ...d, [key]: e.target.value }));

  function validateStep(n: number): boolean {
    const next: Record<string, string> = {};
    if (n === 1) {
      if (!data.product.trim()) next.product = "Describe the product you need.";
      if (!data.qty.trim()) next.qty = "Enter an order quantity.";
    }
    if (n === 2) {
      if (!data.port.trim()) next.port = "Enter a destination port.";
    }
    if (n === 3) {
      if (!data.contactName.trim()) next.contactName = "Your name is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactEmail)) next.contactEmail = "Enter a valid email address.";
      if (!data.companyName.trim()) next.companyName = "Company name is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function next() {
    if (validateStep(step)) setStep((s) => Math.min(3, s + 1));
  }
  function back() {
    setStep((s) => Math.max(1, s - 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep(3)) return;
    setServerError(null);
    startTransition(async () => {
      const result = await submitRfq({ ...data, qty: `${data.qty} ${data.unit}` });
      if (result.success) {
        router.push(`/my-rfqs?submitted=${result.rfqId}`);
      } else {
        setServerError(result.error);
        if (result.fieldErrors) setErrors(result.fieldErrors);
      }
    });
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ol className="flex justify-between mb-10" aria-label="Progress">
        {STEPS.map((s) => (
          <li key={s.n} className="flex-1 flex flex-col items-center relative">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold z-10 ${
                step > s.n ? "bg-green text-white" : step === s.n ? "bg-navy text-white" : "bg-panel text-slate"
              }`}
            >
              {step > s.n ? <IconCheck /> : s.n}
            </div>
            <span className="text-xs mt-2 text-slate text-center">{s.label}</span>
            {s.n < 3 && <span className="absolute top-4 left-1/2 w-full h-px bg-line -z-0" />}
          </li>
        ))}
      </ol>

      {serverError && (
        <div role="alert" className="mb-6 p-4 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-line rounded-lg p-6 sm:p-8" noValidate>
        {/* Honeypot: hidden from real users, visible to bots that fill every field */}
        <input
          type="text"
          name="website"
          value={data.website}
          onChange={set("website")}
          tabIndex={-1}
          autoComplete="off"
          className="absolute -left-[9999px] w-px h-px opacity-0"
          aria-hidden="true"
        />

        {step === 1 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="text-lg font-semibold mb-1">Product Specifications</legend>
            <Field label="SECTOR">
              <select value={data.sector} onChange={set("sector")} className={inputClass}>
                {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="PRODUCT DESCRIPTION" error={errors.product}>
              <input value={data.product} onChange={set("product")} maxLength={200} className={inputClass} placeholder="e.g. 500 GSM organic cotton hoodies" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="ORDER QUANTITY" error={errors.qty}>
                <input value={data.qty} onChange={set("qty")} maxLength={30} className={inputClass} placeholder="10,000" />
              </Field>
              <Field label="UNIT">
                <input value={data.unit} onChange={set("unit")} maxLength={20} className={inputClass} placeholder="pcs" />
              </Field>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="text-lg font-semibold mb-1">Commercial Terms</legend>
            <Field label="TARGET PRICE (OPTIONAL)">
              <input value={data.targetPrice} onChange={set("targetPrice")} maxLength={60} className={inputClass} placeholder="$3.50/pc" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="INCOTERM">
                <select value={data.incoterm} onChange={set("incoterm")} className={inputClass}>
                  {INCOTERMS.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </Field>
              <Field label="DESTINATION PORT" error={errors.port}>
                <input value={data.port} onChange={set("port")} maxLength={80} className={inputClass} placeholder="Rotterdam" />
              </Field>
            </div>
            <Field label="PAYMENT TERMS">
              <select value={data.paymentTerms} onChange={set("paymentTerms")} className={inputClass}>
                {PAYMENT_TERMS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="flex flex-col gap-5">
            <legend className="text-lg font-semibold mb-1 flex items-center gap-2"><IconDoc /> Contact & Review</legend>
            <Field label="YOUR NAME" error={errors.contactName}>
              <input value={data.contactName} onChange={set("contactName")} maxLength={120} className={inputClass} autoComplete="name" />
            </Field>
            <Field label="WORK EMAIL" error={errors.contactEmail}>
              <input type="email" value={data.contactEmail} onChange={set("contactEmail")} maxLength={254} className={inputClass} autoComplete="email" />
            </Field>
            <Field label="COMPANY NAME" error={errors.companyName}>
              <input value={data.companyName} onChange={set("companyName")} maxLength={160} className={inputClass} autoComplete="organization" />
            </Field>

            <div className="mt-2 border border-line rounded-md p-4 text-sm">
              <h4 className="font-mono text-[11px] text-slate-light mb-3">SUMMARY</h4>
              <SummaryRow k="Sector" v={data.sector} />
              <SummaryRow k="Product" v={data.product || "—"} />
              <SummaryRow k="Order Quantity" v={data.qty ? `${data.qty} ${data.unit}` : "—"} />
              <SummaryRow k="Target Price" v={data.targetPrice || "—"} />
              <SummaryRow k="Incoterm / Port" v={`${data.incoterm} · ${data.port || "—"}`} />
            </div>
          </fieldset>
        )}

        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <button type="button" onClick={back} className="btn btn-outline"><IconBack /> Back</button>
          ) : <span />}
          {step < 3 ? (
            <button type="button" onClick={next} className="btn btn-primary">Continue <IconArrow /></button>
          ) : (
            <button type="submit" disabled={isPending} className="btn btn-primary disabled:opacity-60">
              {isPending ? "Submitting…" : <>Submit RFQ <IconCheck /></>}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] text-slate-light">{label}</span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

function SummaryRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-line last:border-0">
      <span className="text-slate">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}
