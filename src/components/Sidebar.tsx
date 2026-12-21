"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { TECH_TOPICS } from "@/data/questions";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredTopics = TECH_TOPICS.filter((topic) => {
    if (!normalizedQuery) return true;
    return (
      topic.name.toLowerCase().includes(normalizedQuery) ||
      topic.slug.toLowerCase().includes(normalizedQuery) ||
      topic.aliases.some((alias) => alias.includes(normalizedQuery))
    );
  });

  const isHomeActive = pathname === "/";

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 w-[300px] bg-[#343131] text-[#d9d9d9] flex flex-col overflow-y-auto transition-transform duration-200 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Blue Header */}
        <div className="bg-[#2980b9] px-4 pt-3.5 pb-4 shrink-0">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center justify-center gap-1.5 text-white font-bold text-[15px] mb-3 hover:opacity-90"
          >
            <Home className="w-4 h-4 fill-white text-white" />
            <span>Interview QnA</span>
          </Link>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tech..."
            aria-label="Search technology"
            className="w-full rounded-full bg-white px-3.5 py-1.5 text-[13px] text-[#404040] placeholder:text-[#808080] outline-none border border-[#2472a4] focus:ring-2 focus:ring-white/40"
          />
        </div>

        {/* Navigation Sections */}
        <nav className="py-3 flex-1">
          <div className="px-5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#55a5d9]">
            DOCS
          </div>
          <Link
            href="/"
            onClick={onClose}
            className={`block px-5 py-1.5 text-[14px] transition-colors ${
              isHomeActive
                ? "bg-[#fcfcfc] text-[#404040] font-bold"
                : "text-[#d9d9d9] hover:bg-[#4e4a4a] hover:text-white"
            }`}
          >
            Home
          </Link>

          <div className="px-5 pt-5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#55a5d9]">
            TECHNOLOGIES
          </div>
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const href = `/${topic.slug}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={topic.slug}
                  href={href}
                  onClick={onClose}
                  className={`block px-5 py-1.5 text-[14px] transition-colors ${
                    isActive
                      ? "bg-[#fcfcfc] text-[#404040] font-bold"
                      : "text-[#d9d9d9] hover:bg-[#4e4a4a] hover:text-white"
                  }`}
                >
                  {topic.name}
                </Link>
              );
            })
          ) : (
            <p className="px-5 py-2 text-[13px] text-[#9a9a9a]">
              No matching tech found.
            </p>
          )}
        </nav>
      </aside>
    </>
  );
}
