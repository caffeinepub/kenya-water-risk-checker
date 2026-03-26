import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, Droplets, Filter, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { type CountyData, CountyRiskLevel } from "../backend";
import { CountyCard } from "../components/CountyCard";
import { CountyDetailPanel } from "../components/CountyDetailPanel";
import { RiskBadge } from "../components/RiskBadge";
import { SAMPLE_COUNTIES } from "../data/counties";
import { useGetAllCounties } from "../hooks/useQueries";

const RISK_FILTERS = [
  { label: "All", value: null },
  { label: "Low", value: CountyRiskLevel.low },
  { label: "Medium", value: CountyRiskLevel.medium },
  { label: "High", value: CountyRiskLevel.high },
  { label: "Critical", value: CountyRiskLevel.critical },
];

const SKELETON_KEYS = Array.from({ length: 12 }, (_, i) => `skeleton-${i}`);

export function HomePage() {
  const [selectedCounty, setSelectedCounty] = useState<CountyData | null>(null);
  const [riskFilter, setRiskFilter] = useState<CountyRiskLevel | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: backendCounties, isLoading } = useGetAllCounties();

  const counties = useMemo(() => {
    if (backendCounties && backendCounties.length > 0) return backendCounties;
    return SAMPLE_COUNTIES;
  }, [backendCounties]);

  const filteredCounties = useMemo(() => {
    let result = counties;
    if (riskFilter) result = result.filter((c) => c.riskLevel === riskFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((c) => c.name.toLowerCase().includes(q));
    }
    return result;
  }, [counties, riskFilter, searchQuery]);

  const handleSelectCounty = (name: string) => {
    const county = counties.find((c) => c.name === name) ?? null;
    setSelectedCounty(county);
    setSearchOpen(false);
  };

  const riskCounts = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0, critical: 0 };
    for (const c of counties) {
      counts[c.riskLevel]++;
    }
    return counts;
  }, [counties]);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Cpath d='M200 20 L380 380 L20 380 Z' fill='%23008000' opacity='0.3'/%3E%3Ccircle cx='200' cy='200' r='120' fill='none' stroke='%23CC0000' stroke-width='2'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

        <div className="relative container max-w-5xl mx-auto px-4 pt-16 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-xs text-primary font-medium mb-6">
              <Droplets className="h-3.5 w-3.5" />
              Real-time Water Risk Assessment · Kenya
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Kenya Water
              <span className="block text-primary">Shortage Risk Checker</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Monitor water shortage risk levels across all 47 counties. Access
              contributing factors and conservation strategies to protect
              Kenya's water resources.
            </p>

            {/* County search */}
            <div className="max-w-md mx-auto">
              <Popover open={searchOpen} onOpenChange={setSearchOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    aria-expanded={searchOpen}
                    className="w-full justify-between bg-secondary/80 border-border hover:bg-secondary text-foreground h-12 px-4"
                    data-ocid="county.search_input"
                  >
                    <span className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-muted-foreground" />
                      {selectedCounty
                        ? selectedCounty.name
                        : "Search for a county..."}
                    </span>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[var(--radix-popover-trigger-width)] p-0 bg-card border-border"
                  data-ocid="county.popover"
                >
                  <Command className="bg-transparent">
                    <CommandInput
                      placeholder="Type a county name..."
                      className="border-border"
                    />
                    <CommandList>
                      <CommandEmpty>No county found.</CommandEmpty>
                      <CommandGroup>
                        {counties.map((county) => (
                          <CommandItem
                            key={county.name}
                            value={county.name}
                            onSelect={handleSelectCounty}
                            className="flex items-center justify-between cursor-pointer"
                          >
                            <span>{county.name}</span>
                            <RiskBadge level={county.riskLevel} size="sm" />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          </motion.div>

          {/* Risk summary stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
          >
            {[
              {
                level: CountyRiskLevel.low,
                count: riskCounts.low,
                label: "Low Risk",
              },
              {
                level: CountyRiskLevel.medium,
                count: riskCounts.medium,
                label: "Medium Risk",
              },
              {
                level: CountyRiskLevel.high,
                count: riskCounts.high,
                label: "High Risk",
              },
              {
                level: CountyRiskLevel.critical,
                count: riskCounts.critical,
                label: "Critical",
              },
            ].map(({ level, count, label }) => (
              <button
                type="button"
                key={level}
                onClick={() =>
                  setRiskFilter(riskFilter === level ? null : level)
                }
                className={`glass-card rounded-lg p-3 text-center cursor-pointer transition-all duration-200 ${
                  riskFilter === level
                    ? "ring-1 ring-primary"
                    : "hover:bg-secondary/50"
                }`}
                data-ocid={`${level}.tab`}
              >
                <div
                  className={`text-2xl font-display font-bold text-risk-${level}`}
                >
                  {count}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {label}
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="container max-w-7xl mx-auto px-4 pb-16">
        <div
          className={`grid gap-8 ${selectedCounty ? "lg:grid-cols-[1fr_380px]" : "grid-cols-1"}`}
        >
          <div>
            {/* Filters and search */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-sm text-muted-foreground">Filter:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {RISK_FILTERS.map((f) => (
                  <Button
                    key={String(f.value)}
                    variant={riskFilter === f.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setRiskFilter(f.value)}
                    className={`text-xs ${
                      riskFilter === f.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 border-border hover:bg-secondary"
                    }`}
                    data-ocid={`filter.${f.label.toLowerCase()}.tab`}
                  >
                    {f.label}
                    {f.value && (
                      <span className="ml-1 text-xs opacity-70">
                        (
                        {f.value === CountyRiskLevel.low
                          ? riskCounts.low
                          : f.value === CountyRiskLevel.medium
                            ? riskCounts.medium
                            : f.value === CountyRiskLevel.high
                              ? riskCounts.high
                              : riskCounts.critical}
                        )
                      </span>
                    )}
                  </Button>
                ))}
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Filter counties..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-8 bg-secondary/50 border-border text-sm"
                    data-ocid="county.input"
                  />
                </div>
              </div>
            </div>

            {/* County grid */}
            {isLoading ? (
              <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
                data-ocid="counties.loading_state"
              >
                {SKELETON_KEYS.map((key) => (
                  <Skeleton
                    key={key}
                    className="h-24 rounded-lg bg-secondary/50"
                  />
                ))}
              </div>
            ) : filteredCounties.length === 0 ? (
              <div
                className="text-center py-16 text-muted-foreground"
                data-ocid="counties.empty_state"
              >
                <Droplets className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No counties match your filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredCounties.map((county, i) => (
                  <CountyCard
                    key={county.name}
                    county={county}
                    isSelected={selectedCounty?.name === county.name}
                    onClick={() =>
                      setSelectedCounty(
                        selectedCounty?.name === county.name ? null : county,
                      )
                    }
                    index={i}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Detail Panel */}
          <div className="lg:sticky lg:top-24 self-start">
            <CountyDetailPanel
              county={selectedCounty}
              onClose={() => setSelectedCounty(null)}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
