"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  direction?: "top" | "bottom";
  stepDuration?: number;
  animateOnMount?: boolean;
}

interface WordSegment {
  word: string;
  punctuation: string;
  isItalic: boolean;
}

export default function BlurText({
  text = "",
  delay = 18,
  className = "",
  direction = "bottom",
  stepDuration = 0.28,
  animateOnMount = false,
}: BlurTextProps) {
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(
    animateOnMount || Boolean(prefersReduced)
  );
  const ref = useRef<HTMLParagraphElement | null>(null);

  const segments = useMemo<WordSegment[]>(() => {
    let inItalic = false;
    return text.split(" ").map((raw) => {
      let currentItalic = inItalic;
      let cleanWord = raw;
      let punctuation = "";

      if (cleanWord.startsWith("*")) {
        cleanWord = cleanWord.slice(1);
        inItalic = true;
        currentItalic = true;
      }

      const trailingMatch = cleanWord.match(
        /^(.*?)\*([.,/#!$%^&*;:{}=\-_`~()]*)$/
      );
      if (trailingMatch) {
        cleanWord = trailingMatch[1];
        punctuation = trailingMatch[2];
        inItalic = false;
      }

      return { word: cleanWord, punctuation, isItalic: currentItalic };
    });
  }, [text]);

  useEffect(() => {
    if (animateOnMount || prefersReduced) {
      setInView(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animateOnMount, prefersReduced]);

  if (prefersReduced) {
    return (
      <p ref={ref} className={className}>
        {segments.map((segment, index) => (
          <span key={index}>
            {segment.isItalic ? (
              <span className="font-serif italic text-[#38bdf8]">
                {segment.word}
              </span>
            ) : (
              segment.word
            )}
            {segment.punctuation}{" "}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {segments.map((segment, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{
            filter: "blur(8px)",
            opacity: 0,
            y: direction === "top" ? -14 : 14,
          }}
          animate={
            inView
              ? { filter: "blur(0px)", opacity: 1, y: 0 }
              : {
                  filter: "blur(8px)",
                  opacity: 0,
                  y: direction === "top" ? -14 : 14,
                }
          }
          transition={{
            duration: stepDuration,
            delay: (index * delay) / 1000,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {segment.isItalic ? (
            <span className="font-serif italic text-[#e0f2fe] drop-shadow-[0_0_16px_rgba(56,189,248,0.48)]">
              {segment.word}
            </span>
          ) : (
            segment.word
          )}
          {segment.punctuation}&nbsp;
        </motion.span>
      ))}
    </p>
  );
}
