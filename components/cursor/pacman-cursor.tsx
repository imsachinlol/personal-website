"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useCursor } from "@/components/interactions/cursor-provider";

export default function PacmanCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [rotation, setRotation] = useState(0);

  const { smoothX, smoothY } = useCursor();

  const previousX = useRef(-1000);
  const previousY = useRef(-1000);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;

      const dx = clientX - previousX.current;
      const dy = clientY - previousY.current;

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        setRotation((Math.atan2(dy, dx) * 180) / Math.PI);
      }

      previousX.current = clientX;
      previousY.current = clientY;

      setVisible(true);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      setHovering(
        Boolean(
          target.closest(
            "a, button, input, textarea, select, [role='button']"
          )
        )
      );
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleLeave
      );
    };
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
      }}
    >
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: hovering ? 1.35 : 1,
          rotate: rotation,
        }}
        transition={{
          scale: {
            type: "spring",
            stiffness: 500,
            damping: 22,
          },
          rotate: {
            duration: 0.1,
            ease: "easeOut",
          },
        }}
      >
        {/* Soft glow */}
        <div className="absolute -inset-2 -z-10 rounded-full bg-[#FFD43B]/20 blur-md" />

        {/* Pac-Man */}
        <motion.div
          className="h-6 w-6 rounded-full bg-[#FFD43B]"
          animate={{
            clipPath: [
              "polygon(100% 0%, 55% 50%, 100% 100%, 0% 100%, 0% 0%)",
              "polygon(100% 28%, 55% 50%, 100% 72%, 0% 100%, 0% 0%)",
              "polygon(100% 0%, 55% 50%, 100% 100%, 0% 100%, 0% 0%)",
            ],
          }}
          transition={{
            duration: 0.32,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Eye */}
        <div className="absolute left-[13px] top-[5px] h-[3px] w-[3px] rounded-full bg-black" />
      </motion.div>
    </motion.div>
  );
}