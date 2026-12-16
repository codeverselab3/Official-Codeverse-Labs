"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/format";

export function FaqAccordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink-200 border-y border-ink-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand-600"
            >
              <span className="text-base font-semibold text-ink-900 sm:text-lg">{item.q}</span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-ink-500 transition-transform duration-200",
                  isOpen && "rotate-180 text-brand-600",
                )}
                aria-hidden
              />
            </button>
            <div
              id={`faq-panel-${idx}`}
              hidden={!isOpen}
              className="pb-6 pr-8 text-[15px] leading-relaxed text-ink-600"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
