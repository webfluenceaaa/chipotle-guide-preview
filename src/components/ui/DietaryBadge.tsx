import { Leaf, WheatOff, Flame, Dumbbell, Sparkles, ShieldCheck } from "lucide-react";
import type { DietaryTag } from "@/content/schemas";
import { DIETARY_LABELS } from "@/lib/format";

const TAG_STYLE: Record<DietaryTag, { bg: string; text: string; Icon: typeof Leaf }> = {
  vegan: { bg: "bg-[#E7F2EA]", text: "text-[#2E5E3E]", Icon: Leaf },
  vegetarien: { bg: "bg-[#EDF5EE]", text: "text-[#386B49]", Icon: Leaf },
  "sans-gluten": { bg: "bg-[#FBF3E1]", text: "text-[#7D5710]", Icon: WheatOff },
  keto: { bg: "bg-[#F4EAE9]", text: "text-[#7A1D19]", Icon: Flame },
  "riche-en-proteines": { bg: "bg-[#FCEAE9]", text: "text-[#8B110E]", Icon: Dumbbell },
  "faible-calorie": { bg: "bg-[#EBF3F0]", text: "text-[#2F614A]", Icon: Sparkles },
  "halal-friendly": { bg: "bg-[#EEF1F5]", text: "text-[#334155]", Icon: ShieldCheck },
};

export function DietaryBadge({
  tag,
  compact = false,
}: {
  tag: DietaryTag;
  compact?: boolean;
}) {
  const { bg, text, Icon } = TAG_STYLE[tag];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ${bg} ${text} ${
        compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      }`}
    >
      <Icon className={compact ? "h-3 w-3 shrink-0" : "h-3.5 w-3.5 shrink-0"} aria-hidden="true" />
      <span>{DIETARY_LABELS[tag] ?? tag}</span>
    </span>
  );
}
