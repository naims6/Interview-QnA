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
    <div className="flex items-center justify-between border-b border-[#e1e4e5] pb-3 mb-7 text-[14px]">
      <div className="flex items-center flex-wrap gap-2 text-[#404040]">
        <Link
          href="/"
          aria-label="Home"
          className="text-[#2980b9] hover:text-[#3091d1] flex items-center"
        >
          <Home className="w-4 h-4 fill-[#2980b9]" />
        </Link>
        <span className="text-[#b3b3b3]">/</span>
        {parents?.map((parent) => (
          <span key={parent.href} className="inline-flex items-center gap-2">
            <Link
              href={parent.href}
              className="text-[#2980b9] hover:text-[#3091d1] hover:underline"
            >
              {parent.label}
            </Link>
            <span className="text-[#b3b3b3]">/</span>
          </span>
        ))}
        <span>{currentLabel}</span>
      </div>
      {rightText && (
        <span className="text-[#2980b9] text-[14px] shrink-0">{rightText}</span>
      )}
    </div>
  );
}
