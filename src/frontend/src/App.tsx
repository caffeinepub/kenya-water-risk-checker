import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Droplets, ExternalLink, Shield } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AdminPage } from "./pages/AdminPage";
import { HomePage } from "./pages/HomePage";

type Route = "home" | "admin";

export default function App() {
  const [route, setRoute] = useState<Route>(() => {
    if (typeof window !== "undefined" && window.location.pathname === "/admin")
      return "admin";
    return "home";
  });

  const navigate = (r: Route) => {
    setRoute(r);
    window.history.pushState({}, "", r === "home" ? "/" : "/admin");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            onClick={() => navigate("home")}
            className="flex items-center gap-2.5 group"
            data-ocid="nav.link"
          >
            <div className="h-8 w-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
              <Droplets className="h-4 w-4 text-primary" />
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-foreground text-sm leading-tight">
                Kenya Water Risk
              </div>
              <div className="text-xs text-muted-foreground leading-tight">
                Checker
              </div>
            </div>
          </button>

          {/* Kenya flag stripe */}
          <div className="hidden md:flex items-center gap-0.5 h-4">
            <div className="w-8 h-full bg-[oklch(0.25_0.01_0)]" />
            <div className="w-8 h-full bg-[oklch(0.55_0.22_25)]" />
            <div className="w-8 h-full bg-[oklch(0.25_0.01_0)]" />
            <div className="w-8 h-full bg-[oklch(0.93_0.01_0)]" />
            <div className="w-8 h-full bg-[oklch(0.25_0.01_0)]" />
            <div className="w-8 h-full bg-[oklch(0.52_0.17_145)]" />
            <div className="w-8 h-full bg-[oklch(0.25_0.01_0)]" />
          </div>

          {/* Nav actions */}
          <div className="flex items-center gap-3">
            {route !== "admin" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("admin")}
                className="border-border bg-secondary/50 hover:bg-secondary text-foreground text-xs gap-1.5"
                data-ocid="admin.open_modal_button"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </Button>
            )}
            {route === "admin" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("home")}
                className="text-muted-foreground hover:text-foreground text-xs"
                data-ocid="nav.home.link"
              >
                ← Back to Map
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Page content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={route}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {route === "home" ? <HomePage /> : <AdminPage />}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-12">
        <div className="container max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-primary" />
            <span>Kenya Water Shortage Risk Checker</span>
          </div>
          <div className="flex items-center gap-1">
            © {new Date().getFullYear()}. Built with ❤ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline inline-flex items-center gap-0.5"
            >
              caffeine.ai <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
