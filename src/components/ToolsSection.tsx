"use client";

import { TOOLS_LIST, type ToolIconKey } from "@/data/portfolio";

function ToolBrandIcon({ iconKey }: { iconKey: ToolIconKey }) {
  switch (iconKey) {
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M17.5 3.2 21 5v14l-3.5 1.8L8.8 13l-3.8 2.9L3 14.8V9.2l2-1.1L8.8 11l8.7-7.8Z"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M17.5 3.2v17.6" stroke="#2563EB" strokeWidth="1.7" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" stroke="#E2E8F0" strokeWidth="1.7" />
          <path
            d="M8.8 16V8.5l8 10.2M15.2 8.5v4.6"
            stroke="#F8FAFC"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#38BDF8" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill="#2563EB"
            fillOpacity="0.22"
            stroke="#3B82F6"
            strokeWidth="1.6"
          />
          <path
            d="M6.8 10.2h5.2M9.4 10.2v6.6M17.4 11.4c-.5-.8-1.3-1.2-2.2-1.2-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2.1 1.7 1.4.3 2.2.8 2.2 1.9 0 1.2-1 2-2.4 2-1.1 0-2-.4-2.6-1.2"
            stroke="#93C5FD"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill="#0EA5E9"
            fillOpacity="0.18"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 9.8v5.1c0 1.3-.7 2-1.9 2-.8 0-1.4-.3-1.8-.9M17.5 11.2c-.4-.8-1.1-1.2-2-1.2-1.1 0-1.9.6-1.9 1.5 0 .9.6 1.3 1.9 1.6 1.3.3 2.1.8 2.1 1.9 0 1.1-.9 1.9-2.2 1.9-1.1 0-1.9-.4-2.4-1.2"
            stroke="#BAE6FD"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M6.5 10.4c.8-2.6 2.5-3.9 5-3.9 3.2 0 3.7 2.4 5.4 2.8 1.2.3 2.2-.1 3.1-1.2-.8 2.6-2.5 3.9-5 3.9-3.2 0-3.7-2.4-5.4-2.8-1.2-.3-2.2.1-3.1 1.2Zm-2.5 5.4c.8-2.6 2.5-3.9 5-3.9 3.2 0 3.7 2.4 5.4 2.8 1.2.3 2.2-.1 3.1-1.2-.8 2.6-2.5 3.9-5 3.9-3.2 0-3.7-2.4-5.4-2.8-1.2-.3-2.2.1-3.1 1.2Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 20 12 4l8 16H4Z"
            stroke="#818CF8"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 20l4-8 4 8M10 16h4"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M5 4h14v5.5h-7L5 4Zm0 5.5h7l7 5.5H5V9.5Zm0 5.5h7v5.5L5 15Z"
            fill="#6366F1"
            fillOpacity="0.28"
            stroke="#818CF8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M4 16.5C7 16.5 8 7.5 12 7.5s5 9 8 9"
            stroke="#22D3EE"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7.5" r="2.2" fill="#38BDF8" />
          <circle cx="4" cy="16.5" r="1.8" fill="#6366F1" />
          <circle cx="20" cy="16.5" r="1.8" fill="#6366F1" />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "security":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 3 5 6v5.8c0 4.5 3 8.4 7 9.7 4-1.3 7-5.2 7-9.7V6l-7-3Z"
            fill="#0EA5E9"
            fillOpacity="0.16"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="m9.2 12 2 2 3.8-4"
            stroke="#BAE6FD"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4Z" fill="#F8FAFC" />
        </svg>
      );
    case "customrom":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="6.5"
            y="3"
            width="11"
            height="18"
            rx="2.5"
            fill="#10B981"
            fillOpacity="0.14"
            stroke="#34D399"
            strokeWidth="1.65"
          />
          <path
            d="M12.6 8.2 9.8 12.2h2.5l-.9 3.6 2.8-4h-2.5l.9-3.6Z"
            fill="#6EE7B7"
            stroke="#34D399"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <line
            x1="10.2"
            y1="18.2"
            x2="13.8"
            y2="18.2"
            stroke="#A7F3D0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "rootandroid":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="3"
            fill="#0284C7"
            fillOpacity="0.16"
            stroke="#38BDF8"
            strokeWidth="1.65"
          />
          <path
            d="M8.8 9.2 7.6 15.2M12.4 9.2l-1.2 6M6.8 10.9h6.8M6.4 13.5h6.8"
            stroke="#7DD3FC"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <line
            x1="14.8"
            y1="14.8"
            x2="17.8"
            y2="14.8"
            stroke="#22D3EE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "osint":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle
            cx="11"
            cy="11"
            r="6.5"
            fill="#6366F1"
            fillOpacity="0.16"
            stroke="#818CF8"
            strokeWidth="1.65"
          />
          <circle cx="11" cy="11" r="2.2" stroke="#38BDF8" strokeWidth="1.5" />
          <path
            d="M11 2.8v2.4M11 16.8v2.4M2.8 11h2.4M16.8 11h2.4M16 16l4.2 4.2"
            stroke="#A5B4FC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pentest":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 3 5 6v5.8c0 4.5 3 8.4 7 9.7 4-1.3 7-5.2 7-9.7V6l-7-3Z"
            fill="#06B6D4"
            fillOpacity="0.16"
            stroke="#22D3EE"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 11.4a2.5 2.5 0 1 1 5 0v1.2a2.5 2.5 0 1 1-5 0v-1.2Z"
            stroke="#A5F3FC"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 11.6h2M14.5 11.6h2M8.2 9.2l1.4.8M15.8 9.2l-1.4.8M8.2 14.4l1.4-.8M15.8 14.4l-1.4-.8"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function ToolsSection() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Heading */}
        <div
          data-swarm="tools-heading"
          className="mb-10 sm:mb-12"
        >
          <h2
            id="tools-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Tools &amp; Technologies
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            My Professional Skills
          </p>
        </div>

        {/* Responsive 4-Col Desktop / 2-Col Mobile Tools Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {TOOLS_LIST.map((tool, idx) => (
            <div
              key={tool.id}
              data-swarm={`tool-${idx}`}
              className="group relative flex items-center gap-3.5 overflow-hidden rounded-xl border border-white/10 bg-zinc-900/70 p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/60 hover:bg-zinc-900/95 hover:shadow-[0_0_28px_-6px_rgba(37,99,235,0.48)] sm:p-4"
            >
              {/* Subtle top-left blue hover glow inside card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-blue-500/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Dark Icon Box */}
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950/90 shadow-inner transition-all duration-300 group-hover:border-blue-400/45 group-hover:bg-[#091229]">
                <ToolBrandIcon iconKey={tool.iconKey} />
              </div>

              {/* Bold Name & Category */}
              <div className="relative z-10 min-w-0">
                <h3 className="truncate text-sm font-bold text-white transition-colors group-hover:text-sky-100 sm:text-[0.95rem]">
                  {tool.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-zinc-400 transition-colors group-hover:text-sky-300/80">
                  {tool.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
