"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS, type SocialLink } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

function SocialIcon({ iconKey }: { iconKey: SocialLink["iconKey"] }) {
  switch (iconKey) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "threads":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-7 7c2.9 0 5-1.5 5-4.2 0-2.5-1.8-4-4.2-4-2 0-3.3 1.2-3.3 2.8 0 1.4 1 2.4 2.5 2.4 1.4 0 2.3-.9 2.5-2.1" />
          <path d="M14.5 11.4c0-2.1-1-3.4-2.8-3.4-1.3 0-2.3.6-2.9 1.6" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
  }
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-28 md:py-36"
    >
      {/* Ambient Neon Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF2020]/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel-red relative overflow-hidden rounded-[32px] p-8 sm:p-12 md:p-16"
        >
          {/* Decorative Grid Accent */}
          <div
            aria-hidden="true"
            className="cyber-grid pointer-events-none absolute inset-0 opacity-20"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF3333] shadow-[0_0_10px_#FF3333]" />
                <span className="font-mono-tech text-xs tracking-[0.34em] text-[#FF3333] uppercase">
                  08 / CONTACT ME
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mt-5 font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-extrabold leading-[0.92] tracking-tighter text-[#F5F5F5]"
              >
                LET&apos;S{" "}
                <span className="ghost-red block">CONNECT</span>
              </h2>

              <p className="mt-6 max-w-md text-base sm:text-lg font-light leading-relaxed text-[#F5F5F5]/75">
                Terbuka untuk bertukar ide, belajar bersama, dan membangun koneksi baru.
              </p>

              <p className="mt-8 font-mono-tech text-[10px] tracking-[0.28em] text-[#888888] uppercase">
                SELECT A PLATFORM TO REACH OUT →
              </p>
            </div>

            {/* Right Magnetic Social Links Grid */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              {SOCIAL_LINKS.map((social, idx) => (
                <motion.div
                  key={social.name}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <MagneticButton
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    strength={0.12}
                    ariaLabel={`Kunjungi ${social.name} ${social.handle}`}
                    className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#0A0A0A]/90 px-6 py-4 transition-all duration-300 hover:border-[#FF3333] hover:bg-[#1A0606]/90 hover:shadow-[0_0_32px_rgba(255,32,32,0.28)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#F5F5F5] transition-all duration-300 group-hover:border-[#FF3333]/60 group-hover:bg-[#FF2020]/15 group-hover:text-[#FF3333]">
                        <SocialIcon iconKey={social.iconKey} />
                      </span>
                      <div>
                        <p className="font-display text-base font-bold text-[#F5F5F5]">
                          {social.name}
                        </p>
                        <p className="font-mono-tech text-xs text-[#888888] transition-colors group-hover:text-[#F5F5F5]/80">
                          {social.handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-5 w-5 text-[#888888] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF3333]" />
                  </MagneticButton>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
