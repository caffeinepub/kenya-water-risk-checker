import { Badge } from "@/components/ui/badge";
import { CountyRiskLevel } from "../backend";

interface RiskBadgeProps {
  level: CountyRiskLevel;
  size?: "sm" | "md" | "lg";
}

const RISK_CONFIG = {
  [CountyRiskLevel.low]: {
    label: "Low Risk",
    className: "bg-risk-low text-risk-low border border-current",
  },
  [CountyRiskLevel.medium]: {
    label: "Medium Risk",
    className: "bg-risk-medium text-risk-medium border border-current",
  },
  [CountyRiskLevel.high]: {
    label: "High Risk",
    className: "bg-risk-high text-risk-high border border-current",
  },
  [CountyRiskLevel.critical]: {
    label: "Critical Risk",
    className: "bg-risk-critical text-risk-critical border border-current",
  },
};

export function RiskBadge({ level, size = "md" }: RiskBadgeProps) {
  const config = RISK_CONFIG[level];
  const sizeClass =
    size === "lg" ? "text-sm px-3 py-1" : size === "sm" ? "text-xs" : "text-xs";
  return (
    <Badge
      variant="outline"
      className={`${config.className} ${sizeClass} font-semibold uppercase tracking-wide`}
    >
      {config.label}
    </Badge>
  );
}

export function getRiskDotColor(level: CountyRiskLevel): string {
  const colors = {
    [CountyRiskLevel.low]: "bg-[oklch(0.52_0.17_145)]",
    [CountyRiskLevel.medium]: "bg-[oklch(0.75_0.15_75)]",
    [CountyRiskLevel.high]: "bg-[oklch(0.68_0.19_50)]",
    [CountyRiskLevel.critical]: "bg-[oklch(0.58_0.23_25)]",
  };
  return colors[level];
}
