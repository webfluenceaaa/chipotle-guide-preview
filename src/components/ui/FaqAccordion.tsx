import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/schemas";
import { buildFaqJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function FaqAccordion({
  items,
  heading = "Questions fréquentes",
  includeJsonLd = true,
}: {
  items: FaqItem[];
  heading?: string;
  includeJsonLd?: boolean;
}) {
  if (!items.length) return null;

  return (
    <section aria-labelledby="faq-heading" className="w-full">
      {includeJsonLd && <JsonLd data={buildFaqJsonLd(items)} />}
      <h2 id="faq-heading" className="text-2xl sm:text-3xl font-extrabold text-ink mb-6">
        {heading}
      </h2>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group editorial-card overflow-hidden"
          >
            <summary className="flex min-h-[52px] w-full list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-ink hover:bg-surface-warm/60 transition-colors cursor-pointer [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-bold text-ink m-0">{item.question}</h3>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-5 pb-5 pt-3 text-sm sm:text-base text-ink-muted leading-relaxed border-t border-border/60">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

