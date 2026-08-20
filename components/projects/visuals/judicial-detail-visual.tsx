"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

const stages = [
  { label: "CASE", x: 12 },
  { label: "REVIEW", x: 35 },
  { label: "HEARING", x: 61 },
  { label: "JUDGEMENT", x: 87 },
];

export default function JudicialDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-12, 12]),
    {
      stiffness: 50,
      damping: 25,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-8, 8]),
    {
      stiffness: 50,
      damping: 25,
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
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="judicial-glow">
              <feGaussianBlur stdDeviation="1" />
            </filter>
          </defs>

          {/* flowing case stream */}
          <motion.path
            d="
              M 0 58
              C 15 40, 20 72, 35 54
              S 55 38, 61 52
              S 78 72, 100 43
            "
            fill="none"
            stroke={accent}
            strokeWidth=".65"
            opacity=".7"
            filter="url(#judicial-glow)"
            animate={{
              d: [
                `
                M 0 58
                C 15 40, 20 72, 35 54
                S 55 38, 61 52
                S 78 72, 100 43
                `,
                `
                M 0 50
                C 15 68, 20 38, 35 58
                S 55 72, 61 47
                S 78 35, 100 55
                `,
              ],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.path
            d="
              M 0 62
              C 18 45, 25 75, 40 57
              S 62 42, 70 55
              S 85 65, 100 48
            "
            fill="none"
            stroke={accent}
            strokeWidth=".2"
            opacity=".25"
          />

          {/* workflow points */}
          {stages.map((stage, index) => {
            const yPos =
              index === 0
                ? 58
                : index === 1
                ? 55
                : index === 2
                ? 52
                : 43;

            return (
              <g key={stage.label}>
                <motion.circle
                  cx={stage.x}
                  cy={yPos}
                  r="4"
                  fill="none"
                  stroke={accent}
                  strokeWidth=".18"
                  opacity=".25"
                  animate={{
                    r: [3.5, 6, 3.5],
                    opacity: [.1, .35, .1],
                  }}
                  transition={{
                    duration: 3,
                    delay: index * .5,
                    repeat: Infinity,
                  }}
                />

                <circle
                  cx={stage.x}
                  cy={yPos}
                  r="1.8"
                  fill={accent}
                />
              </g>
            );
          })}

          {/* moving case */}
          <motion.circle
            r="1"
            fill={accent}
            animate={{
              cx: [0, 100],
              cy: [58, 43],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>

        {/* labels outside SVG for crisp typography */}
        {stages.map((stage, index) => {
          const top =
            index === 0
              ? "57%"
              : index === 1
              ? "54%"
              : index === 2
              ? "51%"
              : "42%";

          return (
            <motion.div
              key={stage.label}
              className="absolute -translate-x-1/2"
              style={{
                left: `${stage.x}%`,
                top,
              }}
              animate={{
                y: [-2, 2, -2],
              }}
              transition={{
                duration: 4,
                delay: index * .3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/35">
                {stage.label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Case · Workflow · Resolution
        </span>
      </div>
    </div>
  );
}