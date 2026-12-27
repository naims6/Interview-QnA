"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenText,
  Bot,
  BriefcaseBusiness,
  Compass,
  MessageSquareCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AmbientFluidCanvas } from "@/components/home/AmbientFluidCanvas";
import {
  WorkspaceCard,
  type WorkspaceFeatureItem,
} from "@/components/home/WorkspaceCard";
import { UserMenu } from "@/features/auth/components/UserMenu";
import { useAuth } from "@/features/auth/context/AuthContext";

const FEATURES: WorkspaceFeatureItem[] = [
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
  const [devModalFeature, setDevModalFeature] =
    useState<WorkspaceFeatureItem | null>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const handleFeatureClick = (feature: WorkspaceFeatureItem) => {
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
    <div className="relative flex min-h-dvh flex-col justify-between overflow-x-hidden text-foreground">
      <AmbientFluidCanvas isFocused={isCardHovered} />

      <div className="relative z-10 flex min-h-dvh flex-col justify-between px-5 py-5 sm:px-10 sm:py-6">
        {/* Minimal Top Bar */}
        <header className="home-fade-up mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
          <Link
            href="/"
            className="font-serif text-base font-bold tracking-tight text-foreground transition-opacity hover:opacity-80 sm:text-lg"
          >
            Career Track
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            {!isLoading && isAuthenticated && user ? (
              <UserMenu user={user} onLogout={logout} />
            ) : (
              <div className="flex items-center gap-1.5">
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="cursor-pointer backdrop-blur-sm"
                >
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="sm" className="cursor-pointer shadow-sm">
                  <Link href="/register">Register</Link>
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Centerpiece */}
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-8">
          <div
            className="home-fade-up mb-6 space-y-1.5"
            style={{ animationDelay: "70ms" }}
          >
            <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pick your workspace
            </h1>
            <p className="text-sm text-muted-foreground">
              Focused tools for technical prep, system stories, and job search.
            </p>
          </div>

          <nav aria-label="Workspace features" className="flex flex-col gap-2.5">
            {FEATURES.map((feature, index) => (
              <WorkspaceCard
                key={feature.id}
                feature={feature}
                isLocked={Boolean(feature.requiresAuth && !isAuthenticated)}
                animationIndex={index}
                onSelect={handleFeatureClick}
                onHoverChange={setIsCardHovered}
              />
            ))}
          </nav>
        </main>

        {/* Footer */}
        <div
          className="home-fade-up"
          style={{ animationDelay: "420ms" }}
        >
          <Footer />
        </div>
      </div>

      {/* Development Mode Dialog */}
      <Dialog
        open={Boolean(devModalFeature)}
        onOpenChange={(open) => {
          if (!open) setDevModalFeature(null);
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{devModalFeature?.title}</DialogTitle>
            <DialogDescription>
              This workspace is currently in development and will be available
              soon.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              size="sm"
              onClick={() => setDevModalFeature(null)}
              className="cursor-pointer"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
