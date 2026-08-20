"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

const waves = [
  { y: 50, amplitude: 13, frequency: 0.09, opacity: 0.85 },
  { y: 50, amplitude: 9, frequency: 0.12, opacity: 0.45 },
  { y: 50, amplitude: 6, frequency: 0.17, opacity: 0.22 },
  { y: 50, amplitude: 18, frequency: 0.055, opacity: 0.16 },
];

function wavePath(
  amplitude: number,
  frequency: number,
  phase: number
) {
  let path = "";

  for (let x = 0; x <= 100; x += 1) {
    const y =
      50 +
      Math.sin(x * frequency + phase) * amplitude +
      Math.sin(x * frequency * 2.3 + phase * 0.6) *
        amplitude *
        0.22;

    path += `${x === 0 ? "M" : "L"} ${x} ${y} `;
  }

  return path;
}

export default function FourierDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-12, 12]),
    {
      stiffness: 60,
      damping: 25,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-8, 8]),
    {
      stiffness: 60,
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
            <filter id="fourier-glow">
              <feGaussianBlur stdDeviation="0.8" />
            </filter>

            <radialGradient id="fourier-center">
              <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse
            cx="50"
            cy="50"
            rx="28"
            ry="22"
            fill="url(#fourier-center)"
            opacity="0.3"
          />

          {waves.map((wave, index) => (
            <motion.path
              key={index}
              d={wavePath(
                wave.amplitude,
                wave.frequency,
                index * 1.7
              )}
              fill="none"
              stroke={accent}
              strokeWidth={index === 0 ? "0.55" : "0.28"}
              opacity={wave.opacity}
              filter={index === 0 ? "url(#fourier-glow)" : undefined}
              animate={{
                d: [
                  wavePath(
                    wave.amplitude,
                    wave.frequency,
                    index * 1.7
                  ),
                  wavePath(
                    wave.amplitude,
                    wave.frequency,
                    index * 1.7 + Math.PI
                  ),
                  wavePath(
                    wave.amplitude,
                    wave.frequency,
                    index * 1.7
                  ),
                ],
              }}
              transition={{
                duration: 8 + index * 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* central frequency pulse */}
          <motion.circle
            cx="50"
            cy="50"
            r="1.5"
            fill={accent}
            animate={{
              r: [1.5, 3, 1.5],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />

          {/* frequency rings */}
          {[8, 14, 22].map((radius, index) => (
            <motion.circle
              key={radius}
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={accent}
              strokeWidth="0.15"
              opacity="0.2"
              animate={{
                r: [radius, radius + 3, radius],
                opacity: [0.12, 0.3, 0.12],
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Fourier · Frequency · Signal
        </span>
      </div>
    </div>
  );
}