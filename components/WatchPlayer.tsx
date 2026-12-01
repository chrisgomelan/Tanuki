"use client";

import { useEffect, useState } from "react";
import { useMovieSavepoints } from "@/lib/savepoints";
import {
  BookmarkIcon,
  CheckIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  MiniPlayerIcon,
} from "@/components/Icons";
import type { MovieFull } from "@/types/movie";

interface WatchPlayerProps {
  movie: MovieFull;
}

const SERVERS = [
  {
    id: "vidlink",
    name: "VidLink (HD Movie)",
    getUrl: (id: string | number, _imdb: string | null | undefined) =>
      `https://vidlink.pro/movie/${id}?primaryColor=e99d25&secondaryColor=ba0101`,
  },
  {
    id: "vidsrc-me",
    name: "VidSrc Stream",
    getUrl: (id: string | number, imdb: string | null | undefined) => {
      const imdbVal = imdb || (String(id).startsWith("tt") ? String(id) : null);
      return imdbVal
        ? `https://vidsrc.me/embed/movie?imdb=${imdbVal}`
        : `https://vidsrc.me/embed/movie?tmdb=${id}`;
    },
  },
  {
    id: "autoembed",
    name: "AutoEmbed (Multi-Source)",
    getUrl: (id: string | number, _imdb: string | null | undefined) =>
      `https://player.autoembed.cc/embed/movie/${id}`,
  },
  {
    id: "vidsrc-cc",
    name: "VidSrc CC (Sub & Dub)",
    getUrl: (id: string | number, _imdb: string | null | undefined) =>
      `https://vidsrc.cc/v2/embed/movie/${id}`,
  },
  {
    id: "multiembed",
    name: "MultiEmbed Stream",
    getUrl: (id: string | number, imdb: string | null | undefined) =>
      `https://multiembed.mov/?video_id=${imdb || id}`,
  },
  {
    id: "embedsu",
    name: "Embed.su (Fast)",
    getUrl: (id: string | number, _imdb: string | null | undefined) =>
      `https://embed.su/embed/movie/${id}`,
  },
  {
    id: "videasy",
    name: "Videasy Server",
    getUrl: (id: string | number, _imdb: string | null | undefined) =>
      `https://player.videasy.to/movie/${id}`,
  },
  {
    id: "twoembed",
    name: "2Embed Player",
    getUrl: (id: string | number, imdb: string | null | undefined) =>
      `https://www.2embed.cc/embed/${imdb || id}`,
  },
  {
    id: "smashystream",
    name: "SmashyStream",
    getUrl: (id: string | number, imdb: string | null | undefined) => {
      const imdbVal = imdb || (String(id).startsWith("tt") ? String(id) : null);
      return imdbVal
        ? `https://embed.smashystream.com/playere.php?imdb=${imdbVal}`
        : `https://embed.smashystream.com/playere.php?tmdb=${id}`;
    },
  },
];

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function WatchPlayer({ movie }: WatchPlayerProps) {
  const { ready, get, upsert } = useMovieSavepoints();
  const current = get(movie.id);

  const [server, setServer] = useState(SERVERS[0].id);
  const [savedTime, setSavedTime] = useState<number>(current?.timestamp ?? 0);
  const [minutesInput, setMinutesInput] = useState<string>("");
  const [secondsInput, setSecondsInput] = useState<string>("");
  const [saveToast, setSaveToast] = useState<string | null>(null);

  useEffect(() => {
    if (ready && current) {
      if (current.timestamp !== undefined) {
        setSavedTime(current.timestamp);
        const m = Math.floor(current.timestamp / 60);
        const s = current.timestamp % 60;
        setMinutesInput(String(m));
        setSecondsInput(String(s));
      }
    }
  }, [ready, current]);

  const activeServer = SERVERS.find((s) => s.id === server) ?? SERVERS[0];
  const playerUrl = activeServer.getUrl(movie.id, movie.imdb_id);

  const handleSaveTimestamp = () => {
    const mins = parseInt(minutesInput || "0", 10);
    const secs = parseInt(secondsInput || "0", 10);
    const totalSecs = Math.max(0, mins * 60 + secs);

    setSavedTime(totalSecs);
    upsert(movie, "watching", totalSecs, (movie.runtime ?? 120) * 60);
    showToast(`Saved resume point: ${formatTime(totalSecs)}`);
  };

  const showToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3000);
  };

  return (
    <div className="relative mt-8 space-y-4 rounded-xl bg-[#0a0714] p-3.5 sm:space-y-5 sm:p-6 ring-1 ring-white/10">
      {/* Toast notification */}
      {saveToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 z-50 flex items-center gap-1.5 -translate-x-1/2 rounded-md bg-[#ba0101] px-5 py-2.5 font-mono text-xs font-bold text-[#f2ede4] shadow-xl shadow-black/80 ring-1 ring-white/15 animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <CheckIcon className="size-4 shrink-0 text-[#add794]" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-3.5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ba0101]" />
            <h2 className="font-serif text-lg sm:text-xl font-bold text-[#f2ede4]">
              Now Screening
            </h2>
            <span className="rounded bg-[#ba0101] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f2ede4]">
              HD Reel
            </span>
          </div>
          <p className="mt-1 text-xs text-white/55">
            {savedTime > 0 ? (
              <>
                Saved resume point:{" "}
                <span className="font-mono font-semibold text-[#e99d25]">
                  {formatTime(savedTime)}
                </span>
              </>
            ) : (
              "Select from multiple high-availability streaming projectors"
            )}
          </p>
        </div>

        {/* Server & Actions */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-initial">
            <select
              value={server}
              onChange={(e) => setServer(e.target.value)}
              aria-label="Streaming Server"
              className="h-11 sm:h-9 w-full rounded-md bg-[#040011] pl-3 pr-8 font-mono text-xs font-semibold text-[#f2ede4] ring-1 ring-white/15 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e99d25] cursor-pointer appearance-none transition hover:bg-[#120d20]"
            >
              {SERVERS.map((srv) => (
                <option key={srv.id} value={srv.id} className="bg-[#0a0714] text-[#f2ede4]">
                  {srv.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-white/50">
              <ChevronDownIcon className="size-3" />
            </span>
          </div>

          <a
            href={playerUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open in new window"
            className="flex h-11 sm:h-9 items-center justify-center gap-1.5 rounded-md bg-[#040011] px-3 text-xs font-semibold text-white/80 ring-1 ring-white/15 transition hover:bg-[#120d20] hover:text-[#e99d25] active:scale-95 shrink-0"
          >
            <ExternalLinkIcon className="size-3.5" />
            <span className="hidden xs:inline">New Tab</span>
          </a>

          <button
            type="button"
            onClick={() => {
              window.open(
                playerUrl,
                "TanukiFloatPlayer",
                "width=854,height=480,left=100,top=100,resizable=yes,scrollbars=no,status=no,toolbar=no,menubar=no"
              );
            }}
            title="Pop out a floating mini-player"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-md bg-[#ba0101] px-3 text-xs font-semibold text-[#f2ede4] transition hover:bg-[#9c0101] active:scale-95 shrink-0 cursor-pointer"
          >
            <MiniPlayerIcon className="size-3.5" />
            <span>Mini Player</span>
          </button>
        </div>
      </div>

      {/* Embedded Video Player */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#040011] ring-1 ring-white/10">
        <iframe
          key={`${activeServer.id}-${movie.id}`}
          src={playerUrl}
          title={movie.title}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-forms allow-presentation"
        />
      </div>

      {/* Timestamp Bookmark & Resume Controller */}
      <div className="rounded-lg bg-[#040011] p-3 sm:p-4 ring-1 ring-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookmarkIcon className="size-4 text-[#e99d25] shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-[#f2ede4]">
                Save Exact Playback Timecode
              </h4>
              <p className="text-[11px] text-white/55">
                Paused the film? Bookmark your minute and second to resume next screening.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <div className="flex items-center gap-1 bg-[#0a0714] rounded-md px-3 py-2 sm:px-2.5 sm:py-1.5 ring-1 ring-white/15">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={3}
                placeholder="MM"
                value={minutesInput}
                onChange={(e) => setMinutesInput(e.target.value.replace(/\D/g, ""))}
                className="w-10 sm:w-12 bg-transparent text-center font-mono text-sm sm:text-xs font-bold text-[#e99d25] focus:outline-none placeholder-white/30"
              />
              <span className="font-mono text-xs text-white/40">:</span>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                placeholder="SS"
                value={secondsInput}
                onChange={(e) => setSecondsInput(e.target.value.replace(/\D/g, ""))}
                className="w-8 sm:w-10 bg-transparent text-center font-mono text-sm sm:text-xs font-bold text-[#e99d25] focus:outline-none placeholder-white/30"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveTimestamp}
              className="flex min-h-[40px] sm:min-h-[36px] items-center gap-1.5 rounded-md bg-[#e99d25] px-4 py-2 text-xs font-bold text-[#040011] transition hover:bg-[#d88e1b] active:scale-95 cursor-pointer"
            >
              <CheckIcon className="size-3.5 text-[#040011]" />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
