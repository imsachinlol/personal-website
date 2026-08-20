"use client";

import {
  motion,
  useTransform,
  type MotionValue,
} from "motion/react";

type ProjectVisualProps = {
  type: string;
  accent: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
};

export default function ProjectVisual({
  type,
  accent,
  mouseX,
  mouseY,
}: ProjectVisualProps) {
  const x = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);
  const y = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);

  /*
   * FOURIER
   */
  if (type === "fourier") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#111]">
        <div
          className="absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full blur-[90px]"
          style={{
            backgroundColor: accent,
            opacity: 0.28,
          }}
        />

        <motion.div
          className="absolute inset-0"
          style={{ x, y }}
        >
          <svg
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.path
                key={i}
                d={`
                  M -20 ${150 + i * 8}
                  C 100 ${70 + i * 20},
                    180 ${230 - i * 15},
                    300 ${150 + i * 5}
                  S 500 ${70 + i * 15},
                    620 ${150 + i * 4}
                  S 740 ${230 - i * 12},
                    820 ${140 + i * 8}
                `}
                fill="none"
                stroke={accent}
                strokeWidth={i === 2 ? 3 : 1.2}
                opacity={0.2 + i * 0.1}
                animate={{
                  y: [0, -12, 0, 12, 0],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>
        </motion.div>

        {[
          [22, 30],
          [37, 68],
          [55, 42],
          [72, 27],
          [82, 67],
        ].map(([left, top], i) => (
          <motion.div
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.3, 0.7],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}

        <motion.div
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          animate={{
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </div>
    );
  }

  /*
   * GRAPHFNET
   */
  if (type === "graph") {
    const nodes = [
      [18, 45],
      [35, 25],
      [50, 50],
      [68, 25],
      [82, 48],
      [34, 75],
      [65, 72],
    ];

    const edges = [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 3],
      [2, 5],
      [2, 6],
      [3, 4],
      [3, 6],
      [5, 6],
      [6, 4],
    ];

    return (
      <div className="absolute inset-0 overflow-hidden bg-[#101313]">
        <div
          className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
          style={{
            backgroundColor: accent,
            opacity: 0.2,
          }}
        />

        <motion.svg
          viewBox="0 0 100 100"
          className="h-full w-full"
          style={{ x, y }}
        >
          {edges.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke={accent}
              strokeWidth="0.6"
              animate={{
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity,
              }}
            />
          ))}

          {nodes.map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 2 ? 5 : 3}
              fill={i === 2 ? accent : "white"}
              animate={{
                r: i === 2 ? [5, 6, 5] : [3, 3.5, 3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.svg>
      </div>
    );
  }

  /*
   * INSIGHTINVEST
   */
  if (type === "finance") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#111]">
        <div
          className="absolute right-0 top-0 h-64 w-64 rounded-full blur-[90px]"
          style={{
            backgroundColor: accent,
            opacity: 0.22,
          }}
        />

        <motion.svg
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          className="h-full w-full"
          style={{ x, y }}
        >
          {[50, 100, 150, 200, 250].map((line) => (
            <line
              key={line}
              x1="0"
              x2="800"
              y1={line}
              y2={line}
              stroke="white"
              strokeOpacity="0.06"
            />
          ))}

          <path
            d="
              M0 230
              C100 210 130 235 190 180
              S290 200 350 140
              S450 165 510 110
              S650 120 800 40
            "
            fill="none"
            stroke={accent}
            strokeWidth="4"
          />

          <path
            d="
              M0 230
              C100 210 130 235 190 180
              S290 200 350 140
              S450 165 510 110
              S650 120 800 40
              L800 300
              L0 300
              Z
            "
            fill={accent}
            fillOpacity="0.08"
          />
        </motion.svg>

        <motion.div
          className="absolute left-[65%] top-[30%] h-3 w-3 rounded-full bg-white"
          animate={{
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </div>
    );
  }

  /*
   * MINI RAFT
   */
  if (type === "raft") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#111]">
        <div
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
          style={{
            backgroundColor: accent,
            opacity: 0.18,
          }}
        />

        <motion.div
          className="absolute inset-0"
          style={{ x, y }}
        >
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full"
          >
            <line
              x1="25"
              y1="50"
              x2="50"
              y2="25"
              stroke="white"
              strokeOpacity="0.2"
            />

            <line
              x1="25"
              y1="50"
              x2="75"
              y2="50"
              stroke="white"
              strokeOpacity="0.2"
            />

            <line
              x1="25"
              y1="50"
              x2="50"
              y2="75"
              stroke="white"
              strokeOpacity="0.2"
            />
          </svg>

          <motion.div
            className="absolute left-[25%] top-[50%] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              backgroundColor: accent,
              boxShadow: `0 0 30px ${accent}`,
            }}
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
          />

          {[ 
            [50, 25],
            [75, 50],
            [50, 75],
          ].map(([left, top], i) => (
            <div
              key={i}
              className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
              style={{
                left: `${left}%`,
                top: `${top}%`,
              }}
            />
          ))}

          <motion.div
            className="absolute left-[25%] top-[50%] h-2 w-2 rounded-full"
            style={{
              backgroundColor: accent,
            }}
            animate={{
              left: ["25%", "50%", "75%"],
              opacity: [1, 0.7, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>
      </div>
    );
  }

  /*
   * MOVIE CLASSIFIER
   */
  if (type === "movie") {
    const posters = [
      [18, 20, -8],
      [37, 30, 5],
      [56, 18, -4],
      [72, 32, 8],
    ];

    return (
      <div className="absolute inset-0 overflow-hidden bg-[#151515]">
        <div
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
          style={{
            backgroundColor: accent,
            opacity: 0.2,
          }}
        />

        <motion.div
          className="absolute inset-0"
          style={{ x, y }}
        >
          {posters.map(([left, top, rotate], i) => (
            <motion.div
              key={i}
              className="absolute h-32 w-20 overflow-hidden rounded-xl border border-white/10"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                rotate,
              }}
              animate={{
                y: [0, -7, 0],
              }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              <div
                className="h-full w-full"
                style={{
                  background: `linear-gradient(160deg, ${accent}, #171717 70%)`,
                }}
              />

              <div className="absolute bottom-3 left-3">
                <div className="h-1.5 w-8 rounded-full bg-white/70" />
                <div className="mt-1 h-1 w-11 rounded-full bg-white/30" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  /*
   * JUDICIAL DATABASE
   */
  if (type === "database") {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#111]">
        <div
          className="absolute right-0 top-0 h-60 w-60 rounded-full blur-[80px]"
          style={{
            backgroundColor: accent,
            opacity: 0.18,
          }}
        />

        <motion.div
          className="absolute left-[12%] top-[18%] w-[76%]"
          style={{ x, y }}
        >
          {[0, 1, 2, 3].map((row) => (
            <motion.div
              key={row}
              className="mb-3 flex h-10 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4"
              animate={{
                x: [
                  0,
                  row % 2 === 0 ? 4 : -4,
                  0,
                ],
              }}
              transition={{
                duration: 4 + row,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: accent,
                }}
              />

              <div className="h-1.5 w-24 rounded-full bg-white/20" />

              <div className="ml-auto h-1.5 w-12 rounded-full bg-white/10" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  return null;
}