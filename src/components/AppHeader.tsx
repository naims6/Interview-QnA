"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { GitHubLink } from "@/components/GitHubLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UserMenu } from "@/features/auth/components/UserMenu";
import { useAuth } from "@/features/auth/context/AuthContext";
import { cn } from "@/lib/utils";

interface AppHeaderProps {
  maxWidthClass?: string;
  leadingSlot?: ReactNode;
  sticky?: boolean;
}

export function AppHeader({
  maxWidthClass = "max-w-7xl",
  leadingSlot,
  sticky = false,
}: AppHeaderProps) {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  return (
    <header
      className={cn(
        "border-b border-border bg-card/80 backdrop-blur-xs",
        sticky && "sticky top-0 z-30"
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6",
          maxWidthClass
        )}
      >
        <div className="flex items-center gap-2.5">
          {leadingSlot}
          <BrandLogo />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <GitHubLink />
          <ThemeToggle />

          {!isLoading && isAuthenticated && user ? (
            <UserMenu user={user} onLogout={logout} />
          ) : (
            !isLoading && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="bg-background"
              >
                <Link href="/login">Sign in</Link>
              </Button>
            )
          )}
        </div>
      </div>
    </header>
  );
}
