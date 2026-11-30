"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface BackgroundMusicPlayerProps {
  /** Flips true after the initial Swarm Tour finishes (triggers auto-play once) */
  readyToPlay: boolean;
  /** True while Swarm Tour (or replay) is currently active */
  swarmActive: boolean;
}

const TARGET_VOLUME = 0.45;
const DUCKED_VOLUME = 0.16;

export default function BackgroundMusicPlayer({
  readyToPlay,
  swarmActive,
}: BackgroundMusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const hasTriggeredInitialRef = useRef(false);
  const userPausedRef = useRef(false);
  const unlockedByGestureRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);

  const fadeVolumeTo = useCallback((target: number, durationMs = 950) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeRafRef.current) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = 0;
    }

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const p = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      const eased = 1 - Math.pow(1 - p, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (p < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step);
      } else {
        fadeRafRef.current = 0;
      }
    };

    fadeRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const attemptPlay = useCallback(
    async (fadeIn = true): Promise<boolean> => {
      const audio = audioRef.current;
      if (!audio) return false;

      try {
        if (fadeIn && audio.paused) {
          audio.volume = 0.01;
        }
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
        if (fadeIn) {
          fadeVolumeTo(TARGET_VOLUME, 1250);
        }
        return true;
      } catch {
        // Browser blocked unmuted autoplay without prior user gesture
        setIsPlaying(false);
        setAwaitingGesture(true);
        return false;
      }
    },
    [fadeVolumeTo, isMuted]
  );

  // Silently prime/unlock HTMLAudioElement if the user clicks or presses a key during Swarm Tour
  useEffect(() => {
    if (readyToPlay || unlockedByGestureRef.current) return;

    const primeOnEarlyGesture = () => {
      const audio = audioRef.current;
      if (!audio || unlockedByGestureRef.current) return;
      unlockedByGestureRef.current = true;

      const prevMuted = audio.muted;
      audio.muted = true;
      audio.volume = 0;
      void audio
        .play()
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = prevMuted;
        })
        .catch(() => {
          audio.muted = prevMuted;
          unlockedByGestureRef.current = false;
        });
    };

    window.addEventListener("pointerdown", primeOnEarlyGesture, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", primeOnEarlyGesture, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("pointerdown", primeOnEarlyGesture, true);
      window.removeEventListener("keydown", primeOnEarlyGesture, true);
    };
  }, [readyToPlay]);

  // Automatically start background music the moment initial Swarm Tour completes
  useEffect(() => {
    if (!readyToPlay || hasTriggeredInitialRef.current || userPausedRef.current) {
      return;
    }
    hasTriggeredInitialRef.current = true;
    void attemptPlay(true);
  }, [readyToPlay, attemptPlay]);

  // If browser autoplay policy blocked initial playback, start smoothly on the very first click/tap/keypress
  useEffect(() => {
    if (!awaitingGesture || userPausedRef.current) return;

    const unlockAndPlay = () => {
      if (userPausedRef.current) return;
      void attemptPlay(true);
    };

    window.addEventListener("pointerdown", unlockAndPlay, {
      once: true,
      capture: true,
    });
    window.addEventListener("keydown", unlockAndPlay, {
      once: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("pointerdown", unlockAndPlay, true);
      window.removeEventListener("keydown", unlockAndPlay, true);
    };
  }, [awaitingGesture, attemptPlay]);

  // Duck volume subtly during Swarm Replay, then swell back smoothly when replay finishes
  useEffect(() => {
    if (!hasTriggeredInitialRef.current || !isPlaying) return;
    if (swarmActive) {
      fadeVolumeTo(DUCKED_VOLUME, 450);
    } else {
      fadeVolumeTo(TARGET_VOLUME, 700);
    }
  }, [swarmActive, isPlaying, fadeVolumeTo]);

  // Keep state synced with native audio events & clean up RAF on unmount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      if (fadeRafRef.current) {
        window.cancelAnimationFrame(fadeRafRef.current);
      }
    };
  }, []);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      setAwaitingGesture(false);
      audio.pause();
    } else {
      userPausedRef.current = false;
      void attemptPlay(true);
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audio.muted = nextMuted;
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={SITE_CONFIG.assets.bgm}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />

      {readyToPlay && !swarmActive ? (
        <div
          role="region"
          aria-label="Pemutar musik latar"
          className="fixed bottom-[86px] left-4 z-40 flex items-center gap-2 rounded-full border border-blue-400/25 bg-[#070b16]/85 p-1.5 pr-3 text-xs text-zinc-100 shadow-[0_14px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(37,99,235,0.2)] backdrop-blur-xl transition-all duration-300 hover:border-sky-400/50 sm:bottom-5 sm:left-6 sm:z-50"
        >
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
            title={isPlaying ? "Pause BGM" : "Play BGM"}
            className={`relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 ${
              isPlaying
                ? "border-cyan-400/60 bg-gradient-to-br from-blue-600/45 to-cyan-500/35 text-cyan-200 shadow-[0_0_18px_rgba(56,189,248,0.45)]"
                : awaitingGesture
                  ? "border-sky-400/60 bg-blue-600/30 text-sky-200 animate-pulse"
                  : "border-white/15 bg-zinc-900/90 text-zinc-300 hover:border-sky-400/50 hover:text-white"
            }`}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>

          {/* Animated 4-Bar Equalizer + Label */}
          <div className="flex items-center gap-2">
            <div
              aria-hidden="true"
              className="flex h-3.5 items-end gap-[2.5px]"
            >
              {[0, 0.22, 0.1, 0.34].map((delay, i) => (
                <span
                  key={i}
                  className={`w-[2.5px] rounded-full transition-colors ${
                    isPlaying && !isMuted
                      ? "bgm-eq-bar bg-gradient-to-t from-blue-500 to-cyan-300"
                      : "bg-zinc-600"
                  }`}
                  style={{
                    height: i % 2 === 0 ? "13px" : "9px",
                    animationDelay: `${delay}s`,
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col leading-tight">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                {awaitingGesture ? "Tap for Audio" : isPlaying ? "Now Playing" : "BGM Paused"}
              </span>
              <span className="max-w-[110px] truncate text-[11px] font-medium text-zinc-300 sm:max-w-[136px]">
                Background Music
              </span>
            </div>
          </div>

          {/* Mute Toggle */}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Bunyikan musik latar" : "Bisukan musik latar"}
            title={isMuted ? "Unmute" : "Mute"}
            className="ml-0.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-sky-400/45 hover:text-white"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            )}
          </button>
        </div>
      ) : null}
    </>
  );
}
