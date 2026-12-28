import { AD_PLACEMENTS, adsConfig, type AdPlacementId } from "@/config/ads";
import { AdSenseUnit } from "./AdSenseUnit";

/**
 * CLS-safe, Google Publisher Policy–compliant ad container.
 *
 * - Renders `null` (0 DOM nodes, 0 client JS, 0 empty placeholders) until AdSense is
 *   explicitly enabled in production with a valid client ID + CMP consent readiness.
 * - Keeps generous spacing and an explicit "Publicité" disclosure label so ads are
 *   clearly separated from navigation, buttons, and interactive calculator controls
 *   (preventing accidental clicks).
 */
export function AdSlot({
  placement,
  className = "",
}: {
  placement: AdPlacementId;
  className?: string;
}) {
  const spec = AD_PLACEMENTS[placement];
  const isLive = adsConfig.enabled && Boolean(spec.slotId);
  const isPreview = !isLive && adsConfig.previewMode;

  if (!isLive && !isPreview) {
    return null;
  }

  const visibilityClass = spec.desktopOnly ? "hidden xl:block" : "block";

  return (
    <aside
      aria-label={isLive ? "Publicité" : `Emplacement publicitaire prévu : ${spec.label}`}
      data-ad-placement={spec.id}
      className={`${visibilityClass} w-full ${className}`}
    >
      <div className="mx-auto w-full rounded-[12px] border border-border/80 bg-surface-warm/45 px-3 py-3 sm:px-4">
        <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wider text-ink-muted select-none">
          {isLive ? "Publicité" : "Emplacement publicitaire prévu (aperçu)"}
        </p>

        {isLive ? (
          <div className={`w-full overflow-hidden ${spec.minHeightClass}`}>
            <AdSenseUnit
              clientId={adsConfig.clientId}
              slotId={spec.slotId}
              format={spec.format}
            />
          </div>
        ) : (
          <div
            className={`flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface/80 px-4 py-3 text-center ${spec.minHeightClass}`}
          >
            <span className="text-xs font-bold text-ink">{spec.label}</span>
            <span className="mt-1 text-[11px] text-ink-muted">
              Slot <code>{spec.id}</code> · Réserve anti-CLS · Zéro script actif avant approbation
            </span>
          </div>
        )}
      </div>
    </aside>
  );
}
