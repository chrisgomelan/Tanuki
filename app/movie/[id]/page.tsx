import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ClockIcon,
  FilmIcon,
  StarIcon,
} from "@/components/Icons";
import SaveButton from "@/components/SaveButton";
import WatchPlayer from "@/components/WatchPlayer";
import { getMovieById, getMoviesByGenre } from "@/lib/movies-api";
import MovieCard from "@/components/MovieCard";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovieById(id);
  if (!movie) return { title: "Film Not Found — Tanuki" };

  return {
    title: `${movie.title} — Watch on Tanuki`,
    description: movie.overview,
  };
}

export default async function MovieDetailsPage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovieById(id);

  if (!movie) {
    notFound();
  }

  const primaryGenre = movie.genres?.[0] ?? "Action";
  const relatedMovies = (await getMoviesByGenre(primaryGenre, 1, 8))
    .filter((m) => String(m.id) !== String(movie.id))
    .slice(0, 6);

  const year = movie.release_date ? movie.release_date.slice(0, 4) : "";

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Back Link */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#0a0714] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/75 hover:bg-white/10 hover:text-[#e99d25] transition active:scale-95 ring-1 ring-white/12"
        >
          <ChevronLeftIcon className="size-4" />
          <span>Back to Archive</span>
        </Link>
      </div>

      {/* Movie Details Header Card */}
      <div className="relative overflow-hidden rounded-xl bg-[#0a0714] p-3.5 sm:p-8 ring-1 ring-white/12">
        {movie.backdrop_path && (
          <div className="absolute inset-0 -z-10">
            <Image
              unoptimized
              src={movie.backdrop_path}
              alt={movie.title}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-25 brightness-60 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040011] via-[#040011]/85 to-transparent" />
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-5 sm:gap-8 items-start">
          {/* Poster */}
          <div className="relative aspect-[2/3] w-36 sm:w-52 md:w-64 shrink-0 overflow-hidden rounded-lg bg-[#040011] ring-1 ring-white/15 shadow-xl mx-auto md:mx-0">
            {movie.poster_path ? (
              <Image
                unoptimized
                src={movie.poster_path}
                alt={movie.title}
                fill
                priority
                sizes="(max-width: 768px) 160px, 256px"
                className="object-cover"
              />
            ) : null}
          </div>

          {/* Metadata Specs & Overview */}
          <div className="flex-1 space-y-4 w-full">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2.5">
                {movie.genres.map((g) => (
                  <span
                    key={g}
                    className="rounded bg-[#ba0101] px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f2ede4]"
                  >
                    {g}
                  </span>
                ))}
                {movie.status && (
                  <span className="rounded bg-[#040011] px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#add794] ring-1 ring-white/15">
                    {movie.status}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#f2ede4] break-words leading-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-1.5 font-serif text-sm sm:text-base italic text-[#e99d25]">
                  &ldquo;{movie.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Tabular Editorial Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 rounded-md overflow-hidden bg-[#040011] divide-y sm:divide-y-0 sm:divide-x divide-white/15">
              <div className="p-2.5 sm:p-3 border-r sm:border-r-0 border-white/15">
                <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 block">
                  Score
                </span>
                <div className="mt-1 flex items-center gap-1 font-mono font-bold text-[#e99d25] text-xs sm:text-sm">
                  <StarIcon className="size-3 sm:size-3.5" />
                  <span>{movie.vote_average.toFixed(1)} / 10</span>
                </div>
              </div>

              <div className="p-2.5 sm:p-3">
                <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 block">
                  Duration
                </span>
                <div className="mt-1 flex items-center gap-1 font-mono font-bold text-[#add794] text-xs sm:text-sm">
                  <ClockIcon className="size-3 sm:size-3.5 text-[#add794]/80" />
                  <span>{movie.runtime ? `${movie.runtime}m` : "N/A"}</span>
                </div>
              </div>

              <div className="p-2.5 sm:p-3 border-r sm:border-r-0 border-white/15">
                <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 block">
                  Year
                </span>
                <div className="mt-1 flex items-center gap-1 font-mono font-bold text-[#f2ede4] text-xs sm:text-sm">
                  <CalendarIcon className="size-3 sm:size-3.5 text-white/55" />
                  <span>{year || "N/A"}</span>
                </div>
              </div>

              <div className="p-2.5 sm:p-3">
                <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-white/45 block">
                  Format
                </span>
                <div className="mt-1 flex items-center gap-1 font-mono font-bold text-[#f2ede4] text-xs sm:text-sm">
                  <FilmIcon className="size-3 sm:size-3.5 text-[#ba0101]" />
                  <span>35mm HD</span>
                </div>
              </div>
            </div>

            {/* Synopsis */}
            <div>
              <h2 className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#add794] mb-1.5">
                Synopsis
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                {movie.overview}
              </p>
            </div>

            {/* Cast & Director */}
            {(movie.director || movie.cast) && (
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/65 pt-1 border-t border-white/10">
                {movie.director && (
                  <div className="pt-2">
                    <span className="font-mono uppercase tracking-wider text-[10px] text-[#e99d25] mr-1.5">
                      Director:
                    </span>
                    <span className="text-[#f2ede4] font-medium">{movie.director}</span>
                  </div>
                )}
                {movie.cast && movie.cast.length > 0 && (
                  <div className="pt-2">
                    <span className="font-mono uppercase tracking-wider text-[10px] text-[#e99d25] mr-1.5">
                      Cast:
                    </span>
                    <span className="text-white/80">{movie.cast.join(", ")}</span>
                  </div>
                )}
              </div>
            )}

            {/* Save to Watchlist Button */}
            <div className="pt-2 max-w-none sm:max-w-md">
              <SaveButton movie={movie} />
            </div>
          </div>
        </div>
      </div>

      {/* Embedded Streaming Video Player */}
      <WatchPlayer movie={movie} />

      {/* Related Movies Section */}
      {relatedMovies.length > 0 && (
        <section aria-labelledby="related-heading" className="pt-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2
              id="related-heading"
              className="font-serif text-lg sm:text-2xl font-bold text-[#f2ede4]"
            >
              More <span className="italic text-[#e99d25]">{primaryGenre}</span> Reels
            </h2>
            <Link
              href="/"
              className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#add794] hover:text-[#e99d25] transition"
            >
              Explore All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {relatedMovies.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
