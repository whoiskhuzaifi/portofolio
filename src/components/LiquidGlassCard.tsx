"use client";

import {
  useCallback,
  useRef,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from "react";

interface LiquidGlassCardProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  variant?: "default" | "elevated";
  tilt?: boolean;
  maxTilt?: number;
  spotlightSize?: number;
  interactive?: boolean;
}

export default function LiquidGlassCard({
  children,
  className = "",
  variant = "default",
  tilt = false,
  maxTilt = 5.5,
  spotlightSize = 420,
  interactive = true,
  onMouseMove,
  onMouseLeave,
  style,
  ...rest
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const rimRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      onMouseMove?.(e);
      if (!interactive) return;

      const card = cardRef.current;
      if (!card) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / (rect.width || 1)) * 100;
      const py = (y / (rect.height || 1)) * 100;

      if (spotRef.current) {
        spotRef.current.style.opacity = "1";
        spotRef.current.style.background = `radial-gradient(${spotlightSize}px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.18), rgba(37, 99, 235, 0.1) 42%, transparent 72%)`;
      }

      if (rimRef.current) {
        rimRef.current.style.opacity = "1";
        rimRef.current.style.background = `radial-gradient(${Math.round(spotlightSize * 0.72)}px circle at ${x}px ${y}px, rgba(186, 230, 253, 0.48), rgba(56, 189, 248, 0.24) 40%, transparent 72%)`;
      }

      if (tilt) {
        const rx = ((py - 50) / 50) * -maxTilt;
        const ry = ((px - 50) / 50) * maxTilt;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      }
    },
    [interactive, maxTilt, onMouseMove, spotlightSize, tilt]
  );

  const handleMouseLeave = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      onMouseLeave?.(e);
      if (spotRef.current) {
        spotRef.current.style.opacity = "0";
      }
      if (rimRef.current) {
        rimRef.current.style.opacity = "0";
      }
      if (tilt && cardRef.current) {
        cardRef.current.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
      }
    },
    [onMouseLeave, tilt]
  );

  const surfaceClass =
    variant === "elevated" ? "liquid-glass-elevated" : "liquid-glass";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${surfaceClass} group relative overflow-hidden ${className}`}
      style={{
        ...(tilt
          ? {
              transition:
                "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease",
              willChange: "transform",
            }
          : {}),
        ...style,
      }}
      {...rest}
    >
      {/* Top Specular Glass Horizon Glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-sky-200/45 to-transparent"
      />

      {/* Cursor-Tracked Liquid Optical Spotlight */}
      {interactive && (
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
        />
      )}

      {/* Cursor-Tracked Prismatic Rim Refraction */}
      {interactive && (
        <div
          ref={rimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-[1px] opacity-0 transition-opacity duration-300 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
        />
      )}

      {children}
    </div>
  );
}
