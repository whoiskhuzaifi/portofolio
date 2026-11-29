"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import SplitText from "./SplitText";
import ProfileCard from "./ProfileCard";

interface HeroProps {
  ready: boolean;
  onNavigate: (href: string) => void;
}

export default function Hero({ ready, onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Hero Section"
      className="relative flex min-h-[100dvh] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Quote Pill, SplitText Heading, Bio & Action Buttons */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Pill Badge with Mini Avatar + Short Quote */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 inline-flex max-w-full items-center gap-3 rounded-2xl border border-white/12 bg-zinc-900/75 px-3.5 py-2 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            >
              <div className="h-8 w-8 shrink-0 overflow-hidden rounded-xl border border-sky-400/35 bg-zinc-800">
                <img
                  src={SITE_CONFIG.assets.portrait}
                  alt={SITE_CONFIG.displayName}
                  className="h-full w-full scale-[2.2] object-cover object-[71%_21%]"
                />
              </div>
              <span className="text-xs font-medium text-zinc-200 sm:text-sm">
                &ldquo;{SITE_CONFIG.heroQuote}&rdquo;
              </span>
            </motion.div>

            {/* Large White Bold Heading with SplitText Entrance */}
            <div className="[perspective:900px]">
              <SplitText
                text={`Hi I'm ${SITE_CONFIG.owner}`}
                highlightText={SITE_CONFIG.owner}
                highlightClassName="bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent"
                ready={ready}
                delay={0.025}
                className="text-4xl font-black tracking-tight leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]"
              />
            </div>

            {/* Concise 3-Line Light-Gray Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={
                ready
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 18, filter: "blur(6px)" }
              }
              transition={{
                duration: 0.65,
                delay: 0.42,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            {/* Action Buttons: Download CV & Explore My Projects */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{
                duration: 0.6,
                delay: 0.56,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={SITE_CONFIG.cvPath}
                download={SITE_CONFIG.cvFilename}
                className="rb-btn-dark inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate("#project")}
                className="rb-btn-accent group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Explore My Projects</span>
                <ArrowRight
                  className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Holographic 3D Tilt Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={
              ready
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.94, y: 24 }
            }
            transition={{
              duration: 0.75,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <ProfileCard onContactClick={() => onNavigate("#contact")} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
