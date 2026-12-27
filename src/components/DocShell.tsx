"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageNav } from "./PageNav";
import { Sidebar } from "./Sidebar";
import { ThemeToggle } from "./ThemeToggle";

interface DocShellProps {
  children: ReactNode;
}

export function DocShell({ children }: DocShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-header-bg px-4 py-3 text-primary-foreground md:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="h-7 w-7 rounded text-primary-foreground hover:bg-header-hover hover:text-primary-foreground dark:hover:bg-header-hover cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </Button>
        <Link href="/" className="font-bold text-[15px]">
          Career Track
        </Link>
        <ThemeToggle variant="header" className="ml-auto" />
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area: full-height surface with centered reading column */}
      <div className="md:ml-[300px] min-h-screen bg-card flex justify-center">
        <main className="w-full max-w-[820px] min-h-screen px-6 py-8 md:px-12 md:py-10 flex flex-col justify-between">
          <div>
            <div className="mb-5">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="-ml-2 px-2 text-muted-foreground hover:text-foreground"
              >
                <Link href="/" aria-label="Back to Home">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </Button>
            </div>
            {children}
          </div>
          <PageNav />
        </main>
      </div>
    </div>
  );
}
