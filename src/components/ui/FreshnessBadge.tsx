import { CalendarCheck2 } from "lucide-react";
import { formatFrenchDate } from "@/lib/format";

export function FreshnessBadge({
  dateIso,
  label = "Dernière mise à jour",
}: {
  dateIso: string;
  label?: string;
}) {
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full bg-surface-warm border border-border px-3 py-1 text-xs font-medium text-ink-muted">
      <CalendarCheck2 className="h-3.5 w-3.5 text-secondary shrink-0" aria-hidden="true" />
      <span>
        {label} : <time dateTime={dateIso} className="font-semibold text-ink">{formatFrenchDate(dateIso)}</time>
      </span>
    </p>
  );
}
