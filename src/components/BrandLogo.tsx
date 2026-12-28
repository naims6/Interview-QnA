import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  size?: number;
  showText?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Reusable Career Track brand logo linking back to the home page.
 */
export function BrandLogo({
  href = "/",
  size = 28,
  showText = true,
  priority = false,
  className,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label="Career Track home"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 font-serif text-base font-bold tracking-tight text-foreground transition-opacity hover:opacity-80 sm:text-lg",
        className
      )}
    >
      <Image
        src="/logo.png"
        alt="Career Track"
        width={size}
        height={size}
        className="shrink-0 rounded-md"
        priority={priority}
      />
      {showText && <span>Career Track</span>}
    </Link>
  );
}
