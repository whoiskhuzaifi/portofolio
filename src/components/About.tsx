"use client";

import dynamic from "next/dynamic";
import {
  ABOUT_PARAGRAPHS,
  ABOUT_STATS,
  ABOUT_TAGLINE,
  SITE_CONFIG,
} from "@/data/portfolio";
import BlurText from "./BlurText";
import CountUp from "./CountUp";

const Lanyard3D = dynamic(() => import("./Lanyard3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[430px] w-full items-center justify-center sm:h-[490px] lg:h-[520px]">
      <div className="flex flex-col items-center gap-3 text-zinc-500">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/30 border-t-cyan-400" />
        <span className="font-mono text-xs tracking-widest uppercase">
          Loading 3D Lanyard...
        </span>
      </div>
    </div>
  ),
});

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div
          data-swarm="about-shell"
          className="relative overflow-hidden rounded-3xl border border-blue-500/40 bg-[#070b16]/90 shadow-[0_0_70px_-18px_rgba(37,99,235,0.42),0_0_32px_-8px_rgba(99,102,241,0.28)] backdrop-blur-xl"
        >
          {/* Subtle top specular line & inner ambient aurora */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/15 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-indigo-600/15 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Column: About Me Narrative + BlurText + CountUp Stats */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:border-r lg:border-white/[0.08] lg:p-12">
              <div>
                <h2
                  id="about-heading"
                  data-swarm="about-heading"
                  className="inline-block text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  About Me
                </h2>

                {/* Authentic BlurText Reveal Paragraphs */}
                <div data-swarm="about-body" className="mt-6 space-y-4">
                  {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                    <BlurText
                      key={idx}
                      text={paragraph}
                      delay={16}
                      stepDuration={0.34}
                      className="text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7"
                    />
                  ))}
                </div>

                {/* Compact Authentic Campus Emblems */}
                <div
                  data-swarm="about-badges"
                  className="mt-7 flex flex-wrap items-center gap-3"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/75 px-3.5 py-1.5">
                    <img
                      src={SITE_CONFIG.assets.unpamLogo}
                      alt="Logo Universitas Pamulang"
                      className="h-5 w-5 rounded-full object-cover"
                    />
                    <span className="text-xs font-medium text-zinc-200">
                      {SITE_CONFIG.university}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-zinc-900/75 px-3.5 py-1.5">
                    <img
                      src={SITE_CONFIG.assets.ppknLogo}
                      alt="Logo Program Studi PPKn"
                      className="h-5 w-5 rounded-full object-cover"
                    />
                    <span className="text-xs font-medium text-zinc-200">
                      FKIP · PPKn
                    </span>
                  </div>
                </div>
              </div>

              {/* CountUp Stats + Tagline */}
              <div
                data-swarm="about-stats"
                className="mt-10 border-t border-white/[0.08] pt-8"
              >
                <div className="flex flex-wrap items-center gap-10 sm:gap-14">
                  {ABOUT_STATS.map((stat) => (
                    <div key={stat.label}>
                      <div className="flex items-baseline text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        <CountUp
                          to={stat.value}
                          duration={1.5}
                          className="text-white"
                        />
                        <span className="ml-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                          {stat.suffix}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-zinc-400 sm:text-sm">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-xs italic text-zinc-400 sm:text-sm">
                  {ABOUT_TAGLINE}
                </p>
              </div>
            </div>

            {/* Right Column: Interactive 3D Physics Lanyard ID Card */}
            <div
              data-swarm="about-lanyard"
              className="relative flex flex-col items-center justify-center border-t border-white/[0.08] bg-gradient-to-b from-blue-950/20 via-[#050814]/40 to-indigo-950/20 lg:col-span-5 lg:border-t-0"
            >
              <Lanyard3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
