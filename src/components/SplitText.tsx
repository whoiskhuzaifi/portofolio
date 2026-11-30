"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

interface SplitTextProps {
  text: string;
  className?: string;
  highlightText?: string;
  highlightClassName?: string;
  ready?: boolean;
  delay?: number;
  instant?: boolean;
}

export default function SplitText({
  text,
  className = "",
  highlightText,
  highlightClassName = "bg-gradient-to-r from-white via-sky-200 to-cyan-400 bg-clip-text text-transparent",
  ready = true,
  delay = 0.035,
  instant = false,
}: SplitTextProps) {
  const prefersReduced = useReducedMotion();

  const words = useMemo(() => {
    const highlightLower = highlightText?.toLowerCase();
    return text.split(" ").map((word) => ({
      word,
      isHighlight: highlightLower
        ? highlightLower.includes(word.toLowerCase())
        : false,
    }));
  }, [text, highlightText]);

  if (prefersReduced || instant) {
    return (
      <h1 className={className}>
        {words.map((item, idx) => (
          <span
            key={idx}
            className={item.isHighlight ? highlightClassName : undefined}
          >
            {item.word}
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h1>
    );
  }

  let charCounter = 0;

  return (
    <h1 className={className} aria-label={text}>
      {words.map((item, wIdx) => {
        const chars = Array.from(item.word);
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const idx = charCounter++;
              return (
                <motion.span
                  key={cIdx}
                  aria-hidden="true"
                  className={`inline-block ${item.isHighlight ? highlightClassName : ""}`}
                  initial={{
                    opacity: 0,
                    y: 28,
                    filter: "blur(8px)",
                    rotateX: -28,
                  }}
                  animate={
                    ready
                      ? {
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                          rotateX: 0,
                        }
                      : {
                          opacity: 0,
                          y: 28,
                          filter: "blur(8px)",
                          rotateX: -28,
                        }
                  }
                  transition={{
                    duration: 0.55,
                    delay: idx * delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 ? (
              <span aria-hidden="true" className="inline-block">
                &nbsp;
              </span>
            ) : null}
          </span>
        );
      })}
    </h1>
  );
}
