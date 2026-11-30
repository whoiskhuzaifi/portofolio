"use client";

import { Heart, Mail } from "lucide-react";
import {
  SITE_CONFIG,
  SOCIAL_LINKS,
  SPECIAL_THANKS_LINES,
  type SocialLink,
} from "@/data/portfolio";

interface FooterProps {
  onNavigate: (href: string) => void;
}

function FooterSocialIcon({ iconKey }: { iconKey: SocialLink["iconKey"] }) {
  switch (iconKey) {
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
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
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
    case "mail":
      return <Mail className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 mt-8 border-t border-white/[0.08] bg-[#060810]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-12 sm:px-10 sm:pb-14 lg:px-12">
        {/* Authentic Gratitude Strip from Profile.md */}
        <div
          id="special-thanks"
          data-swarm="thanks-box"
          className="mb-10 rounded-2xl border border-blue-500/20 bg-zinc-900/45 p-5 sm:p-6"
        >
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-sky-300 uppercase">
            <Heart
              className="h-3.5 w-3.5 fill-sky-400 text-sky-400"
              aria-hidden="true"
            />
            <span>Special Thanks</span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed text-zinc-400 sm:grid-cols-2 sm:gap-x-8">
            {SPECIAL_THANKS_LINES.map((line, i) => (
              <p key={i} data-scroll-thanks-line>
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Minimal React Bits Footer Bar (Left Brand, Center Socials, Right Reserve for Dock) */}
        <div
          data-swarm="footer-bar"
          className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:pr-56"
        >
          {/* Left: Portofolio Brand */}
          <div className="text-center sm:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#home");
              }}
              className="text-xl font-extrabold tracking-tight text-white transition-colors hover:text-sky-300"
            >
              {SITE_CONFIG.brand}
            </a>
            <p className="mt-1 text-xs text-zinc-500">
              © 2026 {SITE_CONFIG.owner}
            </p>
          </div>

          {/* Center: Social Media Icons */}
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => {
              const isExternal = social.url.startsWith("http");
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={`${social.name} (${social.handle})`}
                  title={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80 text-zinc-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/55 hover:bg-blue-500/15 hover:text-sky-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                >
                  <FooterSocialIcon iconKey={social.iconKey} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
