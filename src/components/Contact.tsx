"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SOCIAL_LINKS, type SocialLink } from "@/data/portfolio";
import LiquidGlassCard from "./LiquidGlassCard";
import MagneticButton from "./MagneticButton";

function SocialIcon({ iconKey }: { iconKey: SocialLink["iconKey"] }) {
  switch (iconKey) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "threads":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12a7 7 0 1 0-7 7c2.9 0 5-1.5 5-4.2 0-2.5-1.8-4-4.2-4-2 0-3.3 1.2-3.3 2.8 0 1.4 1 2.4 2.5 2.4 1.4 0 2.3-.9 2.5-2.1" />
          <path d="M14.5 11.4c0-2.1-1-3.4-2.8-3.4-1.3 0-2.3.6-2.9 1.6" />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
  }
}

export default function Contact() {
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedHandle(handle);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedHandle(null), 2400);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-seam relative overflow-hidden bg-[#02040a]/45 py-28 md:py-36"
    >
      {/* Ambient Aurora Volumetric Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#1e3a8a]/28 via-[#2563eb]/20 to-[#06b6d4]/20 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <LiquidGlassCard
            variant="elevated"
            spotlightSize={640}
            className="rounded-[34px] p-8 sm:p-12 md:p-16"
          >
            {/* Decorative Aurora Grid + Optical Corner Markers */}
            <div
              aria-hidden="true"
              className="aurora-grid pointer-events-none absolute inset-0 opacity-24"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-[#38bdf8]/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-[#38bdf8]/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-[#2563eb]/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-[#2563eb]/70"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Copy Column */}
              <div className="lg:col-span-6">
                <div className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1.5">
                  <span className="inline-grid *:[grid-area:1/1]">
                    <span className="status status-info status-xs animate-ping motion-reduce:animate-none" />
                    <span className="status status-info status-xs" />
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.32em] text-[#38bdf8] uppercase">
                    08 / CONTACT ME
                  </span>
                </div>

                <h2
                  id="contact-heading"
                  className="text-balance-heading mt-6 font-display text-[clamp(2.6rem,6.5vw,5.3rem)] font-extrabold leading-[0.92] tracking-tighter text-[#f8fafc]"
                >
                  LET&apos;S{" "}
                  <span className="ghost-aurora block">CONNECT</span>
                </h2>

                <p className="mt-6 max-w-md text-base font-normal leading-relaxed text-[#cbd5e1] sm:text-lg">
                  Terbuka untuk bertukar ide, belajar bersama, dan membangun
                  koneksi baru.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="badge badge-outline h-auto rounded-full border-sky-200/20 bg-[#02040a]/70 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-[#cbd5e1] uppercase">
                    5 PUBLIC CHANNELS
                  </span>
                  <span className="badge badge-soft badge-info h-auto rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] uppercase">
                    JAKARTA, INDONESIA
                  </span>
                </div>

                <p className="mt-8 font-mono-tech text-[10px] tracking-[0.28em] text-[#94a3b8] uppercase">
                  SELECT A PLATFORM TO REACH OUT →
                </p>
              </div>

              {/* Right Interactive Magnetic Liquid Glass Social Channel List */}
              <div className="flex flex-col gap-3.5 lg:col-span-6">
                {SOCIAL_LINKS.map((social, idx) => {
                  const isCopied = copiedHandle === social.handle;
                  return (
                    <motion.div
                      key={social.name}
                      initial={{ opacity: 0, x: 22 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center gap-2.5"
                    >
                      <MagneticButton
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        strength={0.09}
                        wrapperClassName="block flex-1 min-w-0"
                        cursorLabel="OPEN"
                        ariaLabel={`Kunjungi ${social.name} ${social.handle}`}
                        className="liquid-glass aurora-border-hover group flex w-full items-center justify-between rounded-2xl px-5 py-4 transition-all duration-300"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-200/15 bg-sky-400/[0.05] text-[#e2e8f0] transition-all duration-300 group-hover:border-[#38bdf8]/70 group-hover:bg-[#2563eb]/22 group-hover:text-[#38bdf8]">
                            <SocialIcon iconKey={social.iconKey} />
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-display text-base font-extrabold text-[#f8fafc]">
                                {social.name}
                              </p>
                              <span className="badge badge-ghost badge-xs hidden font-mono-tech text-[9px] tracking-[0.14em] text-[#94a3b8] uppercase sm:inline-flex">
                                {social.tag}
                              </span>
                            </div>
                            <p className="truncate font-mono-tech text-xs text-[#94a3b8] transition-colors group-hover:text-[#e2e8f0]">
                              {social.handle}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 text-[#94a3b8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38bdf8]"
                          aria-hidden="true"
                        />
                      </MagneticButton>

                      <div
                        className="tooltip tooltip-left"
                        data-tip={isCopied ? "Tersalin!" : "Salin handle"}
                      >
                        <button
                          type="button"
                          onClick={() => handleCopy(social.handle)}
                          aria-label={`Salin handle ${social.name} ${social.handle}`}
                          className={`btn btn-square h-[74px] w-12 rounded-2xl border transition-all duration-300 ${
                            isCopied
                              ? "border-[#38bdf8] bg-[#2563eb]/28 text-[#38bdf8] shadow-[0_0_24px_rgba(56,189,248,0.3)]"
                              : "liquid-glass-btn-ghost text-[#94a3b8] hover:text-[#38bdf8]"
                          }`}
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </LiquidGlassCard>
        </motion.div>
      </div>

      {/* Liquid Glass Copy Feedback Toast */}
      <AnimatePresence>
        {copiedHandle && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="toast toast-end toast-bottom z-[85] mb-16 lg:mb-4"
          >
            <div
              role="status"
              aria-live="polite"
              className="alert liquid-glass-elevated border-[#38bdf8]/50 text-[#f8fafc]"
            >
              <Check
                className="h-4 w-4 text-[#38bdf8]"
                aria-hidden="true"
              />
              <span className="font-mono-tech text-xs">
                Handle disalin:{" "}
                <strong className="text-[#38bdf8]">{copiedHandle}</strong>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
