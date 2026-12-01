"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRightIcon, CloseIcon, SearchIcon, StarIcon } from "@/components/Icons";
import type { MovieBase } from "@/types/movie";

interface LiveSearchProps {
  variant?: "desktop" | "mobile";
  onSelect?: () => void;
  autoFocus?: boolean;
}

export default function LiveSearch({
  variant = "desktop",
  onSelect,
  autoFocus = false,
}: LiveSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MovieBase[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cacheRef = useRef<Map<string, MovieBase[]>>(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      setResults([]);
      setIsLoading(false);
      setHasSearched(false);
      setIsOpen(false);
      return;
    }

    const cached = cacheRef.current.get(trimmed.toLowerCase());
    if (cached) {
      setResults(cached);
      setIsLoading(false);
      setHasSearched(true);
      setIsOpen(true);
      return;
    }

    setIsLoading(true);
    setIsOpen(true);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Search failed");
        const data = await res.json();
        const items: MovieBase[] = data.results ?? [];

        cacheRef.current.set(trimmed.toLowerCase(), items);
        setResults(items);
        setHasSearched(true);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setResults([]);
        setHasSearched(true);
      } finally {
        setIsLoading(false);
      }
    }, 280);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setIsOpen(false);
    onSelect?.();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSelectMovie = (id: string | number) => {
    setIsOpen(false);
    onSelect?.();
    router.push(`/movie/${id}`);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const isMobile = variant === "mobile";

  return (
    <div ref={containerRef} className={`relative ${isMobile ? "w-full" : "w-48 md:w-60 lg:w-72"}`}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <label htmlFor={`live-search-${variant}`} className="sr-only">
          Search movies
        </label>
        <div className="relative w-full">
          <input
            ref={inputRef}
            id={`live-search-${variant}`}
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoFocus={autoFocus}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (query.trim().length >= 2) {
                setIsOpen(true);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsOpen(false);
              }
            }}
            placeholder="Search film, director…"
            autoComplete="off"
            className={`w-full rounded-md bg-[#0a0714] text-[#f2ede4] placeholder-white/40 ring-1 ring-white/15 focus:outline-none focus:ring-1 focus:ring-[#e99d25] transition-all [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden [&::-ms-clear]:hidden ${
              isMobile
                ? "h-11 pl-3.5 pr-10 text-base"
                : "h-9 pl-3.5 pr-8 text-xs focus:w-72 lg:focus:w-80"
            }`}
          />

          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {isLoading ? (
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#e99d25] border-t-transparent" />
            ) : query.length > 0 ? (
              <button
                type="button"
                onClick={handleClear}
                className="flex h-6 w-6 items-center justify-center rounded-full text-white/40 hover:text-[#e99d25] transition"
                aria-label="Clear search input"
              >
                <CloseIcon className="size-3.5" />
              </button>
            ) : (
              <SearchIcon className="size-3.5 text-white/40 pointer-events-none" />
            )}
          </div>
        </div>
      </form>

      {/* Live Results Dropdown */}
      {isOpen && query.trim().length >= 2 && (
        <div
          role="listbox"
          className={`absolute left-0 right-0 z-50 mt-2 flex flex-col overflow-hidden rounded-lg bg-[#0a0714] ring-1 ring-white/15 shadow-2xl shadow-black/90 animate-in fade-in zoom-in-95 duration-150 ${
            isMobile ? "w-full max-h-[55vh]" : "min-w-[320px] max-w-[380px] max-h-80"
          }`}
        >
          {isLoading && results.length === 0 ? (
            <div className="divide-y divide-white/5 py-1">
              <div className="px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#e99d25]/80">
                Searching Archive...
              </div>
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-3.5 py-2.5 sm:py-2 animate-pulse"
                >
                  <div className="h-12 w-9 flex-shrink-0 rounded bg-white/10" />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-white/10" />
                    <div className="h-2.5 w-1/2 rounded bg-white/5" />
                  </div>
                  <div className="h-4 w-9 rounded bg-white/5 shrink-0" />
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <div
              className={`min-h-0 flex-1 overflow-y-auto overscroll-y-contain divide-y divide-white/10 py-1 scrollbar-thin touch-scroll transition-opacity duration-150 ${
                isLoading ? "opacity-60" : "opacity-100"
              }`}
            >
              <div className="flex items-center justify-between px-3.5 py-1.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#add794]">
                  Archive Matches
                </span>
                {isLoading && (
                  <span className="font-mono text-[10px] text-white/50 animate-pulse">Updating...</span>
                )}
              </div>
              {results.map((movie) => {
                const year = movie.release_date?.slice(0, 4);
                return (
                  <button
                    key={movie.id}
                    type="button"
                    onClick={() => handleSelectMovie(movie.id)}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 sm:py-2 text-left transition hover:bg-white/5 active:bg-[#ba0101]/25 cursor-pointer"
                  >
                    <div className="relative h-12 w-9 flex-shrink-0 overflow-hidden rounded bg-[#040011] ring-1 ring-white/10">
                      {movie.poster_path ? (
                        <Image
                          src={movie.poster_path}
                          alt={movie.title}
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      ) : null}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="truncate font-serif text-sm font-semibold text-[#f2ede4]">
                        {movie.title}
                      </h4>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-white/55">
                        {year && <span>{year}</span>}
                        {movie.runtime && <span>• {movie.runtime}m</span>}
                        {movie.genres?.[0] && <span className="text-[#add794]/80">• {movie.genres[0]}</span>}
                      </div>
                    </div>

                    {movie.vote_average > 0 && (
                      <div className="flex items-center gap-1 rounded bg-[#040011] px-2 py-0.5 font-mono text-[10px] font-bold text-[#e99d25] ring-1 ring-white/10 shrink-0">
                        <StarIcon className="size-2.5 text-[#e99d25]" />
                        <span>{movie.vote_average.toFixed(1)}</span>
                      </div>
                    )}
                  </button>
                );
              })}

              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => {
                  setIsOpen(false);
                  onSelect?.();
                }}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#e99d25] hover:bg-white/5 transition"
              >
                <span>View all results for &quot;{query}&quot;</span>
                <ChevronRightIcon className="size-3.5" />
              </Link>
            </div>
          ) : hasSearched && !isLoading ? (
            <div className="px-4 py-6 text-center">
              <p className="text-xs font-medium text-white/60">
                No films found for &quot;{query}&quot;
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="mt-2 font-mono text-xs font-semibold text-[#e99d25] hover:underline"
              >
                Press Enter to search
              </button>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
