import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { type CountyData, CountyRiskLevel } from "../backend";
import { RiskBadge } from "./RiskBadge";

interface CountyCardProps {
  county: CountyData;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

const riskBorderColor = {
  [CountyRiskLevel.low]:
    "border-[oklch(0.52_0.17_145/0.5)] hover:border-[oklch(0.52_0.17_145)]",
  [CountyRiskLevel.medium]:
    "border-[oklch(0.75_0.15_75/0.5)] hover:border-[oklch(0.75_0.15_75)]",
  [CountyRiskLevel.high]:
    "border-[oklch(0.68_0.19_50/0.5)] hover:border-[oklch(0.68_0.19_50)]",
  [CountyRiskLevel.critical]:
    "border-[oklch(0.58_0.23_25/0.5)] hover:border-[oklch(0.58_0.23_25)]",
};

export function CountyCard({
  county,
  isSelected,
  onClick,
  index,
}: CountyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <button
        type="button"
        onClick={onClick}
        data-ocid={`county.item.${index + 1}`}
        className={`w-full text-left p-4 rounded-lg border transition-all duration-200 bg-card hover:bg-secondary/50 shadow-card cursor-pointer ${
          isSelected
            ? "border-primary ring-1 ring-primary"
            : `${riskBorderColor[county.riskLevel]}`
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
            <span className="font-semibold text-sm text-foreground truncate">
              {county.name}
            </span>
          </div>
        </div>
        <div className="mt-2">
          <RiskBadge level={county.riskLevel} size="sm" />
        </div>
        <p className="mt-2 text-xs text-muted-foreground line-clamp-1">
          {county.contributingFactors[0] ?? "Data available"}
        </p>
      </button>
    </motion.div>
  );
}
