"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { BookmarkIcon, CloseIcon, PlayIcon, StarIcon, FilmIcon } from "@/components/Icons";
import { useMovieSavepoints } from "@/lib/savepoints";
import type { WatchStatus } from "@/types/movie";

const TABS: { key: "all" | WatchStatus; label: string }[] = [
  { key: "all", label: "All Films" },
  { key: "watching", label: "Watching" },
  { key: "plan_to_watch", label: "Plan to Watch" },
  { key: "completed", label: "Completed" },
];

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function LibraryPage() {
  const { ready, list, remove } = useMovieSavepoints();
  const [activeTab, setActiveTab] = useState<"all" | WatchStatus>("all");

  const movies = ready ? list() : [];
  const filtered = activeTab === "all" ? movies : movies.filter((m) => m.status === activeTab);

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookmarkIcon className="size-4 text-[#e99d25]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#add794]">
              Personal Reel Archive
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#f2ede4]">
            My <span className="italic text-[#e99d25]">Library</span>
          </h1>
          <p className="mt-1 text-xs text-white/55">
            Track films, saved timecodes, and your curated watchlist. Stored locally in your browser.
          </p>
        </div>

        {/* Tab Filter Pills */}
        <div className="-mx-3 px-3 sm:mx-0 sm:px-0 flex gap-1.5 overflow-x-auto pb-1.5 sm:pb-0 no-scrollbar touch-scroll">
          {TABS.map(({ key, label }) => {
            const isActive = activeTab === key;
            const count = key === "all" ? movies.length : movies.filter((m) => m.status === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 font-mono text-[11px] font-bold whitespace-nowrap transition active:scale-95 shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#ba0101] text-[#f2ede4]"
                    : "bg-[#0a0714] text-white/70 hover:bg-[#120d20] hover:text-[#e99d25] ring-1 ring-white/10"
                }`}
              >
                <span>{label}</span>
                <span className="rounded bg-[#040011]/50 px-1.5 py-0.2 text-[10px] text-[#e99d25]">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Movies Grid or Empty State */}
      {!ready ? (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[2/3] w-full animate-pulse rounded-lg bg-[#0a0714] ring-1 ring-white/10"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-[#0a0714] py-16 sm:py-20 text-center px-4">
          <FilmIcon className="mx-auto size-10 text-white/25" />
          <h3 className="mt-3 font-serif text-base font-bold text-[#f2ede4]">
            No films archived in this reel
          </h3>
          <p className="mt-1 text-xs text-white/45 max-w-sm mx-auto">
            Browse tonight&apos;s screenings and top-rated cinema to add titles to your watchlist.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#e99d25] px-4 py-2.5 text-xs font-bold text-[#040011] transition hover:bg-[#d88e1b] active:scale-95"
          >
            <PlayIcon className="size-3.5" />
            <span>Discover Films</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-lg bg-[#0a0714] p-1.5 sm:p-2 ring-1 ring-white/10 transition hover:bg-[#120d20] hover:ring-[#e99d25]/45"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#040011]">
                {item.poster_path ? (
                  <Image
                    unoptimized
                    src={item.poster_path}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : null}

                {/* Score badge */}
                {item.vote_average > 0 && (
                  <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 flex items-center gap-1 rounded bg-[#040011]/90 px-1.5 sm:px-2 py-0.5 font-mono text-[10px] font-bold text-[#e99d25] ring-1 ring-white/10">
                    <StarIcon className="size-2.5 text-[#e99d25]" />
                    <span>{item.vote_average.toFixed(1)}</span>
                  </div>
                )}

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  title="Remove from library"
                  className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#040011]/90 text-white/80 hover:bg-[#ba0101] hover:text-[#f2ede4] transition ring-1 ring-white/15 active:scale-90 cursor-pointer"
                >
                  <CloseIcon className="size-3.5" />
                </button>

                {/* Resume Play Overlay */}
                <Link
                  href={`/movie/${item.id}`}
                  className="absolute inset-0 flex items-center justify-center bg-[#040011]/65 opacity-0 group-hover:opacity-100 transition duration-200"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e99d25] text-[#040011] shadow-md">
                    <PlayIcon className="size-5 ml-0.5" />
                  </div>
                </Link>
              </div>

              <div className="mt-2 px-0.5 sm:px-1 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="line-clamp-1 font-serif text-xs sm:text-sm font-semibold text-[#f2ede4] leading-snug">
                    {item.title}
                  </h3>
                  <div className="mt-0.5 sm:mt-1 flex items-center justify-between font-mono text-[10px] text-white/55">
                    <span className="capitalize text-[#add794]/85">
                      {item.status.replace(/_/g, " ")}
                    </span>
                    {item.timestamp > 0 && (
                      <span className="font-semibold text-[#e99d25]">
                        {formatTime(item.timestamp)}
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href={`/movie/${item.id}`}
                  className="mt-2 flex w-full items-center justify-center gap-1 rounded bg-[#ba0101] py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2ede4] hover:bg-[#9c0101] transition active:scale-95"
                >
                  <span>Screen Film</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
