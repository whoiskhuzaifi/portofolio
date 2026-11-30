"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FolderKanban, Home, Mail, User } from "lucide-react";
import { NAV_ITEMS, type NavItem } from "@/data/portfolio";

interface MacOSDockProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

const SPRING_CONFIG = { mass: 0.12, stiffness: 220, damping: 16 };
const BASE_SIZE = 44;
const MAGNIFIED_SIZE = 62;
const DISTANCE_RANGE = 135;

function DockIconGraphic({ id }: { id: string }) {
  switch (id) {
    case "home":
      return <Home className="h-5 w-5" aria-hidden="true" />;
    case "about":
      return <User className="h-5 w-5" aria-hidden="true" />;
    case "project":
      return <FolderKanban className="h-5 w-5" aria-hidden="true" />;
    case "contact":
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Home className="h-5 w-5" aria-hidden="true" />;
  }
}

function DockIconItem({
  item,
  mouseX,
  isActive,
  onNavigate,
  reducedMotion,
}: {
  item: NavItem;
  mouseX: MotionValue<number>;
  isActive: boolean;
  onNavigate: (href: string) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return Infinity;
    return val - (bounds.x + bounds.width / 2);
  });

  const targetSize = useTransform(
    distance,
    [-DISTANCE_RANGE, 0, DISTANCE_RANGE],
    [BASE_SIZE, reducedMotion ? BASE_SIZE : MAGNIFIED_SIZE, BASE_SIZE]
  );

  const size = useSpring(targetSize, SPRING_CONFIG);

  return (
    <div className="relative flex flex-col items-center">
      {/* Floating Tooltip Label */}
      <AnimatePresence>
        {hovered ? (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: -6, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.16 }}
            role="tooltip"
            className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-blue-400/30 bg-[#090d1a]/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.75)] backdrop-blur-md"
          >
            {item.label}
          </motion.span>
        ) : null}
      </AnimatePresence>

      {/* Spring-Magnified Dock Button */}
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        onClick={() => onNavigate(item.href)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Navigasi ke ${item.label}`}
        aria-current={isActive ? "page" : undefined}
        className={`relative flex cursor-pointer items-center justify-center rounded-xl border transition-colors duration-200 ${
          isActive
            ? "border-sky-400/60 bg-gradient-to-b from-blue-600/35 to-indigo-600/25 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.35)]"
            : "border-white/10 bg-zinc-900/90 text-zinc-300 hover:border-blue-400/50 hover:bg-blue-950/60 hover:text-white"
        }`}
      >
        <DockIconGraphic id={item.id} />
      </motion.button>

      {/* Active Cyan Indicator Dot */}
      <span
        aria-hidden="true"
        className={`mt-1 h-1 w-1 rounded-full transition-all duration-300 ${
          isActive
            ? "scale-100 bg-cyan-400 shadow-[0_0_8px_#38bdf8]"
            : "scale-0 bg-transparent"
        }`}
      />
    </div>
  );
}

export default function MacOSDock({
  activeSection,
  onNavigate,
}: MacOSDockProps) {
  const mouseX = useMotionValue(Infinity);
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <nav
      data-swarm="dock"
      aria-label="Quick Navigation Dock"
      onMouseMove={(e) => {
        mouseX.set(e.clientX);
      }}
      onMouseLeave={() => {
        mouseX.set(Infinity);
      }}
      className="fixed bottom-4 left-1/2 z-50 flex h-[64px] -translate-x-1/2 items-end gap-2.5 rounded-2xl border border-blue-400/25 bg-[#070b16]/85 px-3 pb-1.5 pt-2 shadow-[0_14px_44px_rgba(0,0,0,0.82),0_0_28px_rgba(37,99,235,0.2)] backdrop-blur-xl sm:bottom-5 sm:left-auto sm:right-6 sm:translate-x-0"
    >
      {NAV_ITEMS.map((item) => (
        <DockIconItem
          key={item.id}
          item={item}
          mouseX={mouseX}
          isActive={activeSection === item.id}
          onNavigate={onNavigate}
          reducedMotion={prefersReduced}
        />
      ))}
    </nav>
  );
}
