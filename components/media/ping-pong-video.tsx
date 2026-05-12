"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Decorative background `<video>` that loops forward → reverse → forward
 * indefinitely (palindrome). Used in Hero as a moving texture behind
 * the headline.
 *
 * Why a custom loop instead of `<video loop>`:
 *   - Native `loop` restarts at frame 0, which produces a hard cut from
 *     the last frame back to the first.
 *   - `playbackRate = -1` is unreliable cross-browser (Safari ignores
 *     negative rates entirely).
 *
 * Implementation:
 *   - Forward phase: native `<video>` playback, started from the effect
 *     via `video.play()` (NOT the `autoplay` attribute — keeps timing
 *     deterministic and avoids a race with the rAF reverse loop).
 *   - On `ended`: pause native playback and start a `requestAnimationFrame`
 *     loop that decrements `currentTime` by the frame's delta each tick.
 *   - When `currentTime <= 0`: stop the rAF loop and call `play()` to
 *     start the next forward phase.
 *
 * Accessibility note:
 *   - `aria-hidden` — the video carries no semantic content.
 *   - `prefers-reduced-motion` is **not** honored (BAT-689 product
 *     decision). The motion is a slow, non-vestibular pan, and the
 *     brand-voltage intent is for every visitor to see it. If this is
 *     ever reversed, the git history of this file holds the prior
 *     reduced-motion handling (BAT-683 → BAT-685 → BAT-688 → BAT-689).
 *
 * Autoplay rules:
 *   - `muted` + `playsInline` + a programmatic `.play()` call from an
 *     effect is the modern combo that lets iOS Safari, Android Chrome,
 *     and desktop browsers all start playback without a user gesture
 *     for muted content.
 */
export type PingPongVideoProps = {
  src: string;
  poster?: string;
  className?: string;
};

export function PingPongVideo({ src, poster, className }: PingPongVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const stopReverseLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
    };

    const reverseStep = (timestamp: number) => {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
      }
      const deltaSeconds = (timestamp - lastTimestampRef.current) / 1000;
      lastTimestampRef.current = timestamp;

      const next = video.currentTime - deltaSeconds;
      if (next <= 0) {
        video.currentTime = 0;
        stopReverseLoop();
        void video.play().catch(() => {
          /* Autoplay blocked — leave the still frame. */
        });
        return;
      }
      video.currentTime = next;
      rafRef.current = requestAnimationFrame(reverseStep);
    };

    const handleEnded = () => {
      video.pause();
      // Nudge slightly before duration so the first reverse-frame is
      // already decoded; jumping from `duration` exactly sometimes seeks
      // into an un-decoded region and stalls for a frame.
      const epsilon = 0.05;
      try {
        video.currentTime = Math.max(0, video.duration - epsilon);
      } catch {
        // ignore — rAF will handle it
      }
      rafRef.current = requestAnimationFrame(reverseStep);
    };

    video.addEventListener("ended", handleEnded);
    void video.play().catch(() => {
      /* Autoplay blocked — leave the still frame. */
    });

    return () => {
      stopReverseLoop();
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-hidden="true"
      muted
      playsInline
      /*
       * `preload="auto"` — a hint for the browser to fetch aggressively
       * so the reverse rAF phase has decoded frames to seek into. See
       * BAT-685 for the regression that made `preload="metadata"`
       * unviable.
       */
      preload="auto"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
