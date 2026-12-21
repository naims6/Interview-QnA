"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Layers } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CAREER_TRACKS,
  CareerTrackId,
  getTopicsForTrack,
  getTrackForPath,
} from "@/data";
import { ThemeToggle } from "./ThemeToggle";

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
        className={`fixed top-0 left-0 bottom-0 z-40 w-[300px] bg-sidebar text-sidebar-foreground flex flex-col overflow-y-auto transition-transform duration-200 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Blue Header */}
        <div className="bg-header-bg px-4 pt-3.5 pb-4 shrink-0">
          <div className="relative flex items-center justify-center mb-3">
            <Link
              href={trackHomeHref}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 text-primary-foreground font-bold text-[15px] hover:opacity-90"
            >
              <Home className="w-4 h-4 fill-primary-foreground text-primary-foreground" />
              <span>Interview QnA</span>
            </Link>
            <ThemeToggle className="absolute right-0" />
          </div>

          {/* Career Track Select Box */}
          <div className="relative mb-2.5">
            <Layers
              className="w-3.5 h-3.5 text-white/85 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
              aria-hidden="true"
            />
            <Select
              value={track}
              onValueChange={(value) => {
                const nextTrack = value as CareerTrackId;
                setQuery("");
                router.push(`/${nextTrack}`);
                onClose();
              }}
            >
              <SelectTrigger
                aria-label="Select career track"
                className="w-full h-auto data-[size=default]:h-auto rounded-md bg-header-control hover:bg-header-control-hover dark:bg-header-control dark:hover:bg-header-control-hover text-primary-foreground text-[13px] font-bold pl-8 pr-2.5 py-1.5 border border-white/25 shadow-xs cursor-pointer transition-colors focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:border-white/25 [&_svg]:text-white/85 [&_svg]:opacity-100"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                position="popper"
                className="bg-popover text-popover-foreground border-border"
              >
                {CAREER_TRACKS.map((item) => (
                  <SelectItem
                    key={item.id}
                    value={item.id}
                    className="text-[13px] cursor-pointer"
                  >
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tech..."
            aria-label="Search technology"
            className="w-full h-auto rounded-full bg-search-bg dark:bg-search-bg px-3.5 py-1.5 text-[13px] md:text-[13px] text-search-foreground placeholder:text-search-placeholder border border-header-hover shadow-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:border-header-hover"
          />
        </div>

        {/* Navigation Sections */}
        <nav className="py-3 flex-1">
          <div className="px-5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sidebar-label">
            DOCS
          </div>
          <Link
            href={trackHomeHref}
            onClick={onClose}
            className={`block px-5 py-1.5 text-[14px] transition-colors ${
              isOverviewActive
                ? "bg-card text-foreground font-bold"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }`}
          >
            Home
          </Link>

          <div className="px-5 pt-5 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-sidebar-label">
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
                        ? "bg-card text-foreground font-bold"
                        : isWithinTopic
                          ? "bg-sidebar-active-parent text-sidebar-accent-foreground font-bold"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                  >
                    {topic.name}
                  </Link>

                  {showSections && topic.sections && (
                    <div className="bg-sidebar-nested">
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
                                ? "bg-card text-foreground font-bold"
                                : "text-sidebar-nested-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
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
            <p className="px-5 py-2 text-[13px] text-sidebar-muted">
              No matching tech found.
            </p>
          )}
        </nav>
      </aside>
    </>
  );
}
