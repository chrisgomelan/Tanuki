"use client";

import { BookmarkIcon, CheckIcon } from "@/components/Icons";
import { useMovieSavepoints } from "@/lib/savepoints";
import type { MovieBase, WatchStatus } from "@/types/movie";

interface SaveButtonProps {
  movie: MovieBase;
}

const STATUSES: { key: WatchStatus; label: string }[] = [
  { key: "watching", label: "Watching" },
  { key: "plan_to_watch", label: "Plan to Watch" },
  { key: "completed", label: "Completed" },
];

export default function SaveButton({ movie }: SaveButtonProps) {
  const { ready, get, upsert, remove } = useMovieSavepoints();
  const current = ready ? get(movie.id) : undefined;

  const handleStatusChange = (status: WatchStatus) => {
    if (current?.status === status) {
      remove(movie.id);
    } else {
      upsert(movie, status);
    }
  };

  return (
    <div className="rounded-lg bg-[#040011] p-3 sm:p-4 ring-1 ring-white/12 space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookmarkIcon className="size-4 text-[#e99d25]" />
          <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#f2ede4]">
            Track in Library
          </span>
        </div>
        {current && (
          <span className="rounded bg-[#add794] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#040011]">
            Saved
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {STATUSES.map(({ key, label }) => {
          const isActive = current?.status === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleStatusChange(key)}
              className={`flex min-h-[38px] sm:min-h-[40px] items-center justify-center gap-1 rounded-md py-1.5 px-1 sm:px-2 text-[10px] xs:text-[11px] sm:text-xs font-bold transition active:scale-95 text-center leading-tight cursor-pointer ${
                isActive
                  ? "bg-[#ba0101] text-[#f2ede4]"
                  : "bg-[#0a0714] text-white/70 hover:bg-[#120d20] hover:text-[#e99d25] ring-1 ring-white/10"
              }`}
            >
              {isActive && <CheckIcon className="size-3 text-[#e99d25] shrink-0" />}
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
