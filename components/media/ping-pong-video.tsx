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
 *   - Forward phase: native `<video autoPlay>` playback.
 *   - On `ended`: pause native playback and start a `requestAnimationFrame`
 *     loop that decrements `currentTime` by the frame's delta each tick.
 *   - When `currentTime <= 0`: stop the rAF loop and call `play()` to
 *     start the next forward phase.
 *
 * Accessibility:
 *   - `aria-hidden` — the video carries no semantic content.
 *   - `prefers-reduced-motion: reduce` → pause on the first frame and
 *     skip the rAF loop. The poster image (or first decoded frame) stays
 *     visible as a still backdrop.
 *
 * Autoplay rules:
 *   - `muted` + `playsInline` + `autoPlay` is the modern combo that lets
 *     iOS Safari, Android Chrome, and desktop browsers all start playback
 *     without a user gesture. Removing any of the three breaks at least
 *     one of those.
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

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const stopReverseLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
    };

    const handleReducedMotion = () => {
      if (reducedMotionQuery.matches) {
        stopReverseLoop();
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          // currentTime is unsettable in some odd states (e.g. detached),
          // safe to ignore — the poster frame stays.
        }
      }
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
      if (reducedMotionQuery.matches) return;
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
    reducedMotionQuery.addEventListener("change", handleReducedMotion);
    handleReducedMotion();

    return () => {
      stopReverseLoop();
      video.removeEventListener("ended", handleEnded);
      reducedMotionQuery.removeEventListener("change", handleReducedMotion);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-hidden
      muted
      playsInline
      autoPlay
      preload="auto"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
