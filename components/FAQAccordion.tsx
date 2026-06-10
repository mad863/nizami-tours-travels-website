"use client";

import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/data/faqs";

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="divide-y divide-emerald-100 rounded-lg border border-emerald-100 bg-white">
      {faqs.map((faq) => (
        <details className="group p-4" key={faq.question}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-nizamiInk">
            <span>{faq.question}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-nizamiGreen transition group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mt-3 text-sm leading-6 text-slate-700">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
