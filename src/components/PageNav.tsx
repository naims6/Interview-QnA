"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPrevNextForPath } from "@/data";

export function PageNav() {
  const pathname = usePathname();
  const { prev, next } = getPrevNextForPath(pathname);

  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Page navigation"
      className="mt-14 pt-6 border-t border-[#e1e4e5] flex items-center justify-between gap-4"
    >
      <div>
        {prev && (
          <Link
            href={prev.href}
            className="inline-flex items-center gap-2 rounded-[3px] border border-[#d6d9db] bg-[#f3f6f6] px-4 py-2 text-[14px] text-[#404040] hover:bg-[#e5e8ea] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#666]" />
            <span className="font-bold">Previous</span>
            <span className="hidden sm:inline text-[#666]">
              · {prev.label}
            </span>
          </Link>
        )}
      </div>

      <div>
        {next && (
          <Link
            href={next.href}
            className="inline-flex items-center gap-2 rounded-[3px] border border-[#d6d9db] bg-[#f3f6f6] px-4 py-2 text-[14px] text-[#404040] hover:bg-[#e5e8ea] transition-colors"
          >
            <span className="hidden sm:inline text-[#666]">
              {next.label} ·
            </span>
            <span className="font-bold">Next</span>
            <ArrowRight className="w-4 h-4 text-[#666]" />
          </Link>
        )}
      </div>
    </nav>
  );
}
