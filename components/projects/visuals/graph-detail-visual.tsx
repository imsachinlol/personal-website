"use client";

import {
  motion,
  useSpring,
  useTransform,
} from "motion/react";

import type { DetailVisualProps } from "./types";

const nodes = [
  { x: 18, y: 58, r: 1.8 },
  { x: 28, y: 36, r: 1.2 },
  { x: 42, y: 52, r: 2.2 },
  { x: 55, y: 30, r: 1.5 },
  { x: 67, y: 50, r: 3.2 },
  { x: 79, y: 35, r: 1.4 },
  { x: 86, y: 66, r: 2 },
  { x: 57, y: 72, r: 1.4 },
  { x: 35, y: 75, r: 1.6 },
];

const edges = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 4],
  [4, 5],
  [4, 6],
  [4, 7],
  [7, 8],
  [2, 8],
];

export default function GraphDetailVisual({
  accent,
  mouseX,
  mouseY,
}: DetailVisualProps) {
  const x = useSpring(
    useTransform(mouseX, [0, 1920], [-14, 14]),
    {
      stiffness: 55,
      damping: 24,
    }
  );

  const y = useSpring(
    useTransform(mouseY, [0, 1080], [-10, 10]),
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
            <filter id="graph-glow">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>

            <radialGradient id="graph-light">
              <stop offset="0%" stopColor={accent} stopOpacity=".45" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse
            cx="67"
            cy="50"
            rx="30"
            ry="26"
            fill="url(#graph-light)"
            opacity=".25"
          />

          {edges.map(([a, b], index) => (
            <motion.line
              key={index}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke={accent}
              strokeWidth=".25"
              opacity=".28"
            />
          ))}

          {/* spectral flow */}
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.circle
              key={`flow-${index}`}
              r=".7"
              fill={accent}
              animate={{
                cx: [
                  nodes[edges[index][0]].x,
                  nodes[edges[index][1]].x,
                ],
                cy: [
                  nodes[edges[index][0]].y,
                  nodes[edges[index][1]].y,
                ],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                delay: index * .5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {nodes.map((node, index) => (
            <g key={index}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.r * 3}
                fill="none"
                stroke={accent}
                strokeWidth=".15"
                opacity=".18"
                animate={{
                  r: [
                    node.r * 2,
                    node.r * 4,
                    node.r * 2,
                  ],
                  opacity: [.08, .25, .08],
                }}
                transition={{
                  duration: 3 + index * .2,
                  repeat: Infinity,
                }}
              />

              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={index === 4 ? accent : "#141414"}
                stroke={accent}
                strokeWidth=".35"
              />
            </g>
          ))}
        </svg>
      </motion.div>

      <div className="absolute bottom-[8%] left-[6%]">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Spectral · Local · Gating
        </span>
      </div>
    </div>
  );
}