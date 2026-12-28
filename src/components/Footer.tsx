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
}

/**
 * Shared site footer displaying copyright and legal/info links with consistent spacing.
 */
export function Footer({
  maxWidthClass = "max-w-4xl",
  className,
}: FooterProps) {
  return (
    <footer className={cn("w-full px-5 py-5 sm:px-10 sm:py-6", className)}>
      <div
        className={cn(
          "mx-auto flex w-full flex-col items-center gap-2 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between",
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
