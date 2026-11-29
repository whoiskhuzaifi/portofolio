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
  delay = 22,
  className = "",
  direction = "bottom",
  stepDuration = 0.28,
  animateOnMount = false,
}: BlurTextProps) {
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(animateOnMount || Boolean(prefersReduced));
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

      const trailingMatch = cleanWord.match(/^(.*?)\*([.,/#!$%^&*;:{}=\-_`~()]*)$/);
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
              <span className="font-serif italic text-[#F5F5F5]">{segment.word}</span>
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
            y: direction === "top" ? -18 : 18,
          }}
          animate={
            inView
              ? { filter: "blur(0px)", opacity: 1, y: 0 }
              : {
                  filter: "blur(8px)",
                  opacity: 0,
                  y: direction === "top" ? -18 : 18,
                }
          }
          transition={{
            duration: stepDuration,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {segment.isItalic ? (
            <span className="font-serif italic text-[#F5F5F5]">{segment.word}</span>
          ) : (
            segment.word
          )}
          {segment.punctuation}&nbsp;
        </motion.span>
      ))}
    </p>
  );
}
