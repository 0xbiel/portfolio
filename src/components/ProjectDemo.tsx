"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface ProjectDemoProps {
  src: string;
  poster: string;
  preview: string;
  /** How wide the demo is shown, so the browser picks a sharp enough image */
  sizes?: string;
  /** Set when the demo is on screen as the page opens */
  priority?: boolean;
}

export default function ProjectDemo({
  src,
  poster,
  preview,
  sizes = "(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 92vw",
  priority,
}: ProjectDemoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [showPoster, setShowPoster] = useState(true);
  const [hovering, setHovering] = useState(false);

  function play() {
    const player = video.current;
    if (!player) return;
    setShowPoster(false);
    player.focus();
    // Leave the native controls available if the browser blocks playback.
    void player.play().catch(() => player.focus());
  }

  return (
    <div className="relative aspect-video overflow-hidden bg-black">
      {/* Sits behind the video, which stays see-through until it has a frame. Unlike a poster it can be resized per screen */}
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain"
      />
      <video
        ref={video}
        controls={!showPoster}
        aria-hidden={showPoster}
        tabIndex={showPoster ? -1 : 0}
        playsInline
        preload="none"
        src={src}
        aria-label="Gran Turismo 7 running on Apple Silicon at Suzuka Circuit"
        className="relative h-full w-full"
        onPlay={() => setShowPoster(false)}
      />
      {showPoster && hovering && (
        <video
          className="pointer-events-none absolute inset-0 size-full object-cover"
          aria-hidden="true"
          src={preview}
          muted
          autoPlay
          loop
          playsInline
        />
      )}
      {showPoster && (
        <button
          type="button"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
              setHovering(true);
            }
          }}
          onPointerLeave={() => setHovering(false)}
          onClick={play}
          aria-label="Play armGT demo at Suzuka Circuit, 24 seconds"
          className="group absolute inset-0 flex cursor-pointer bg-linear-to-t from-black/90 via-transparent to-transparent items-end gap-3 p-4 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 sm:gap-4 sm:p-7"
        >
          <span className="pixel-btn grid size-11 place-items-center bg-white text-black transition-colors group-hover:bg-[#ed4247] group-hover:text-white sm:size-14">
            <svg viewBox="0 0 16 16" className="size-5" fill="currentColor" aria-hidden="true">
              <path d="M3 1h2v2h3v2h3v2h3v2h-3v2H8v2H5v2H3z" />
            </svg>
          </span>
          <span className="text-left">
            <span className="block text-base font-medium sm:text-lg">Play demo</span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-white/80 sm:text-xs">Suzuka Circuit</span>
          </span>
          <span className="ml-auto font-mono text-xs">00:24</span>
        </button>
      )}
    </div>
  );
}
