import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle, Calendar, Droplets, Leaf, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type CountyData, CountyRiskLevel } from "../backend";
import { RiskBadge } from "./RiskBadge";

interface CountyDetailPanelProps {
  county: CountyData | null;
  onClose: () => void;
}

const riskGradients = {
  [CountyRiskLevel.low]: "from-[oklch(0.52_0.17_145/0.2)] to-transparent",
  [CountyRiskLevel.medium]: "from-[oklch(0.75_0.15_75/0.2)] to-transparent",
  [CountyRiskLevel.high]: "from-[oklch(0.68_0.19_50/0.2)] to-transparent",
  [CountyRiskLevel.critical]: "from-[oklch(0.58_0.23_25/0.2)] to-transparent",
};

function formatDate(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  if (ms <= 0 || Number.isNaN(ms)) return "N/A";
  return new Date(ms).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function CountyDetailPanel({ county, onClose }: CountyDetailPanelProps) {
  return (
    <AnimatePresence>
      {county && (
        <motion.div
          key={county.name}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass-card rounded-xl overflow-hidden"
          data-ocid="county.panel"
        >
          {/* Header gradient */}
          <div
            className={`h-2 bg-gradient-to-r ${riskGradients[county.riskLevel]} opacity-80`}
          />

          <ScrollArea className="h-[600px] lg:h-[700px]">
            <div className="p-6">
              {/* Title row */}
              <div className="flex items-start justify-between gap-3 mb-1">
                <div>
                  <div className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    <h2 className="text-xl font-display font-bold text-foreground">
                      {county.name} County
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Water Shortage Risk Assessment
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="shrink-0 -mt-1 -mr-2"
                  data-ocid="county.close_button"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {/* Risk badge */}
              <div className="mt-4 mb-5">
                <RiskBadge level={county.riskLevel} size="lg" />
              </div>

              <Separator className="mb-5" />

              {/* Contributing Factors */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-risk-high" />
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Contributing Factors
                  </h3>
                </div>
                {county.contributingFactors.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No data available.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {county.contributingFactors.map((factor) => (
                      <li
                        key={factor}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-destructive/70 shrink-0" />
                        {factor}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <Separator className="mb-5" />

              {/* Conservation Tips */}
              <section className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Leaf className="h-4 w-4 text-accent" />
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Conservation Tips
                  </h3>
                </div>
                {county.conservationTips.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No tips available.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {county.conservationTips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <Separator className="mb-4" />

              {/* Last updated */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>Last updated: {formatDate(county.lastUpdated)}</span>
              </div>
            </div>
          </ScrollArea>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
