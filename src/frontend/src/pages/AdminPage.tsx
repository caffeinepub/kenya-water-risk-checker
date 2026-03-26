import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQueryClient } from "@tanstack/react-query";
import { Edit2, Loader2, Lock, LogIn, Search, Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { type CountyData, CountyRiskLevel } from "../backend";
import { EditCountyModal } from "../components/EditCountyModal";
import { RiskBadge } from "../components/RiskBadge";
import { SAMPLE_COUNTIES } from "../data/counties";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetAllCounties, useIsCallerAdmin } from "../hooks/useQueries";

const ADMIN_SKELETON_KEYS = Array.from(
  { length: 5 },
  (_, i) => `admin-skeleton-${i}`,
);

export function AdminPage() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const { data: backendCounties, isLoading: countiesLoading } =
    useGetAllCounties();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const counties =
    backendCounties && backendCounties.length > 0
      ? backendCounties
      : SAMPLE_COUNTIES;

  const [editCounty, setEditCounty] = useState<CountyData | null>(null);
  const [search, setSearch] = useState("");

  const filteredCounties = counties.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    toast.success("Logged out successfully");
  };

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      if (error?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      } else {
        toast.error("Login failed. Please try again.");
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-10 max-w-md w-full text-center"
          data-ocid="admin.panel"
        >
          <Lock className="h-12 w-12 text-primary mx-auto mb-5" />
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Admin Access Required
          </h1>
          <p className="text-muted-foreground mb-8">
            Sign in with Internet Identity to manage county water risk data.
          </p>
          <Button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="admin.primary_button"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" /> Sign In
              </>
            )}
          </Button>
        </motion.div>
      </main>
    );
  }

  if (!adminLoading && !isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-10 max-w-md w-full text-center"
        >
          <Shield className="h-12 w-12 text-destructive mx-auto mb-5" />
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Access Denied
          </h1>
          <p className="text-muted-foreground mb-8">
            Your account does not have admin privileges.
          </p>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-border"
          >
            Sign Out
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="container max-w-6xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="h-5 w-5 text-primary" />
              <h1 className="font-display text-2xl font-bold text-foreground">
                Admin Dashboard
              </h1>
            </div>
            <p className="text-muted-foreground text-sm">
              Manage county water shortage risk data across Kenya
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-border hover:bg-destructive/10 hover:border-destructive hover:text-destructive"
            data-ocid="admin.secondary_button"
          >
            Sign Out
          </Button>
        </motion.div>

        {/* Risk summary cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { level: CountyRiskLevel.low, label: "Low" },
            { level: CountyRiskLevel.medium, label: "Medium" },
            { level: CountyRiskLevel.high, label: "High" },
            { level: CountyRiskLevel.critical, label: "Critical" },
          ].map(({ level, label }) => {
            const count = counties.filter((c) => c.riskLevel === level).length;
            return (
              <div
                key={level}
                className="glass-card rounded-lg p-4 text-center"
              >
                <div
                  className={`text-3xl font-display font-bold text-risk-${level}`}
                >
                  {count}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {label} Risk Counties
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl overflow-hidden"
          data-ocid="admin.table"
        >
          <div className="p-4 border-b border-border flex items-center gap-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search counties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-0 bg-transparent focus-visible:ring-0 p-0 h-auto text-sm placeholder:text-muted-foreground"
              data-ocid="admin.search_input"
            />
          </div>

          {countiesLoading || adminLoading ? (
            <div className="p-6 space-y-3" data-ocid="admin.loading_state">
              {ADMIN_SKELETON_KEYS.map((key) => (
                <Skeleton key={key} className="h-12 rounded bg-secondary/50" />
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">
                    #
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    County
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium">
                    Risk Level
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium hidden md:table-cell">
                    Factors
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium hidden md:table-cell">
                    Tips
                  </TableHead>
                  <TableHead className="text-muted-foreground font-medium text-right">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCounties.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="admin.empty_state"
                    >
                      No counties found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCounties.map((county, i) => (
                    <TableRow
                      key={county.name}
                      className="border-border hover:bg-secondary/30 transition-colors"
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell className="text-muted-foreground text-sm w-10">
                        {i + 1}
                      </TableCell>
                      <TableCell className="font-medium text-foreground">
                        {county.name}
                      </TableCell>
                      <TableCell>
                        <RiskBadge level={county.riskLevel} size="sm" />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground hidden md:table-cell">
                        {county.contributingFactors.length}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground hidden md:table-cell">
                        {county.conservationTips.length}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditCounty(county)}
                          className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                          data-ocid={`admin.edit_button.${i + 1}`}
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </motion.div>
      </div>

      <EditCountyModal
        county={editCounty}
        onClose={() => setEditCounty(null)}
      />
    </main>
  );
}
