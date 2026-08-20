"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

const genres = [
  { label: "DRAMA", x: 20, y: 30 },
  { label: "ACTION", x: 80, y: 28 },
  { label: "COMEDY", x: 82, y: 68 },
  { label: "HORROR", x: 18, y: 70 },
  { label: "SCI-FI", x: 50, y: 18 },
  { label: "ROMANCE", x: 52, y: 82 },
];

export default function MovieDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-12, 12]),
    {
      stiffness: 55,
      damping: 24,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-8, 8]),
    {
      stiffness: 55,
      damping: 24,
    }
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ x, y }}
      >
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="movie-glow">
              <feGaussianBlur stdDeviation="1.1" />
            </filter>
          </defs>

          {/* neural classification paths */}
          {genres.map((genre, index) => (
            <motion.path
              key={genre.label}
              d={`
                M 50 50
                C ${50 + (genre.x - 50) * .25} ${
                  50 + (genre.y - 50) * .15
                },
                ${50 + (genre.x - 50) * .7} ${
                  50 + (genre.y - 50) * .7
                },
                ${genre.x} ${genre.y}
              `}
              fill="none"
              stroke={accent}
              strokeWidth=".28"
              opacity=".28"
              strokeDasharray="1 2"
              animate={{
                strokeDashoffset: [0, -12],
              }}
              transition={{
                duration: 4 + index * .3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          {/* classification core */}
          <motion.circle
            cx="50"
            cy="50"
            r="7"
            fill={accent}
            filter="url(#movie-glow)"
            animate={{
              r: [7, 9, 7],
              opacity: [.75, 1, .75],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />

          <circle
            cx="50"
            cy="50"
            r="12"
            fill="none"
            stroke={accent}
            strokeWidth=".25"
            opacity=".3"
          />

          {/* genre clusters */}
          {genres.map((genre, index) => (
            <motion.g
              key={`genre-${genre.label}`}
              animate={{
                opacity: [.35, .8, .35],
              }}
              transition={{
                duration: 3 + index * .3,
                repeat: Infinity,
              }}
            >
              <circle
                cx={genre.x}
                cy={genre.y}
                r="1.8"
                fill={accent}
              />

              <circle
                cx={genre.x}
                cy={genre.y}
                r="4"
                fill="none"
                stroke={accent}
                strokeWidth=".18"
                opacity=".25"
              />
            </motion.g>
          ))}

          {/* incoming features */}
          {Array.from({ length: 18 }).map((_, index) => {
            const angle = (index / 18) * Math.PI * 2;
            const startX = 50 + Math.cos(angle) * 38;
            const startY = 50 + Math.sin(angle) * 38;

            return (
              <motion.circle
                key={index}
                r=".55"
                fill={accent}
                animate={{
                  cx: [startX, 50],
                  cy: [startY, 50],
                  opacity: [0, .7, 0],
                }}
                transition={{
                  duration: 2.2,
                  delay: index * .12,
                  repeat: Infinity,
                }}
              />
            );
          })}
        </svg>
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Features · Classification · Genre
        </span>
      </div>
    </div>
  );
}