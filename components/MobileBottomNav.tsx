"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookmarkIcon, HomeIcon, SearchIcon } from "@/components/Icons";
import { useMovieSavepoints } from "@/lib/savepoints";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { ready, savepoints } = useMovieSavepoints();
  const savedCount = ready ? Object.keys(savepoints).length : 0;

  const isHome = pathname === "/";
  const isSearch = pathname === "/search";
  const isLibrary = pathname === "/library";

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 sm:hidden border-t border-white/10 bg-[#040011]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="grid grid-cols-3 h-14 items-center px-2 max-w-md mx-auto">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-1 h-full rounded-md transition-all duration-150 active:scale-90 ${
            isHome
              ? "text-[#e99d25] font-bold"
              : "text-white/55 hover:text-[#f2ede4]"
          }`}
        >
          <div className="relative">
            <HomeIcon className="size-5" />
            {isHome && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#ba0101]" />
            )}
          </div>
          <span className="font-mono text-[10px] tracking-tight">Home</span>
        </Link>

        <Link
          href="/search"
          className={`flex flex-col items-center justify-center gap-1 h-full rounded-md transition-all duration-150 active:scale-90 ${
            isSearch
              ? "text-[#e99d25] font-bold"
              : "text-white/55 hover:text-[#f2ede4]"
          }`}
        >
          <div className="relative">
            <SearchIcon className="size-5" />
            {isSearch && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#ba0101]" />
            )}
          </div>
          <span className="font-mono text-[10px] tracking-tight">Search</span>
        </Link>

        <Link
          href="/library"
          className={`flex flex-col items-center justify-center gap-1 h-full rounded-md transition-all duration-150 active:scale-90 ${
            isLibrary
              ? "text-[#e99d25] font-bold"
              : "text-white/55 hover:text-[#f2ede4]"
          }`}
        >
          <div className="relative">
            <BookmarkIcon className="size-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ba0101] px-1 font-mono text-[9px] font-extrabold text-[#f2ede4] ring-1 ring-[#040011]">
                {savedCount > 99 ? "99+" : savedCount}
              </span>
            )}
            {isLibrary && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#ba0101]" />
            )}
          </div>
          <span className="font-mono text-[10px] tracking-tight">Library</span>
        </Link>
      </div>
    </nav>
  );
}
