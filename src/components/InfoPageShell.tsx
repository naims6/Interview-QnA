import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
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
