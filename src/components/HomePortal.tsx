"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpenText,
  Bot,
  BriefcaseBusiness,
  Compass,
  Lock,
  LogOut,
  MessageSquareCode,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface FeatureTile {
  id: string;
  title: string;
  tag: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  requiresAuth?: boolean;
  accentClass: string;
  spanClass: string;
}

const FEATURE_TILES: FeatureTile[] = [
  {
    id: "interview-question",
    title: "Interview Question",
    tag: "Live",
    icon: MessageSquareCode,
    href: "/fullstack",
    accentClass:
      "border-primary/40 bg-gradient-to-br from-primary/15 via-card to-card hover:border-primary hover:shadow-primary/15",
    spanClass: "md:col-span-3",
  },
  {
    id: "mock-interview",
    title: "Mock Interview with AI",
    tag: "Protected",
    icon: Bot,
    requiresAuth: true,
    accentClass:
      "border-border bg-gradient-to-br from-violet-500/10 via-card to-card hover:border-violet-500/50 hover:shadow-violet-500/10",
    spanClass: "md:col-span-3",
  },
  {
    id: "roadmap",
    title: "Roadmap",
    tag: "Preview",
    icon: Compass,
    accentClass:
      "border-border bg-gradient-to-br from-amber-500/10 via-card to-card hover:border-amber-500/50 hover:shadow-amber-500/10",
    spanClass: "md:col-span-2",
  },
  {
    id: "story-behind-tech",
    title: "Story Behind Tech",
    tag: "Preview",
    icon: BookOpenText,
    accentClass:
      "border-border bg-gradient-to-br from-emerald-500/10 via-card to-card hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    spanClass: "md:col-span-2",
  },
  {
    id: "job-tracker",
    title: "Job Application Tracker",
    tag: "Protected",
    icon: BriefcaseBusiness,
    requiresAuth: true,
    accentClass:
      "border-border bg-gradient-to-br from-cyan-500/10 via-card to-card hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    spanClass: "md:col-span-2",
  },
];

export function HomePortal() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [devModalFeature, setDevModalFeature] = useState<FeatureTile | null>(
    null
  );

  useEffect(() => {
    if (!devModalFeature) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDevModalFeature(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [devModalFeature]);

  const handleTileClick = (tile: FeatureTile) => {
    if (tile.href) {
      router.push(tile.href);
      return;
    }

    if (tile.requiresAuth && !isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }

    setDevModalFeature(tile);
  };

  return (
    <div className="relative flex min-h-dvh md:h-dvh md:overflow-hidden flex-col justify-between bg-background text-foreground px-4 py-5 sm:px-8 sm:py-6">
      {/* Ambient dot-matrix + glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-35 dark:opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[110px]"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-serif text-base font-bold tracking-tight sm:text-lg">
            Interview QnA
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {!isLoading && isAuthenticated && user ? (
            <div className="flex items-center gap-2 rounded-full border border-border bg-card/85 py-1 pl-3 pr-1.5 backdrop-blur">
              <span className="text-xs font-semibold text-foreground max-w-[120px] truncate">
                {user.name}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
                className="rounded-full cursor-pointer text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="rounded-full cursor-pointer"
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="rounded-full cursor-pointer"
              >
                <Link href="/register">Register</Link>
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Centerpiece: 5 Interactive Feature Buttons */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center py-4">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-4xl">
            Pick your workspace
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            1 live · 4 in dev
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-6 md:gap-4">
          {FEATURE_TILES.map((tile) => {
            const Icon = tile.icon;
            const isLocked = Boolean(tile.requiresAuth && !isAuthenticated);
            const isLive = Boolean(tile.href);

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleTileClick(tile)}
                className={cn(
                  "group relative flex min-h-[126px] md:min-h-[168px] flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left shadow-sm backdrop-blur transition-all duration-200 cursor-pointer",
                  "hover:-translate-y-1 hover:shadow-xl active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  tile.accentClass,
                  tile.spanClass
                )}
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105",
                      isLive
                        ? "border-primary/30 bg-primary text-primary-foreground"
                        : "border-border bg-background/80 text-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
                      isLive
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : isLocked
                          ? "bg-muted text-muted-foreground"
                          : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {isLocked && <Lock className="h-3 w-3" />}
                    {isLive
                      ? "Active"
                      : isLocked
                        ? "Login Required"
                        : tile.tag}
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-2">
                  <span className="font-serif text-lg font-bold tracking-tight text-foreground sm:text-xl">
                    {tile.title}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between text-xs text-muted-foreground">
        <span>
          {isAuthenticated
            ? "Authenticated session active"
            : "Sign in to unlock AI & Tracker"}
        </span>
        <span>Interview QnA</span>
      </footer>

      {/* Development Mode Modal */}
      {devModalFeature && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-xs"
          onClick={() => setDevModalFeature(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Wrench className="h-5 w-5" />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => setDevModalFeature(null)}
                aria-label="Close modal"
                className="rounded-full cursor-pointer"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <h2
              id="dev-modal-title"
              className="font-serif text-lg font-bold text-foreground"
            >
              {devModalFeature.title}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              The feature is in development mode.
            </p>

            <div className="mt-5 flex justify-end">
              <Button
                type="button"
                size="sm"
                onClick={() => setDevModalFeature(null)}
                className="cursor-pointer"
              >
                Got it
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
