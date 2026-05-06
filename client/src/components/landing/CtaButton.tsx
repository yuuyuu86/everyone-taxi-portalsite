/**
 * Design reminder: Soft Civic Notionism.
 * The CTA must remain a single, consistent action leading to the official LINE.
 */

import { CTA_LABEL, LINKS } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export function CtaButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={LINKS.officialLine}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#f4c542] px-6 py-4 text-base font-black leading-tight text-[#102847] shadow-[0_14px_30px_rgba(244,197,66,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffd95f] hover:shadow-[0_18px_36px_rgba(244,197,66,0.34)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#93d6f5] ${className}`}
      aria-label={CTA_LABEL}
    >
      <span>{CTA_LABEL}</span>
      <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
