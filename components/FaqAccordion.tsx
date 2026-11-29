"use client";

import { useState } from "react";
import { ChevronDown } from "./icons";

export type FaqItem = {
  q: string;
  a: string;
};

export function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.q}
            data-open={open}
            className="faq-item glass rounded-2xl transition-colors duration-300"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              aria-controls={`faq-panel-${index}`}
              id={`faq-trigger-${index}`}
            >
              <span className="text-base font-semibold text-off-white md:text-lg">{item.q}</span>
              <span
                className={`faq-chevron flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  open ? "border-off-white/60 bg-off-white/10 text-white" : "border-silver/30 text-silver"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div
              className="faq-answer"
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
            >
              <div>
                <p className="px-6 pb-6 text-silver-soft leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
