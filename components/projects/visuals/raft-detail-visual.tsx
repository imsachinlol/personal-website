"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

const nodes = [
  { x: 22, y: 52 },
  { x: 43, y: 28 },
  { x: 72, y: 34 },
  { x: 80, y: 70 },
  { x: 48, y: 76 },
];

export default function RaftDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-14, 14]),
    {
      stiffness: 50,
      damping: 24,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-10, 10]),
    {
      stiffness: 50,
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
            <filter id="raft-glow">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
          </defs>

          {/* orbital curves */}
          {[0, 1, 2].map((index) => (
            <motion.ellipse
              key={index}
              cx="52"
              cy="52"
              rx={25 + index * 9}
              ry={10 + index * 7}
              fill="none"
              stroke={accent}
              strokeWidth=".18"
              opacity=".16"
              transform={`rotate(${index * 35} 52 52)`}
            />
          ))}

          {/* central leader */}
          <motion.circle
            cx="52"
            cy="52"
            r="4.5"
            fill={accent}
            filter="url(#raft-glow)"
            animate={{
              r: [4.5, 5.5, 4.5],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />

          {/* nodes */}
          {nodes.map((node, index) => (
            <g key={index}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r="7"
                fill="none"
                stroke={accent}
                strokeWidth=".18"
                opacity=".2"
                animate={{
                  r: [6, 9, 6],
                }}
                transition={{
                  duration: 3 + index * .3,
                  repeat: Infinity,
                }}
              />

              <circle
                cx={node.x}
                cy={node.y}
                r="2.2"
                fill="#151515"
                stroke={accent}
                strokeWidth=".45"
              />
            </g>
          ))}

          {/* replicated log messages */}
          {nodes.map((node, index) => (
            <motion.circle
              key={`packet-${index}`}
              r=".8"
              fill={accent}
              animate={{
                cx: [52, node.x],
                cy: [52, node.y],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                delay: index * .55,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Replication · Consensus · Fault Tolerance
        </span>
      </div>
    </div>
  );
}