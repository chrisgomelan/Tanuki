"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookmarkIcon, PlayIcon, StarIcon } from "@/components/Icons";
import { useMovieSavepoints } from "@/lib/savepoints";
import type { MovieBase } from "@/types/movie";

const FALLBACK_POSTER =
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=80";

interface MovieCardProps {
  movie: MovieBase;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { ready, get } = useMovieSavepoints();
  const saved = ready ? get(movie.id) : undefined;
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "";
  const [imgSrc, setImgSrc] = useState(movie.poster_path || FALLBACK_POSTER);

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group relative flex flex-col overflow-hidden rounded-lg bg-[#0a0714] p-1.5 sm:p-2 ring-1 ring-white/10 transition-colors duration-200 active:scale-[0.98] hover:bg-[#120d20] hover:ring-[#e99d25]/45"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#040011]">
        <Image
          src={imgSrc}
          alt={movie.title}
          fill
          unoptimized
          onError={() => setImgSrc(FALLBACK_POSTER)}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Matte Hover Scrim & Play Button */}
        <div className="absolute inset-0 bg-[#040011]/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100 flex items-center justify-center">
          <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#e99d25] text-[#040011] shadow-md transition-transform duration-200 group-hover:scale-105">
            <PlayIcon className="size-4 sm:size-5 ml-0.5" />
          </div>
        </div>

        {/* Score Badge */}
        {movie.vote_average > 0 && (
          <div className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 flex items-center gap-0.5 sm:gap-1 rounded bg-[#040011]/90 px-1.5 sm:px-2 py-0.5 font-mono text-[10px] font-bold text-[#e99d25] ring-1 ring-white/10">
            <StarIcon className="size-2.5 text-[#e99d25]" />
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        )}

        {/* Saved Watchlist Bookmark Chip */}
        {saved && (
          <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded bg-[#ba0101] text-[#e99d25] ring-1 ring-[#040011]">
            <BookmarkIcon className="size-2.5 sm:size-3 fill-current" />
          </div>
        )}

        {/* Runtime Badge (Pale Olive Green) */}
        {movie.runtime && (
          <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 rounded bg-[#040011]/90 px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-semibold text-[#add794] ring-1 ring-white/10">
            {movie.runtime}m
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="mt-2 flex flex-1 flex-col justify-between px-0.5 sm:px-1">
        <div>
          <h3 className="line-clamp-1 font-serif text-xs sm:text-sm font-semibold text-[#f2ede4] group-hover:text-[#e99d25] transition leading-snug">
            {movie.title}
          </h3>
          <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5 font-mono text-[10px] text-white/50">
            {year && <span>{year}</span>}
            {movie.genres?.[0] && (
              <>
                <span className="text-[#ba0101]">•</span>
                <span className="truncate text-[#add794]/80">{movie.genres[0]}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
