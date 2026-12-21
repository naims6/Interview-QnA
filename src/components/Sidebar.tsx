"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Home, Layers } from "lucide-react";
import {
  CAREER_TRACKS,
  CareerTrackId,
  getTopicsForTrack,
  getTrackForPath,
} from "@/data";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const track = getTrackForPath(pathname);
  const trackTopics = getTopicsForTrack(track);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredTopics = trackTopics.filter((topic) => {
    if (!normalizedQuery) return true;
    const matchesTopic =
      topic.name.toLowerCase().includes(normalizedQuery) ||
      topic.slug.toLowerCase().includes(normalizedQuery) ||
      topic.aliases.some((alias) => alias.includes(normalizedQuery));
    const matchesSection = topic.sections?.some((section) =>
      section.name.toLowerCase().includes(normalizedQuery)
    );
    return matchesTopic || Boolean(matchesSection);
  });

  const trackHomeHref = `/${track}`;
  const isOverviewActive = pathname === trackHomeHref;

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
            href={trackHomeHref}
            onClick={onClose}
            className="flex items-center justify-center gap-1.5 text-white font-bold text-[15px] mb-3 hover:opacity-90"
          >
            <Home className="w-4 h-4 fill-white text-white" />
            <span>Interview QnA</span>
          </Link>

          {/* Career Track Select Box */}
          <div className="relative mb-2.5">
            <Layers
              className="w-3.5 h-3.5 text-white/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={track}
              onChange={(e) => {
                const nextTrack = e.target.value as CareerTrackId;
                setQuery("");
                router.push(`/${nextTrack}`);
                onClose();
              }}
              aria-label="Select career track"
              className="w-full appearance-none rounded-md bg-[#206a99] hover:bg-[#1c5d87] text-white text-[13px] font-bold pl-8 pr-8 py-1.5 border border-white/25 shadow-xs outline-none cursor-pointer transition-colors focus:ring-2 focus:ring-white/40"
            >
              {CAREER_TRACKS.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  className="bg-white text-[#404040] font-normal"
                >
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-white/85 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>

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
            href={trackHomeHref}
            onClick={onClose}
            className={`block px-5 py-1.5 text-[14px] transition-colors ${
              isOverviewActive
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
              const href = `/${track}/${topic.slug}`;
              const isExactActive = pathname === href;
              const isWithinTopic =
                pathname === href || pathname.startsWith(`${href}/`);
              const showSections =
                Boolean(topic.sections?.length) &&
                (isWithinTopic || Boolean(normalizedQuery));

              return (
                <div key={topic.slug}>
                  <Link
                    href={href}
                    onClick={onClose}
                    className={`block px-5 py-1.5 text-[14px] transition-colors ${
                      isExactActive
                        ? "bg-[#fcfcfc] text-[#404040] font-bold"
                        : isWithinTopic
                          ? "bg-[#403d3d] text-white font-bold"
                          : "text-[#d9d9d9] hover:bg-[#4e4a4a] hover:text-white"
                    }`}
                  >
                    {topic.name}
                  </Link>

                  {showSections && topic.sections && (
                    <div className="bg-[#2c2929]">
                      {topic.sections.map((section) => {
                        const sectionHref = `${href}/${section.slug}`;
                        const isSectionActive = pathname === sectionHref;
                        return (
                          <Link
                            key={section.slug}
                            href={sectionHref}
                            onClick={onClose}
                            className={`block pl-9 pr-5 py-1.5 text-[13px] transition-colors ${
                              isSectionActive
                                ? "bg-[#fcfcfc] text-[#404040] font-bold"
                                : "text-[#c4c4c4] hover:bg-[#4e4a4a] hover:text-white"
                            }`}
                          >
                            {section.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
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
