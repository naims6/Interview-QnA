"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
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
        maxWidthClass="max-w-full"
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

      <div className="flex w-full flex-1">
        <Sidebar
          isOpen={mobileOpen}
          isCollapsed={desktopCollapsed}
          onToggleCollapse={() => setDesktopCollapsed((prev) => !prev)}
          onExpand={() => setDesktopCollapsed(false)}
          onClose={() => setMobileOpen(false)}
        />

        <main className="flex min-w-0 flex-1 flex-col justify-between px-3 py-5 sm:px-8 sm:py-10">
          <div className="mx-auto w-full max-w-[780px] has-[[data-qna-layout]]:xl:max-w-[1060px]">
            {children}
          </div>
          <div className="mx-auto w-full max-w-[780px]">
            <PageNav />
          </div>
        </main>
      </div>
    </div>
  );
}
