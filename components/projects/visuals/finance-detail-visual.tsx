"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

function signalPath(phase: number) {
  let path = "";

  for (let x = 0; x <= 100; x += 1) {
    const trend = 70 - x * 0.42;

    const signal =
      Math.sin(x * 0.23 + phase) * 7 +
      Math.sin(x * 0.53 + phase * 0.7) * 3;

    const y = trend + signal;

    path += `${x === 0 ? "M" : "L"} ${x} ${y} `;
  }

  return path;
}

export default function FinanceDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-12, 12]),
    {
      stiffness: 55,
      damping: 25,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-8, 8]),
    {
      stiffness: 55,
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
            <filter id="finance-glow">
              <feGaussianBlur stdDeviation="1" />
            </filter>
          </defs>

          {[25, 40, 55, 70].map((line) => (
            <line
              key={line}
              x1="0"
              y1={line}
              x2="100"
              y2={line}
              stroke="white"
              strokeWidth=".15"
              opacity=".045"
            />
          ))}

          <motion.path
            d={signalPath(0)}
            fill="none"
            stroke={accent}
            strokeWidth=".65"
            filter="url(#finance-glow)"
            animate={{
              d: [
                signalPath(0),
                signalPath(Math.PI),
                signalPath(0),
              ],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.path
            d={signalPath(1.8)}
            fill="none"
            stroke={accent}
            strokeWidth=".22"
            opacity=".25"
          />

          {/* forecast horizon */}
          <motion.path
            d="M72 40 C80 34, 90 30, 100 26"
            fill="none"
            stroke={accent}
            strokeWidth=".3"
            strokeDasharray="1.5 1.5"
            opacity=".45"
          />

          {/* active market point */}
          <motion.circle
            cx="72"
            cy="40"
            r="1.3"
            fill={accent}
            animate={{
              r: [1.3, 3.5, 1.3],
              opacity: [1, .25, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />

          {/* vertical signal traces */}
          {Array.from({ length: 18 }).map((_, index) => {
            const px = index * 5.5;

            return (
              <motion.line
                key={index}
                x1={px}
                x2={px}
                y1="78"
                y2={35 + Math.sin(index) * 10}
                stroke={accent}
                strokeWidth=".2"
                opacity=".12"
                animate={{
                  opacity: [.04, .18, .04],
                }}
                transition={{
                  duration: 2 + index * .1,
                  repeat: Infinity,
                }}
              />
            );
          })}
        </svg>
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Signal · Forecast · Sentiment
        </span>
      </div>
    </div>
  );
}