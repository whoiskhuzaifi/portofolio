"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SOCIAL_LINKS, type SocialLink } from "@/data/portfolio";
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
      timerRef.current = window.setTimeout(() => setCopiedHandle(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-seam relative overflow-hidden bg-base-100 py-28 md:py-36"
    >
      {/* Ambient Neon Volumetric Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/14 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel-red relative overflow-hidden rounded-[34px] p-8 sm:p-12 md:p-16"
        >
          {/* Decorative Moving Grid + HUD Corner Markers */}
          <div
            aria-hidden="true"
            className="cyber-grid pointer-events-none absolute inset-0 opacity-22"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-primary/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-primary/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-primary/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-primary/70"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/12 px-4 py-1.5">
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-primary status-xs animate-ping" />
                  <span className="status status-primary status-xs" />
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.32em] text-primary uppercase">
                  08 / CONTACT ME
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.3rem)] font-extrabold leading-[0.92] tracking-tighter text-base-content"
              >
                LET&apos;S <span className="ghost-red block">CONNECT</span>
              </h2>

              <p className="mt-6 max-w-md text-base font-light leading-relaxed text-base-content/78 sm:text-lg">
                Terbuka untuk bertukar ide, belajar bersama, dan membangun
                koneksi baru.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="badge badge-outline h-auto rounded-full border-white/15 bg-base-100/70 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] text-base-content/70 uppercase">
                  5 PUBLIC CHANNELS
                </span>
                <span className="badge badge-soft badge-primary h-auto rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.22em] uppercase">
                  JAKARTA, INDONESIA
                </span>
              </div>

              <p className="mt-8 font-mono-tech text-[10px] tracking-[0.28em] text-base-content/50 uppercase">
                SELECT A PLATFORM TO REACH OUT →
              </p>
            </div>

            {/* Right Interactive Magnetic Social Channel List */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              {SOCIAL_LINKS.map((social, idx) => {
                const isCopied = copiedHandle === social.handle;
                return (
                  <motion.div
                    key={social.name}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.52, delay: idx * 0.07 }}
                    className="flex items-center gap-2.5"
                  >
                    <MagneticButton
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      strength={0.1}
                      wrapperClassName="block flex-1 min-w-0"
                      cursorLabel="OPEN"
                      ariaLabel={`Kunjungi ${social.name} ${social.handle}`}
                      className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-base-100/85 px-5 py-4 transition-all duration-300 hover:border-primary hover:bg-[#1c050e]/90 hover:shadow-[0_0_34px_rgba(255,0,60,0.28)]"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-base-content transition-all duration-300 group-hover:border-primary/65 group-hover:bg-primary/16 group-hover:text-primary">
                          <SocialIcon iconKey={social.iconKey} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-base font-extrabold text-base-content">
                              {social.name}
                            </p>
                            <span className="badge badge-ghost badge-xs hidden font-mono-tech text-[9px] tracking-[0.14em] text-base-content/50 uppercase sm:inline-flex">
                              {social.tag}
                            </span>
                          </div>
                          <p className="truncate font-mono-tech text-xs text-base-content/58 transition-colors group-hover:text-base-content/90">
                            {social.handle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-5 w-5 shrink-0 text-base-content/45 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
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
                            ? "border-primary bg-primary/20 text-primary"
                            : "border-white/10 bg-base-100/80 text-base-content/60 hover:border-primary/60 hover:bg-primary/12 hover:text-primary"
                        }`}
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* DaisyUI Copy Feedback Toast */}
      <AnimatePresence>
        {copiedHandle && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.25 }}
            className="toast toast-end toast-bottom z-[85] mb-16 lg:mb-4"
          >
            <div
              role="status"
              className="alert border border-primary/45 bg-base-200/95 text-base-content shadow-[0_12px_36px_rgba(0,0,0,0.8),0_0_24px_rgba(255,0,60,0.28)] backdrop-blur-xl"
            >
              <Check className="h-4 w-4 text-primary" />
              <span className="font-mono-tech text-xs">
                Handle disalin: <strong className="text-primary">{copiedHandle}</strong>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
