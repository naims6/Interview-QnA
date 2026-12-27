"use client";

import Link from "next/link";
import { ArrowLeft, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/context/AuthContext";

import { cn } from "@/lib/utils";

interface StoriesHeaderProps {
  backHref?: string;
  backLabel?: string;
  maxWidthClass?: string;
}

export function StoriesHeader({
  backHref = "/",
  backLabel = "Portal",
  maxWidthClass = "max-w-5xl",
}: StoriesHeaderProps) {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  return (
    <header className="border-b border-border bg-card/60">
      <div
        className={cn(
          "mx-auto flex w-full items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6",
          maxWidthClass
        )}
      >
        <Button
          asChild
          variant="outline"
          size="sm"
          className="shrink-0 gap-1.5 bg-background px-2.5 text-foreground"
        >
          <Link href={backHref} aria-label={`Back to ${backLabel}`}>
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>
        </Button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          {!isLoading && isAuthenticated && user ? (
            <div className="flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 sm:gap-2 sm:px-3 sm:py-1.5">
              <span className="hidden max-w-[120px] truncate text-xs font-medium text-foreground sm:inline">
                {user.name}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={logout}
                aria-label="Sign out"
                title={`Sign out (${user.name})`}
                className="cursor-pointer text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          ) : (
            !isLoading && (
              <Button asChild size="sm" variant="outline" className="bg-background">
                <Link href="/login">Sign in</Link>
              </Button>
            )
          )}
        </div>
      </div>
    </header>
  );
}
