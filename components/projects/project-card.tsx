"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { Project } from "@/components/projects/visuals/types";
import ProjectVisual from "@/components/projects/project-visual";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [3, -3]),
    {
      stiffness: 180,
      damping: 25,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-3, 3]),
    {
      stiffness: 180,
      damping: 25,
    }
  );

  const handleMouseMove = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set(
      (event.clientX - rect.left) / rect.width - 0.5
    );

    mouseY.set(
      (event.clientY - rect.top) / rect.height - 0.5
    );
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.a
      href={`/work/${project.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      className="
        group
        relative
        flex
        min-h-[600px]
        flex-col
        overflow-hidden
        rounded-[2rem]
        border
        border-white/10
        bg-[#F5F5F3]
        text-[#171717]
        shadow-sm
        transition-shadow
        duration-500
        hover:shadow-2xl
      "
    >
      {/* Ambient accent */}
      <motion.div
        className="
          pointer-events-none
          absolute
          -right-24
          -top-24
          h-72
          w-72
          rounded-full
          blur-3xl
        "
        style={{
          backgroundColor: project.accent,
          opacity: 0.07,
        }}
        whileHover={{
          scale: 1.3,
          opacity: 0.13,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 20,
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 px-8 pt-8">
        <span
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            text-xs
            font-black
            text-white
          "
          style={{
            backgroundColor: project.accent,
          }}
        >
          {project.number}
        </span>

        <span
          className="
            text-xs
            font-bold
            uppercase
            tracking-[0.18em]
            text-black/40
          "
        >
          {project.category}
        </span>
      </div>

      {/* Project Visual */}
      <div
        className="
          relative
          mx-8
          mt-6
          h-[230px]
          shrink-0
          overflow-hidden
          rounded-[1.5rem]
          bg-[#171717]
        "
      >
        <ProjectVisual
          type={project.visual}
          accent={project.accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      </div>

      {/* Content */}
      <div
        className="
          relative
          z-10
          flex
          flex-1
          flex-col
          px-8
          pb-8
          pt-7
        "
      >
        <h3
          className="
            text-4xl
            font-black
            leading-[0.92]
            tracking-[-0.045em]
            md:text-[3.25rem]
          "
        >
          {project.shortTitle}
        </h3>

        <p
          className="
            mt-4
            max-w-xl
            text-sm
            leading-relaxed
            text-black/55
            md:text-[15px]
          "
        >
          {project.description}
        </p>

        {/* Bottom row */}
        <div className="mt-auto flex items-end justify-between gap-4 pt-8">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="
                  rounded-full
                  border
                  border-black/10
                  bg-black/[0.03]
                  px-3
                  py-1.5
                  text-xs
                  font-semibold
                "
              >
                {technology}
              </span>
            ))}
          </div>

          <motion.div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#171717]
              text-lg
              text-white
            "
            whileHover={{
              scale: 1.12,
              rotate: -8,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 18,
            }}
          >
            ↗
          </motion.div>
        </div>
      </div>
    </motion.a>
  );
}