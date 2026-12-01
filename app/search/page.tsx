import Link from "next/link";
import { ChevronLeftIcon, SearchIcon } from "@/components/Icons";
import MovieCard from "@/components/MovieCard";
import LiveSearch from "@/components/LiveSearch";
import { searchMovies } from "@/lib/movies-api";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = query ? await searchMovies(query, 36) : [];

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6">
      {/* Back button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#0a0714] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/75 hover:bg-white/10 hover:text-[#e99d25] transition active:scale-95 ring-1 ring-white/12"
        >
          <ChevronLeftIcon className="size-4" />
          <span>Back to Archive</span>
        </Link>
      </div>

      {/* Header & Direct Search Bar */}
      <div className="space-y-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#ba0101] text-[#e99d25] shrink-0">
            <SearchIcon className="size-4" />
          </div>
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#f2ede4]">
              {query ? (
                <>
                  Results for <span className="italic text-[#e99d25]">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                "Search the Archive"
              )}
            </h1>
            <p className="font-mono text-[11px] text-[#add794]/85">
              {results.length} {results.length === 1 ? "film" : "films"} found
            </p>
          </div>
        </div>

        <div className="max-w-xl">
          <LiveSearch variant="mobile" autoFocus={!query} />
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-[#0a0714] py-16 sm:py-20 text-center px-4">
          <p className="font-serif text-base font-semibold text-[#f2ede4]">
            {query
              ? `No films found matching "${query}".`
              : "Type a title, director, or genre above to discover films."}
          </p>
          <p className="mt-1 text-xs text-white/45">
            Instant search updates as you type with real-time archive suggestions.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#e99d25] px-4 py-2.5 text-xs font-bold text-[#040011] transition hover:bg-[#d88e1b] active:scale-95"
          >
            <span>Back to Browse</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
