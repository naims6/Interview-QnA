import type { ReactNode } from "react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";

interface PageShellProps {
  children: ReactNode;
  maxWidthClass?: string;
  contentMaxWidthClass?: string;
  leadingSlot?: ReactNode;
  stickyHeader?: boolean;
  hideFooter?: boolean;
  mainClassName?: string;
  className?: string;
}

/**
 * Shared feature page shell that keeps AppHeader, main content, and Footer
 * aligned to the same horizontal container width and gutter padding.
 */
export function PageShell({
  children,
  maxWidthClass = "max-w-7xl",
  contentMaxWidthClass,
  leadingSlot,
  stickyHeader = true,
  hideFooter = false,
  mainClassName,
  className,
}: PageShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col overflow-x-hidden bg-background text-foreground",
        className
      )}
    >
      <AppHeader
        maxWidthClass={maxWidthClass}
        leadingSlot={leadingSlot}
        sticky={stickyHeader}
      />

      <main
        className={cn(
          "mx-auto flex w-full flex-1 flex-col px-4 py-8 sm:px-6 sm:py-10",
          maxWidthClass,
          mainClassName
        )}
      >
        {contentMaxWidthClass ? (
          <div className={cn("mx-auto w-full", contentMaxWidthClass)}>
            {children}
          </div>
        ) : (
          children
        )}
      </main>

      {!hideFooter && <Footer maxWidthClass={maxWidthClass} />}
    </div>
  );
}
