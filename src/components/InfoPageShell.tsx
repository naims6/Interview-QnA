import type { ReactNode } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

interface InfoPageShellProps {
  title: string;
  children: ReactNode;
}

/**
 * Minimal page shell for static informational pages (Privacy Policy, Terms, About).
 */
export function InfoPageShell({ title, children }: InfoPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-6 py-8 md:px-12 md:py-10">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <BrandLogo />
        <ThemeToggle />
      </header>

      <main className="mx-auto my-12 w-full max-w-2xl flex-1">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
