"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { PageNav } from "./PageNav";
import { Sidebar } from "./Sidebar";

interface DocShellProps {
  children: ReactNode;
}

export function DocShell({ children }: DocShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#edf0f2] text-[#404040]">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-[#2980b9] px-4 py-3 text-white md:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open navigation menu"
          className="p-1 rounded hover:bg-[#2472a4]"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link href="/" className="font-bold text-[15px]">
          Interview QnA
        </Link>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area: white 800px column on the left, empty #edf0f2 on the right */}
      <div className="md:ml-[300px] min-h-screen bg-[#edf0f2]">
        <main className="max-w-[800px] min-h-screen bg-[#fcfcfc] px-6 py-6 md:px-12 md:py-8 flex flex-col justify-between">
          <div>{children}</div>
          <PageNav />
        </main>
      </div>
    </div>
  );
}
