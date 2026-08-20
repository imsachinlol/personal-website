"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type FieldContextType = {
  eatenDots: Set<number>;
  eatDot: (index: number) => void;
};

const FieldContext = createContext<FieldContextType | null>(null);

const TOTAL_DOTS = 14;
const RESPAWN_DELAY = 1200;

export function FieldProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [eatenDots, setEatenDots] = useState<Set<number>>(new Set());

  const eatDot = useCallback((index: number) => {
    setEatenDots((current) => {
      if (current.has(index)) {
        return current;
      }

      const next = new Set(current);
      next.add(index);

      return next;
    });
  }, []);

  useEffect(() => {
    if (eatenDots.size !== TOTAL_DOTS) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setEatenDots(new Set());
    }, RESPAWN_DELAY);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [eatenDots]);

  const value = useMemo(
    () => ({
      eatenDots,
      eatDot,
    }),
    [eatenDots, eatDot]
  );

  return (
    <FieldContext.Provider value={value}>
      {children}
    </FieldContext.Provider>
  );
}

export function useField() {
  const context = useContext(FieldContext);

  if (!context) {
    throw new Error("useField must be used inside FieldProvider");
  }

  return context;
}