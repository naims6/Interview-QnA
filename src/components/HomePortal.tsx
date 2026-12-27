"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpenText,
  Bot,
  BriefcaseBusiness,
  Compass,
  Lock,
  LogOut,
  MessageSquareCode,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/context/AuthContext";

interface FeatureItem {
  id: string;
  index: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  requiresAuth?: boolean;
}

const FEATURES: FeatureItem[] = [
  {
    id: "roadmap",
    index: "01",
    title: "Roadmap",
    icon: Compass,
  },
  {
    id: "story-behind-tech",
    index: "02",
    title: "Story Behind Tech",
    icon: BookOpenText,
    href: "/stories",
  },
  {
    id: "interview-question",
    index: "03",
    title: "Interview Question",
    icon: MessageSquareCode,
    href: "/fullstack",
  },
  {
    id: "mock-interview",
    index: "04",
    title: "Mock Interview with AI",
    icon: Bot,
    requiresAuth: true,
  },
  {
    id: "job-tracker",
    index: "05",
    title: "Job Application Tracker",
    icon: BriefcaseBusiness,
    href: "/job-tracker",
    requiresAuth: true,
  },
];

export function HomePortal() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const [devModalFeature, setDevModalFeature] = useState<FeatureItem | null>(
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

  const handleFeatureClick = (feature: FeatureItem) => {
    if (feature.requiresAuth && !isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }

    if (feature.href) {
      router.push(feature.href);
      return;
    }

    setDevModalFeature(feature);
  };

  return (
    <div className="flex min-h-dvh md:h-dvh md:overflow-hidden flex-col justify-between bg-background text-foreground px-5 py-5 sm:px-10 sm:py-6">
      {/* Minimal Top Bar */}
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        <span className="font-serif text-base font-bold tracking-tight text-foreground sm:text-lg">
          Career Track
        </span>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {!isLoading && isAuthenticated && user ? (
            <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5">
              <span className="max-w-[140px] truncate text-xs font-medium text-foreground">
                {user.name}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
                className="text-muted-foreground hover:text-foreground cursor-pointer"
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
                className="cursor-pointer"
              >
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm" className="cursor-pointer">
                <Link href="/register">Register</Link>
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Centerpiece */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-4">
        <h1 className="mb-6 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Pick your workspace
        </h1>

        <nav aria-label="Workspace features" className="flex flex-col gap-2.5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isLocked = Boolean(feature.requiresAuth && !isAuthenticated);

            return (
              <Button
                key={feature.id}
                type="button"
                variant="outline"
                onClick={() => handleFeatureClick(feature)}
                className="group h-auto w-full justify-between rounded-lg border-border bg-card px-4 py-3.5 text-left font-normal shadow-none transition-all duration-150 hover:border-foreground/25 hover:bg-accent/50 cursor-pointer sm:px-5 sm:py-4"
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-mono text-xs text-muted-foreground">
                    {feature.index}
                  </span>
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                  <span className="text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
                    {feature.title}
                  </span>
                </div>

                {isLocked ? (
                  <Lock
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70"
                    aria-label="Login required"
                  />
                ) : (
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-1 group-hover:text-foreground" />
                )}
              </Button>
            );
          })}
        </nav>
      </main>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-4xl text-center text-xs text-muted-foreground">
        &copy; 2026 Career Track. All rights reserved.
      </footer>

      {/* Development Mode Modal */}
      {devModalFeature && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4"
          onClick={() => setDevModalFeature(null)}
        >
          <div
            className="w-full max-w-sm rounded-lg border border-border bg-card p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="dev-modal-title"
                className="font-serif text-lg font-bold text-foreground"
              >
                {devModalFeature.title}
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={() => setDevModalFeature(null)}
                aria-label="Close modal"
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              The feature is in development mode.
            </p>

            <div className="mt-5 flex justify-end">
              <Button
                type="button"
                size="sm"
                onClick={() => setDevModalFeature(null)}
                className="cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
