import Link from "next/link";
import { Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  currentLabel: string;
  parents?: BreadcrumbItem[];
  rightText?: string;
}

export function Breadcrumb({
  currentLabel,
  parents,
  rightText,
}: BreadcrumbProps) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-3 mb-7 text-[14px]">
      <div className="flex items-center flex-wrap gap-2 text-foreground">
        <Link
          href="/"
          aria-label="Home"
          className="text-primary hover:text-primary-hover flex items-center"
        >
          <Home className="w-4 h-4 fill-primary" />
        </Link>
        <span className="text-breadcrumb-separator">/</span>
        {parents?.map((parent) => (
          <span key={parent.href} className="inline-flex items-center gap-2">
            <Link
              href={parent.href}
              className="text-primary hover:text-primary-hover hover:underline"
            >
              {parent.label}
            </Link>
            <span className="text-breadcrumb-separator">/</span>
          </span>
        ))}
        <span>{currentLabel}</span>
      </div>
      {rightText && (
        <span className="text-primary text-[14px] shrink-0">{rightText}</span>
      )}
    </div>
  );
}
