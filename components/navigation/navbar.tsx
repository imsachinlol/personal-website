"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Writing", href: "#writing" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [mouseNearTop, setMouseNearTop] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      const isAtTop = currentScrollY < 20;
      setAtTop(isAtTop);

      if (isAtTop) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up — keep hidden until mouse reaches top
        setVisible(false);
      }

      lastScrollY = currentScrollY;
    };

    const handleMouseMove = (event: MouseEvent) => {
      const nearTop = event.clientY <= 90;

      setMouseNearTop(nearTop);

      if (nearTop) {
        setVisible(true);
      } else if (!atTop) {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [atTop]);

  const shouldShow = visible || atTop || mouseNearTop;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{
            duration: 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed left-0 right-0 top-0 z-50 px-6 py-5 md:px-10"
        >
          <nav className="relative mx-auto flex max-w-7xl items-center justify-between">
            {/* LOGO */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
              }}
              className="relative z-20 text-lg font-black tracking-tight"
            >
              SACHIN<span className="text-[#5B4BFF]">.</span>
            </motion.a>

            {/* CENTER NAVIGATION */}
            <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
              {links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ y: -2 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  className="text-sm font-medium text-black/80 transition-colors hover:text-black"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* RIGHT SIDE */}
            <div className="relative z-20 flex items-center gap-5">
              {/* SOCIALS */}
              <div className="hidden items-center gap-4 sm:flex">
                {/* GitHub */}
                <motion.a
                  href="https://github.com/imsachinlol"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  whileHover={{ y: -2, scale: 1.08 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <img
                    src="https://cdn.simpleicons.org/github"
                    alt=""
                    className="h-[19px] w-[19px]"
                  />
                </motion.a>

                {/* LinkedIn */}
                <motion.a
                  href="https://www.linkedin.com/in/sachin-rajpurohit-38429b2a2/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ y: -2, scale: 1.08 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <img
                    src="https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg"
                    alt=""
                    className="h-[18px] w-[18px]"
                  />
                </motion.a>

                {/* LeetCode */}
                <motion.a
                  href="https://leetcode.com/u/sachinhainbhai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  whileHover={{ y: -2, scale: 1.08 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                  className="flex h-5 w-5 items-center justify-center"
                >
                  <img
                    src="https://cdn.simpleicons.org/leetcode"
                    alt=""
                    className="h-[20px] w-[20px]"
                  />
                </motion.a>
              </div>

              {/* RESUME */}
              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
                className="rounded-full border border-black/10 bg-transparent px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-black hover:text-white"
              >
                Resume
              </motion.a>

              {/* LET'S TALK */}
              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 20,
                }}
                className="rounded-full bg-[#5B4BFF] px-5 py-2.5 text-sm font-bold text-white"
              >
                Let&apos;s talk
              </motion.a>
            </div>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}