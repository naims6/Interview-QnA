import Link from "next/link";
import { cn } from "@/lib/utils";

const FOOTER_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/about", label: "About" },
] as const;

interface FooterProps {
  maxWidthClass?: string;
  className?: string;
  variant?: "bar" | "minimal";
}

/**
 * Shared site footer displaying copyright and legal/info links with consistent spacing.
 */
export function Footer({
  maxWidthClass = "max-w-7xl",
  className,
  variant = "bar",
}: FooterProps) {
  const isBar = variant === "bar";

  return (
    <footer
      className={cn(
        "w-full",
        isBar
          ? "border-t border-border bg-card/40 py-5 sm:py-6"
          : "px-5 py-5 sm:px-10 sm:py-6",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center gap-2 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between",
          isBar && "px-4 sm:px-6",
          maxWidthClass
        )}
      >
        <p>&copy; 2026 Career Track. All rights reserved.</p>
        <nav aria-label="Footer navigation" className="flex items-center gap-4">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
