import type { ReactNode } from "react";
import { ChefHat, ListOrdered } from "lucide-react";
import type { ArticleSection } from "@/content/schemas";

export function ArticleBody({
  sections,
  midArticleSlot,
}: {
  sections: ArticleSection[];
  midArticleSlot?: ReactNode;
}) {
  const adInsertIndex = sections.length >= 3 ? 1 : sections.length >= 2 ? 0 : -1;

  return (
    <div className="space-y-10">
      {/* Automatic Table of Contents */}
      <nav
        aria-label="Sommaire de l'article"
        className="rounded-[12px] border border-border bg-surface-warm/70 p-5"
      >
        <p className="inline-flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-ink mb-3">
          <ListOrdered className="h-4 w-4 text-primary" aria-hidden="true" />
          Sommaire
        </p>
        <ol className="space-y-1.5 text-sm">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="font-medium text-ink-muted hover:text-primary underline-offset-4 hover:underline transition-colors"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Sections */}
      {sections.map((section, sectionIdx) => (
        <div key={section.id} className="space-y-10">
          <section id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold text-ink">{section.heading}</h2>

            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-ink/90 leading-relaxed">
                {p}
              </p>
            ))}

          {section.bullets && section.bullets.length > 0 && (
            <ul className="space-y-2 pl-5 list-disc text-base text-ink/90 marker:text-primary">
              {section.bullets.map((b, idx) => (
                <li key={idx} className="leading-relaxed">
                  {b}
                </li>
              ))}
            </ul>
          )}

          {section.comparisonTable && (
            <div className="editorial-card overflow-hidden">
              <div className="table-scroll">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <caption className="px-4 py-3 text-left text-xs font-semibold text-ink-muted bg-surface-warm/60 border-b border-border">
                    {section.comparisonTable.caption}
                  </caption>
                  <thead>
                    <tr className="border-b border-border bg-surface-warm/40">
                      {section.comparisonTable.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-4 py-3 font-heading text-xs font-bold uppercase tracking-wider text-ink"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {section.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-warm/30">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0 ? "font-semibold text-ink" : "text-ink-muted"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section.chefTip && (
            <aside className="rounded-[12px] border border-secondary/35 bg-[#EEF5F0] p-5 flex gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                <ChefHat className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="font-heading text-sm font-extrabold uppercase tracking-wide text-secondary">
                  Astuce du chef
                </p>
                <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {section.chefTip}
                </p>
              </div>
            </aside>
          )}
          </section>
          {midArticleSlot && sectionIdx === adInsertIndex && (
            <div className="pt-2">{midArticleSlot}</div>
          )}
        </div>
      ))}
    </div>
  );
}
