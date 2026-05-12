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
 *     (NOT via the `autoplay` attribute — see "reduced motion from
 *     first paint" below).
 *   - On `ended`: pause native playback and start a `requestAnimationFrame`
 *     loop that decrements `currentTime` by the frame's delta each tick.
 *   - When `currentTime <= 0`: stop the rAF loop and call `play()` to
 *     start the next forward phase.
 *
 * Accessibility:
 *   - `aria-hidden` — the video carries no semantic content.
 *   - `prefers-reduced-motion: reduce` → pause on the first frame and
 *     skip the rAF loop. **Reduced motion from first paint**: the
 *     `<video>` element omits the `autoplay` attribute, so the browser
 *     won't start motion before React's effect runs. The effect then
 *     decides whether to call `play()`. This avoids the race where a
 *     reduced-motion user sees a flash of motion before useEffect
 *     pauses the video.
 *   - The reduced-motion query is observed live: enabling reduced motion
 *     mid-session cancels any in-flight rAF, pauses, and resets to the
 *     first frame. Disabling it mid-session re-starts forward playback.
 *   - `MediaQueryList.addEventListener('change', ...)` is the modern API
 *     but older Safari/iOS (<14) only ship the deprecated
 *     `addListener`/`removeListener`. We feature-detect and use whichever
 *     is available.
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

type LegacyMediaQueryList = MediaQueryList & {
  addListener?: (listener: (event: MediaQueryListEvent) => void) => void;
  removeListener?: (listener: (event: MediaQueryListEvent) => void) => void;
};

function addMediaQueryListener(
  mql: MediaQueryList,
  listener: (event: MediaQueryListEvent) => void,
): () => void {
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", listener);
    return () => mql.removeEventListener("change", listener);
  }
  const legacy = mql as LegacyMediaQueryList;
  legacy.addListener?.(listener);
  return () => legacy.removeListener?.(listener);
}

export function PingPongVideo({ src, poster, className }: PingPongVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimestampRef = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = reducedMotionQuery.matches;

    const stopReverseLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimestampRef.current = null;
    };

    const reverseStep = (timestamp: number) => {
      // Guard against reduced motion flipping mid-frame: an rAF callback
      // can be in-flight when the media query changes. The change handler
      // cancels `rafRef.current`, but if we've already started executing
      // we'd otherwise re-schedule. Early-return here so the loop dies
      // cleanly.
      if (reducedMotionRef.current) {
        rafRef.current = null;
        lastTimestampRef.current = null;
        return;
      }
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

    const startForward = () => {
      if (reducedMotionRef.current) return;
      void video.play().catch(() => {
        /* Autoplay blocked — leave the still frame. */
      });
    };

    const stopAndRewind = () => {
      stopReverseLoop();
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // currentTime is unsettable in some odd states (detached, etc.) —
        // safe to ignore; the poster / current frame stays on screen.
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        stopAndRewind();
      } else {
        startForward();
      }
    };

    const handleEnded = () => {
      if (reducedMotionRef.current) return;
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
    const removeMediaListener = addMediaQueryListener(
      reducedMotionQuery,
      handleReducedMotionChange,
    );

    // Kick off the initial forward phase (deferred to effect time so
    // reduced-motion users never see motion).
    startForward();

    return () => {
      stopReverseLoop();
      video.removeEventListener("ended", handleEnded);
      removeMediaListener();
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
       * `preload="auto"` — a *hint* to the browser to fetch the file
       * aggressively (the spec leaves the actual policy to the UA; some
       * browsers still throttle on slow connections / Data Saver). The
       * reverse rAF phase seeks `currentTime` backward each frame, and
       * the browser only renders frames that are already decoded — so
       * we need the tail of the video buffered before reverse starts.
       * With `preload="metadata"` (which we tried in BAT-683 to save
       * bandwidth) the buffer stayed lean and reverse seeks landed on
       * un-decoded territory — `currentTime` decremented but the
       * visible frame froze mid-loop. `preload="auto"` makes the
       * populated-buffer case dramatically more likely, even though it
       * isn't a hard guarantee.
       *
       * Cost: reduced-motion users still trigger the auto preload and
       * download the ~4 MB file even though they never see motion.
       * Bandwidth optimisation belongs in a future PR (re-encode to a
       * smaller file, or render the <video> element conditionally on
       * `matchMedia('(prefers-reduced-motion: no-preference)').matches`
       * — both have trade-offs the current code can't make at SSR time).
       */
      preload="auto"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
