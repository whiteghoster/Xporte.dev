import type { Metadata } from "next";
import RfqForm from "@/components/RfqForm";

export const metadata: Metadata = {
  title: "Request for Quotation",
  description: "Submit detailed specifications to receive competitive institutional quotes from verified Indian manufacturers.",
  alternates: { canonical: "/rfq" },
  robots: { index: false, follow: true }, // a form page with no unique content to rank
};

export default function RfqPage() {
  return (
    <>
      <div className="bg-navy text-white py-12">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-[34px] mb-2">Request for Quotation</h1>
          <p className="text-[#B9C2D4] max-w-xl">Submit detailed specifications to receive competitive institutional quotes.</p>
        </div>
      </div>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <RfqForm />
      </div>
    </>
  );
}
