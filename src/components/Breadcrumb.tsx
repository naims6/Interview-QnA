import Link from "next/link";
import { Home } from "lucide-react";

interface BreadcrumbProps {
  currentLabel: string;
  parent?: {
    label: string;
    href: string;
  };
  rightText?: string;
}

export function Breadcrumb({
  currentLabel,
  parent,
  rightText,
}: BreadcrumbProps) {
  return (
    <div className="flex items-center justify-between border-b border-[#e1e4e5] pb-3 mb-7 text-[14px]">
      <div className="flex items-center gap-2 text-[#404040]">
        <Link
          href="/"
          aria-label="Home"
          className="text-[#2980b9] hover:text-[#3091d1] flex items-center"
        >
          <Home className="w-4 h-4 fill-[#2980b9]" />
        </Link>
        <span className="text-[#b3b3b3]">/</span>
        {parent && (
          <>
            <Link
              href={parent.href}
              className="text-[#2980b9] hover:text-[#3091d1] hover:underline"
            >
              {parent.label}
            </Link>
            <span className="text-[#b3b3b3]">/</span>
          </>
        )}
        <span>{currentLabel}</span>
      </div>
      {rightText && (
        <span className="text-[#2980b9] text-[14px]">{rightText}</span>
      )}
    </div>
  );
}
