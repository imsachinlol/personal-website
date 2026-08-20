"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
} from "react";
import {
  useMotionValue,
  useSpring,
  type MotionValue,
} from "motion/react";

type CursorContextType = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
};

const CursorContext = createContext<CursorContextType | null>(null);

export function CursorProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);

  const smoothX = useSpring(x, {
    stiffness: 700,
    damping: 40,
    mass: 0.15,
  });

  const smoothY = useSpring(y, {
    stiffness: 700,
    damping: 40,
    mass: 0.15,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [x, y]);

  const value = useMemo(
    () => ({
      x,
      y,
      smoothX,
      smoothY,
    }),
    [x, y, smoothX, smoothY]
  );

  return (
    <CursorContext.Provider value={value}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);

  if (!context) {
    throw new Error(
      "useCursor must be used inside CursorProvider"
    );
  }

  return context;
}