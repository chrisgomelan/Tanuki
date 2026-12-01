"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ClockIcon, FilmIcon, PlayIcon, StarIcon } from "@/components/Icons";
import type { MovieFull } from "@/types/movie";

const FALLBACK_BACKDROP =
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80";

interface HeroBannerProps {
  movie: MovieFull;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "";
  const [bgSrc, setBgSrc] = useState(
    movie.backdrop_path || movie.poster_path || FALLBACK_BACKDROP
  );

  return (
    <div className="relative overflow-hidden rounded-xl bg-[#0a0714] ring-1 ring-white/12">
      {/* Cinematic Backdrop Image */}
      <div className="absolute inset-0">
        <Image
          src={bgSrc}
          alt={movie.title}
          fill
          priority
          unoptimized
          onError={() => setBgSrc(FALLBACK_BACKDROP)}
          sizes="100vw"
          className="object-cover object-center opacity-45 contrast-110 saturate-105 scale-105"
        />
      </div>

      {/* Clean Matte Dark Scrim Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#040011] via-[#040011]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040011] via-[#040011]/82 to-transparent" />

      {/* Editorial Top Hairline Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 sm:px-8 md:px-12 py-2.5 bg-[#040011]/60">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ba0101]" />
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#add794]">
            01 / Tonight&apos;s Screening
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          35mm Digital Print
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end p-4 sm:p-8 md:p-12 min-h-[320px] sm:min-h-[420px] max-w-3xl">
        {/* Pill Header */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded bg-[#ba0101] px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f2ede4]">
            <FilmIcon className="size-3 text-[#e99d25]" />
            <span>Featured</span>
          </span>
          {movie.vote_average > 0 && (
            <span className="inline-flex items-center gap-1 rounded bg-[#040011]/85 px-2.5 py-1 font-mono text-[11px] font-bold text-[#e99d25] ring-1 ring-white/15">
              <StarIcon className="size-3 text-[#e99d25]" />
              <span>{movie.vote_average.toFixed(1)}</span>
            </span>
          )}
          {movie.runtime && (
            <span className="inline-flex items-center gap-1 rounded bg-[#040011]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#add794] ring-1 ring-white/15">
              <ClockIcon className="size-3" />
              <span>{movie.runtime} min</span>
            </span>
          )}
          {year && (
            <span className="rounded bg-[#040011]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white/75 ring-1 ring-white/15">
              {year}
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f2ede4] break-words leading-[1.08]">
          {movie.title}
        </h1>

        {/* Tagline */}
        {movie.tagline && (
          <p className="mt-2 font-serif text-sm sm:text-base italic text-[#e99d25] line-clamp-1">
            &ldquo;{movie.tagline}&rdquo;
          </p>
        )}

        {/* Synopsis */}
        <p className="mt-3 line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm leading-relaxed text-white/80 max-w-2xl">
          {movie.overview}
        </p>

        {/* Genres */}
        <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5">
          {movie.genres.map((g) => (
            <span
              key={g}
              className="rounded border border-white/15 bg-[#040011]/70 px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/80"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <Link
            href={`/movie/${movie.id}`}
            className="flex items-center justify-center gap-2 rounded-md bg-[#e99d25] px-5 py-3 text-xs sm:text-sm font-bold text-[#040011] transition hover:bg-[#d88e1b] active:scale-95 text-center"
          >
            <PlayIcon className="size-4" />
            <span>Watch Full Film</span>
          </Link>

          <Link
            href={`/movie/${movie.id}`}
            className="flex items-center justify-center gap-2 rounded-md bg-[#040011]/80 px-4 py-3 text-xs sm:text-sm font-semibold text-[#f2ede4] ring-1 ring-white/20 transition hover:bg-white/10 active:scale-95 text-center"
          >
            <span>Dossier &amp; Streams</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
