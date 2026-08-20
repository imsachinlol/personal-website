"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { useCursor } from "@/components/interactions/cursor-provider";
import { useField } from "@/components/interactions/field-provider";

type InteractiveFieldProps = {
  variant?: number;
};

type Dot = {
  x: number;
  y: number;
};

const baseDots: Dot[] = [
  { x: 8, y: 18 },
  { x: 18, y: 35 },
  { x: 30, y: 15 },
  { x: 42, y: 28 },
  { x: 55, y: 12 },
  { x: 68, y: 25 },
  { x: 82, y: 15 },
  { x: 92, y: 38 },
  { x: 75, y: 55 },
  { x: 88, y: 72 },
  { x: 62, y: 68 },
  { x: 45, y: 82 },
  { x: 25, y: 70 },
  { x: 10, y: 82 },
];

function createDots(variant: number): Dot[] {
  return baseDots.map((dot, index) => {
    const seed = variant * 31 + index * 17;

    const xShift = ((seed * 13) % 17) - 8;
    const yShift = ((seed * 7) % 15) - 7;

    return {
      x: Math.max(5, Math.min(95, dot.x + xShift)),
      y: Math.max(8, Math.min(92, dot.y + yShift)),
    };
  });
}

export default function InteractiveField({
  variant = 0,
}: InteractiveFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { smoothX, smoothY } = useCursor();
  const { eatDot } = useField();

  const dots = useMemo(() => createDots(variant), [variant]);

  const [eatenDots, setEatenDots] = useState<Set<number>>(new Set());

  const handleEat = (index: number) => {
    if (eatenDots.has(index)) {
      return;
    }

    setEatenDots((previous) => {
      const next = new Set(previous);
      next.add(index);
      return next;
    });

    eatDot(index);

    window.setTimeout(() => {
      setEatenDots((previous) => {
        const next = new Set(previous);
        next.delete(index);
        return next;
      });
    }, 900);
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {dots.map((dot, index) => (
        <RepellingDot
          key={`${variant}-${index}`}
          index={index}
          dot={dot}
          mouseX={smoothX}
          mouseY={smoothY}
          containerRef={containerRef}
          eaten={eatenDots.has(index)}
          onEat={handleEat}
          variant={variant}
        />
      ))}
    </div>
  );
}

function RepellingDot({
  index,
  dot,
  mouseX,
  mouseY,
  containerRef,
  eaten,
  onEat,
  variant,
}: {
  index: number;
  dot: Dot;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  eaten: boolean;
  onEat: (index: number) => void;
  variant: number;
}) {
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);

  const x = useSpring(targetX, {
    stiffness: 80,
    damping: 20,
    mass: 0.7,
  });

  const y = useSpring(targetY, {
    stiffness: 80,
    damping: 20,
    mass: 0.7,
  });

  const triggered = useRef(false);

  useEffect(() => {
    if (!eaten) {
      triggered.current = false;
    }
  }, [eaten]);

  useAnimationFrame((time) => {
    if (eaten || triggered.current) {
      return;
    }

    const container = containerRef.current;

    if (!container) {
      return;
    }

    const rect = container.getBoundingClientRect();

    const baseX = (dot.x / 100) * rect.width;
    const baseY = (dot.y / 100) * rect.height;

    /*
     * Very subtle organic movement.
     * This prevents the dots from feeling like
     * static stickers on the page.
     */
    const phase = variant * 1.7 + index * 0.9;

    const driftX = Math.sin(time * 0.00045 + phase) * 7;
    const driftY = Math.cos(time * 0.00038 + phase) * 7;

    const pointerX = mouseX.get() - rect.left;
    const pointerY = mouseY.get() - rect.top;

    const dx = baseX + driftX - pointerX;
    const dy = baseY + driftY - pointerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    /*
     * Pacman eating distance.
     */
    if (distance < 24) {
      triggered.current = true;

      targetX.set(0);
      targetY.set(0);

      onEat(index);

      return;
    }

    /*
     * Cursor repulsion.
     */
    const radius = 180;

    if (distance >= radius || distance === 0) {
      targetX.set(driftX);
      targetY.set(driftY);
      return;
    }

    const strength = Math.pow(1 - distance / radius, 2);

    const directionX = dx / distance;
    const directionY = dy / distance;

    const force = strength * 60;

    targetX.set(driftX + directionX * force);
    targetY.set(driftY + directionY * force);
  });

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${dot.x}%`,
        top: `${dot.y}%`,
        x,
        y,
      }}
      animate={
        eaten
          ? {
              scale: 0,
              opacity: 0,
            }
          : {
              scale: 1,
              opacity: 1,
            }
      }
      transition={{
        duration: eaten ? 0.16 : 0.35,
        ease: eaten ? "easeIn" : "easeOut",
      }}
    >
      <div className="relative h-2 w-2">
        <div className="absolute inset-0 rounded-full bg-[#FFD43B]" />

        <AnimatePresence>
          {eaten && (
            <>
              <motion.span
                className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#FFD43B]"
                initial={{ x: -2, y: -2, scale: 0, opacity: 1 }}
                animate={{ x: -12, y: -8, scale: 1, opacity: 0 }}
                transition={{ duration: 0.25 }}
              />

              <motion.span
                className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#FFD43B]"
                initial={{ x: -2, y: -2, scale: 0, opacity: 1 }}
                animate={{ x: 10, y: -10, scale: 1, opacity: 0 }}
                transition={{ duration: 0.25 }}
              />

              <motion.span
                className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#FFD43B]"
                initial={{ x: -2, y: -2, scale: 0, opacity: 1 }}
                animate={{ x: 12, y: 8, scale: 1, opacity: 0 }}
                transition={{ duration: 0.25 }}
              />

              <motion.span
                className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#FFD43B]"
                initial={{ x: -2, y: -2, scale: 0, opacity: 1 }}
                animate={{ x: -10, y: 10, scale: 1, opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}