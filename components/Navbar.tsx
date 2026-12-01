"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookmarkIcon, CloseIcon, HomeIcon, SearchIcon, TanukiLogo } from "@/components/Icons";
import LiveSearch from "@/components/LiveSearch";
import { useMovieSavepoints } from "@/lib/savepoints";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const { ready, savepoints } = useMovieSavepoints();

  const savedCount = ready ? Object.keys(savepoints).length : 0;
  const isHome = pathname === "/";
  const isLibrary = pathname === "/library";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#040011]/95 backdrop-blur-md pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-2">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group transition active:scale-95 shrink-0"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#ba0101] text-[#e99d25]">
            <TanukiLogo className="size-5 transition-transform duration-200 group-hover:scale-105" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif italic text-lg font-bold tracking-wide text-[#f2ede4] group-hover:text-[#e99d25] transition leading-none">
              Tanuki
            </span>
            <span className="font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-[#add794]/80 mt-1">
              Midnight Cinema
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden sm:flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/"
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition active:scale-95 ${
              isHome
                ? "bg-[#ba0101] text-[#f2ede4]"
                : "text-white/65 hover:bg-white/5 hover:text-[#f2ede4]"
            }`}
          >
            <HomeIcon className="size-4 shrink-0" />
            <span>Home</span>
          </Link>

          <Link
            href="/library"
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition active:scale-95 ${
              isLibrary
                ? "bg-[#ba0101] text-[#f2ede4]"
                : "text-white/65 hover:bg-white/5 hover:text-[#f2ede4]"
            }`}
          >
            <BookmarkIcon className="size-4 shrink-0" />
            <span>My Library</span>
            {savedCount > 0 && (
              <span
                className={`rounded px-1.5 py-0.2 font-mono text-[10px] font-bold ${
                  isLibrary
                    ? "bg-[#040011]/40 text-[#e99d25]"
                    : "bg-white/10 text-[#e99d25]"
                }`}
              >
                {savedCount}
              </span>
            )}
          </Link>
        </nav>

        {/* Right Section: Desktop LiveSearch / Mobile Search Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LiveSearch variant="desktop" />
          </div>

          <button
            type="button"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            aria-expanded={isMobileSearchOpen}
            aria-label="Toggle mobile search"
            className="flex sm:hidden h-9 w-9 items-center justify-center rounded-md bg-[#0a0714] text-white/80 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-[#e99d25] active:scale-95"
          >
            {isMobileSearchOpen ? <CloseIcon className="size-4" /> : <SearchIcon className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Expandable Drawer */}
      {isMobileSearchOpen && (
        <div className="border-t border-white/10 bg-[#0a0714] px-3 py-3 sm:hidden animate-in slide-in-from-top-2 duration-150">
          <LiveSearch
            variant="mobile"
            autoFocus
            onSelect={() => setIsMobileSearchOpen(false)}
          />
        </div>
      )}
    </header>
  );
}
