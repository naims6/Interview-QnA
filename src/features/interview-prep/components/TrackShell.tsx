"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { PageNav } from "./PageNav";
import { Sidebar } from "./Sidebar";

interface TrackShellProps {
  children: ReactNode;
}

export function TrackShell({ children }: TrackShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AppHeader
        maxWidthClass="max-w-[1440px]"
        sticky
        leadingSlot={
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => setMobileOpen(true)}
            aria-label="Open topics menu"
            className="bg-background text-foreground md:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </Button>
        }
      />

      <div className="relative flex w-full flex-1">
        {!desktopCollapsed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-card md:block"
          />
        )}
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1">
          <Sidebar
            isOpen={mobileOpen}
            isCollapsed={desktopCollapsed}
            onToggleCollapse={() => setDesktopCollapsed((prev) => !prev)}
            onExpand={() => setDesktopCollapsed(false)}
            onClose={() => setMobileOpen(false)}
          />

          <main className="relative flex min-w-0 flex-1 flex-col bg-background px-3 py-5 sm:px-8 sm:py-10">
            <div className="mx-auto flex w-full max-w-[780px] flex-1 flex-col justify-between has-[[data-qna-layout]]:xl:max-w-[1060px]">
              <div>{children}</div>
              <div className="w-full max-w-[780px]">
                <PageNav />
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer maxWidthClass="max-w-[1440px]" className="border-t border-border bg-card/40" />
    </div>
  );
}
