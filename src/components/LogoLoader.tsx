import Image from "next/image";
import { cn } from "@/lib/utils";

const LOADER_SIZES = {
  sm: 36,
  md: 52,
  lg: 68,
} as const;

interface LogoLoaderProps {
  size?: keyof typeof LOADER_SIZES;
  fullScreen?: boolean;
  className?: string;
}

/**
 * Minimal, brand-consistent loading indicator using only the Career Track logo.
 */
export function LogoLoader({
  size = "md",
  fullScreen = false,
  className,
}: LogoLoaderProps) {
  const dimension = LOADER_SIZES[size];

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center",
        fullScreen ? "min-h-dvh w-full bg-background" : "py-12",
        className
      )}
    >
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 -m-3 rounded-full bg-primary/10 blur-xl"
        />
        <Image
          src="/logo.png"
          alt="Career Track"
          width={dimension}
          height={dimension}
          priority
          className="logo-breathe relative rounded-xl shadow-xs"
        />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}
