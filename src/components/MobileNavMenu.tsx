"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Squash as Hamburger } from "hamburger-react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { GITHUB_URL } from "@/components/GitHubLink";
import { cn } from "@/lib/utils";

interface MobileNavMenuProps {
  showAuthActions?: boolean;
  authVariant?: "home" | "app";
  className?: string;
}

/**
 * Responsive mobile navigation menu with an animated hamburger trigger.
 * Keeps secondary actions (auth links, theme, GitHub) neatly organized
 * on small viewports without crowding the top bar.
 */
export function MobileNavMenu({
  showAuthActions = false,
  authVariant = "home",
  className,
}: MobileNavMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div ref={containerRef} className={cn("relative sm:hidden", className)}>
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center overflow-hidden rounded-md text-foreground transition-colors hover:bg-accent/60 [&_.hamburger-react]:shrink-0",
          open && "bg-accent/60"
        )}
      >
        <Hamburger
          toggled={open}
          toggle={setOpen}
          size={18}
          duration={0.3}
          distance="sm"
          rounded
          label="Toggle navigation menu"
        />
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-64 origin-top-right rounded-xl border border-border bg-card p-2 text-card-foreground shadow-xl animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150"
        >
          {showAuthActions && (
            <>
              <div className="flex flex-col gap-1.5 p-1">
                {authVariant === "home" ? (
                  <>
                    <Button
                      asChild
                      size="sm"
                      className="w-full justify-center shadow-xs"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/register">Register</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full justify-center"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/login">Login</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      asChild
                      size="sm"
                      className="w-full justify-center shadow-xs"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/login">Sign in</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full justify-center"
                      onClick={() => setOpen(false)}
                    >
                      <Link href="/register">Create account</Link>
                    </Button>
                  </>
                )}
              </div>

              <div className="my-1.5 h-px bg-border" />
            </>
          )}

          <div className="flex flex-col gap-0.5">
            <button
              type="button"
              role="switch"
              aria-checked={resolvedTheme === "dark"}
              onClick={toggleTheme}
              className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span className="flex items-center gap-2.5">
                <Moon className="size-4 text-muted-foreground dark:hidden" />
                <Sun className="hidden size-4 text-muted-foreground dark:block" />
                <span>Appearance</span>
              </span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-border/70 bg-muted transition-colors duration-200 dark:border-primary/40 dark:bg-primary"
              >
                <span className="pointer-events-none block size-3.5 translate-x-0.5 rounded-full bg-background shadow-xs transition-transform duration-200 dark:translate-x-[18px]" />
              </span>
            </button>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="size-3.5 text-muted-foreground" />
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
