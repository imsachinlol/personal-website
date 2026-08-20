"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect } from "react";

type ProjectAtmosphereProps = {
  type: string;
  accent: string;
};

const configs: Record<
  string,
  {
    secondary: string;
    paths: string[];
  }
> = {
  fourier: {
    secondary: "#8B7CFF",
    paths: [
      "M-100 430 C180 250 330 610 600 410 S1040 250 1300 430 S1660 600 2000 350",
      "M-100 470 C180 350 360 560 620 440 S1040 330 1320 460 S1660 540 2000 400",
      "M-100 520 C200 420 380 600 650 470 S1060 380 1360 500 S1700 580 2000 450",
      "M-100 580 C180 480 400 650 700 520 S1100 430 1400 540 S1700 620 2000 500",
    ],
  },

  graph: {
    secondary: "#5EEAD4",
    paths: [
      "M120 620 L330 410 L550 520 L760 250 L980 390 L1210 180 L1450 420 L1700 250",
      "M160 210 L360 470 L590 300 L810 520 L1030 270 L1260 480 L1510 300 L1770 510",
    ],
  },

  finance: {
    secondary: "#FFE082",
    paths: [
      "M-100 600 C100 560 170 400 330 450 C480 500 500 300 650 340 C800 380 820 500 960 390 C1110 270 1180 430 1310 300 C1460 160 1540 340 1700 210 C1830 110 1910 170 2050 100",
      "M-100 650 C150 620 230 500 380 520 C540 540 600 390 730 420 C870 450 940 520 1080 440 C1210 360 1300 470 1420 350 C1580 190 1660 300 1800 230 C1900 180 1980 200 2080 150",
    ],
  },

  raft: {
    secondary: "#FF8A65",
    paths: [
      "M180 260 L460 420 L760 210 L1080 430 L1400 250 L1710 450",
      "M250 600 L540 420 L820 570 L1120 350 L1430 540 L1740 330",
      "M460 420 L540 420",
      "M760 210 L820 570",
      "M1080 430 L1120 350",
      "M1400 250 L1430 540",
    ],
  },

  movie: {
    secondary: "#FF7AA2",
    paths: [
      "M-100 500 C200 180 420 760 720 430 S1200 100 1500 450 S1800 650 2050 280",
      "M-100 600 C220 300 440 700 720 500 S1200 250 1500 520 S1800 700 2050 380",
      "M-100 400 C200 80 440 620 720 350 S1200 40 1500 380 S1800 560 2050 180",
    ],
  },

  judicial: {
    secondary: "#FF7650",
    paths: [
      "M250 180 H1750",
      "M250 320 H1750",
      "M250 460 H1750",
      "M250 600 H1750",
      "M420 100 V700",
      "M700 100 V700",
      "M980 100 V700",
      "M1260 100 V700",
      "M1540 100 V700",
    ],
  },
};

function normalizeType(type: string) {
  if (type === "fourier") return "fourier";
  if (type === "graph") return "graph";
  if (type === "finance") return "finance";
  if (type === "raft") return "raft";
  if (type === "movie") return "movie";
  if (type === "judicial") return "judicial";

  return "fourier";
}

export default function ProjectAtmosphere({
  type,
  accent,
}: ProjectAtmosphereProps) {
  const normalizedType = normalizeType(type);
  const config = configs[normalizedType];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 35,
    damping: 25,
    mass: 1,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 35,
    damping: 25,
    mass: 1,
  });

  const blobX = useTransform(smoothX, [-1, 1], [-25, 25]);
  const blobY = useTransform(smoothY, [-1, 1], [-20, 20]);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX / window.innerWidth * 2 - 1);
      mouseY.set(event.clientY / window.innerHeight * 2 - 1);
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Ambient glow */}
      <motion.div
        className="absolute h-[42rem] w-[42rem] rounded-full blur-[120px]"
        style={{
          left: "50%",
          top: "48%",
          x: blobX,
          y: blobY,
          translateX: "-50%",
          translateY: "-50%",
          background: `radial-gradient(circle, ${accent}20 0%, ${config.secondary}10 35%, transparent 72%)`,
        }}
      />

      {/* Secondary drifting glow */}
      <motion.div
        className="absolute h-[28rem] w-[28rem] rounded-full blur-[100px]"
        style={{
          left: "78%",
          top: "35%",
          x: useTransform(smoothX, [-1, 1], [20, -20]),
          y: useTransform(smoothY, [-1, 1], [15, -15]),
          background: `radial-gradient(circle, ${config.secondary}15 0%, transparent 70%)`,
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Abstract SVG */}
      <svg
        viewBox="0 0 1900 800"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <linearGradient
            id="atmosphereGradient"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={config.secondary} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft glow behind paths */}
        {config.paths.map((path, index) => (
          <motion.path
            key={`glow-${index}`}
            d={path}
            fill="none"
            stroke={accent}
            strokeWidth={index === 0 ? 12 : 8}
            opacity={0.08}
            filter="url(#softGlow)"
            animate={{
              y: [0, index % 2 === 0 ? -18 : 18, 0],
            }}
            transition={{
              duration: 7 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.4,
            }}
          />
        ))}

        {/* Main lines */}
        {config.paths.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            fill="none"
            stroke="url(#atmosphereGradient)"
            strokeWidth={index === 0 ? 1.8 : 1}
            strokeLinecap="round"
            opacity={normalizedType === "judicial" ? 0.14 : 0.32}
            animate={
              normalizedType === "judicial"
                ? {
                    opacity: [0.08, 0.2, 0.08],
                  }
                : {
                    y: [0, index % 2 === 0 ? -12 : 12, 0],
                  }
            }
            transition={{
              duration: 6 + index * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.3,
            }}
          />
        ))}
      </svg>

      {/* Floating particles */}
      {Array.from({ length: 18 }).map((_, index) => {
        const left = (index * 37 + 9) % 100;
        const top = (index * 61 + 13) % 100;

        return (
          <motion.span
            key={index}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: index % 4 === 0 ? 5 : 3,
              height: index % 4 === 0 ? 5 : 3,
              backgroundColor: index % 3 === 0 ? accent : config.secondary,
            }}
            animate={{
              y: [0, -15, 0],
              x: [0, index % 2 === 0 ? 8 : -8, 0],
              opacity: [0.15, 0.5, 0.15],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + (index % 5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.18,
            }}
          />
        );
      })}

      {/* Very subtle grain */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}