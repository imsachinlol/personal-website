"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

import type {
  DetailMetric,
  DetailSection,
  Project,
} from "@/components/projects/visuals/types";

import ProjectDetailVisual from "./project-detail-visual";
import ProjectStoryVisual from "./project-story-visual";

type ProjectDetailProps = {
  project: Project;
};

function SectionMarker({
  number,
  label,
  accent,
}: {
  number: string;
  label: string;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full text-[10px] font-black text-white"
        style={{ backgroundColor: accent }}
      >
        {number}
      </span>

      <span className="text-[10px] font-black uppercase tracking-[0.28em] text-black/40">
        {label}
      </span>
    </div>
  );
}

function MetricStrip({
  metrics,
  accent,
}: {
  metrics: DetailMetric[];
  accent: string;
}) {
  // Scale down font size for longer values so they don't overflow the card
  const getValueSizeClass = (value: string) => {
    if (value.length > 14) return "text-2xl md:text-3xl";
    if (value.length > 9) return "text-3xl md:text-4xl";
    return "text-4xl md:text-5xl";
  };

  return (
    <div
      className={`grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 ${
        metrics.length === 3
          ? "md:grid-cols-3"
          : metrics.length === 2
            ? "md:grid-cols-2"
            : "md:grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {metrics.map((metric, index) => (
        <motion.div
          key={`${metric.label}-${index}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.55,
            delay: index * 0.06,
          }}
          className="group relative min-w-0 bg-[#f8f3e8] p-7 transition-colors duration-500 hover:bg-white"
        >
          <div
            className="mb-8 h-1 w-8 rounded-full transition-all duration-500 group-hover:w-14"
            style={{
              backgroundColor: metric.accent ?? accent,
            }}
          />

          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-black/35">
            {metric.label}
          </p>

          <p
            className={`mt-3 break-words leading-tight font-black tracking-[-0.06em] ${getValueSizeClass(
              metric.value
            )}`}
          >
            {metric.value}
          </p>

          {metric.note && (
            <p className="mt-3 text-sm leading-relaxed text-black/45">
              {metric.note}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
function DetailCards({
  cards,
  accent,
}: {
  cards: NonNullable<DetailSection["cards"]>;
  accent: string;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((card, index) => (
        <motion.div
          key={`${card.title}-${index}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.55,
            delay: index * 0.07,
          }}
          whileHover={{ y: -4 }}
          className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white/35 p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-white/70"
        >
          <div className="flex items-start justify-between">
            {card.number && (
              <span
                className="text-[10px] font-black tracking-[0.2em]"
                style={{ color: accent }}
              >
                {card.number}
              </span>
            )}

            <span className="text-black/15 transition-colors duration-500 group-hover:text-black/35">
              ↗
            </span>
          </div>

          {card.eyebrow && (
            <p className="mt-8 text-[10px] font-black uppercase tracking-[0.24em] text-black/35">
              {card.eyebrow}
            </p>
          )}

          <h3 className="mt-3 text-xl font-black tracking-[-0.035em] md:text-2xl">
            {card.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-black/55 md:text-base">
            {card.body}
          </p>

          <div
            className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
            style={{ backgroundColor: accent }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function Flow({
  items,
  accent,
}: {
  items: string[];
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#151515] p-7 text-white md:p-10">
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: accent }}
        />
      </div>

      <div className="relative">
        {items.map((item, index) => (
          <motion.div
            key={`${item}-${index}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            className="flex items-center gap-4"
          >
            <div className="flex flex-col items-center">
              <div
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: accent }}
              />

              {index !== items.length - 1 && (
                <div className="h-12 w-px bg-white/10" />
              )}
            </div>

            <div className="pb-4">
              <p className="text-lg font-semibold tracking-[-0.02em] md:text-xl">
                {item}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ComparisonTable({
  table,
  accent,
}: {
  table: NonNullable<DetailSection["table"]>;
  accent: string;
}) {
  const valueColumn = table.numericColumn ?? 1;

  const numericValues = table.rows
    .map((row) => {
      const value = Number.parseFloat(
        row[valueColumn]?.replace(/[^0-9.-]/g, "") ?? ""
      );

      return Number.isFinite(value) ? value : null;
    })
    .filter(
      (value): value is number => value !== null
    );

  const max = Math.max(...numericValues, 1);

  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-white/45">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse">
          <thead>
            <tr className="border-b border-black/10">
              {table.columns.map((column) => (
                <th
                  key={column}
                  className="px-6 py-5 text-left text-[10px] font-black uppercase tracking-[0.18em] text-black/35"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {table.rows.map((row, rowIndex) => {
              const numericValue = Number.parseFloat(
                row[valueColumn]?.replace(/[^0-9.-]/g, "") ?? ""
              );

              const ratio = Number.isFinite(numericValue)
                ? Math.max(0.06, numericValue / max)
                : 0;

              return (
                <motion.tr
                  key={rowIndex}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: rowIndex * 0.04,
                  }}
                  className="group border-b border-black/5 last:border-b-0"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="relative px-6 py-5 text-sm md:text-base"
                    >
                      {cellIndex === valueColumn &&
                        Number.isFinite(numericValue) && (
                          <span
                            className="absolute inset-y-0 left-0 -z-0 opacity-[0.08] transition-all duration-700 group-hover:opacity-[0.16]"
                            style={{
                              width: `${ratio * 100}%`,
                              backgroundColor: accent,
                            }}
                          />
                        )}

                      <span
                        className={
                          cellIndex === 0
                            ? "relative z-10 font-bold"
                            : "relative z-10 text-black/60"
                        }
                      >
                        {cell}
                      </span>
                    </td>
                  ))}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SectionContent({
  section,
  project,
}: {
  section: DetailSection;
  project: Project;
}) {
  return (
    <div className="space-y-10">
      {section.statement && (
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="max-w-5xl text-3xl font-medium leading-[1.08] tracking-[-0.045em] md:text-5xl lg:text-6xl"
        >
          {section.statement}
        </motion.p>
      )}

      {section.body && (
        <p className="max-w-3xl text-lg leading-8 text-black/55 md:text-xl">
          {section.body}
        </p>
      )}

      {section.metrics && (
        <MetricStrip
          metrics={section.metrics}
          accent={project.accent}
        />
      )}

      {section.cards && (
        <DetailCards
          cards={section.cards}
          accent={project.accent}
        />
      )}

      {section.flow && (
        <Flow
          items={section.flow.items}
          accent={project.accent}
        />
      )}

      {section.table && (
        <ComparisonTable
          table={section.table}
          accent={project.accent}
        />
      )}

      {section.visual && (
        <ProjectStoryVisual
  visual={section.visual}
  accent={project.accent}
/>
      )}

      {section.note && (
        <div
          className="rounded-3xl border-l-2 bg-black/[0.025] px-7 py-6"
          style={{
            borderColor: project.accent,
          }}
        >
          <p className="text-sm leading-7 text-black/55 md:text-base">
            {section.note}
          </p>
        </div>
      )}

      {section.quote && (
        <blockquote
          className="border-l-2 pl-6 text-2xl font-medium leading-tight tracking-[-0.03em] md:text-4xl"
          style={{
            borderColor: project.accent,
          }}
        >
          {section.quote}
        </blockquote>
      )}
    </div>
  );
}

export default function ProjectDetail({
  project,
}: ProjectDetailProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(960);
  const mouseY = useMotionValue(540);

  const smoothX = useSpring(mouseX, {
    stiffness: 55,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 55,
    damping: 25,
  });

  function handleMouseMove(
    event: MouseEvent<HTMLDivElement>
  ) {
    const rect =
      heroRef.current?.getBoundingClientRect();

    if (!rect) return;

    mouseX.set(
      ((event.clientX - rect.left) / rect.width) * 1920
    );

    mouseY.set(
      ((event.clientY - rect.top) / rect.height) * 1080
    );
  }

  const sections = project.detail?.sections ?? [];
  const footer = project.detail?.footer;

  const githubUrl =
    `https://github.com/${project.githubOwner}/${project.githubRepo}`;

  return (
    <main
      className="relative overflow-hidden bg-[#f8f3e8] text-[#171717]"
      style={
        {
          "--project-accent": project.accent,
        } as CSSProperties
      }
    >
      {/* HERO */}

      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative flex min-h-screen items-end overflow-hidden px-6 pb-12 pt-32 md:px-10 md:pb-16"
      >
        <ProjectDetailVisual
          type={project.visual}
          accent={project.accent}
          mouseX={smoothX}
          mouseY={smoothY}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f8f3e8]" />

        <div className="relative z-10 mx-auto w-full max-w-[1500px]">
          <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <div className="mb-8 flex items-center gap-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[10px] font-black text-white"
                  style={{
                    backgroundColor: project.accent,
                  }}
                >
                  {project.number}
                </span>

                <span className="text-[10px] font-black uppercase tracking-[0.28em] text-black/45">
                  {project.category}
                </span>
              </div>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-6xl text-[clamp(4rem,11vw,10.5rem)] font-black leading-[0.8] tracking-[-0.08em]"
              >
                {project.title}
              </motion.h1>
            </div>

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.75,
                delay: 0.15,
              }}
              className="relative z-20 max-w-xl pb-2"
            >
              {project.subtitle && (
                <p className="text-xl font-medium leading-tight tracking-[-0.025em] md:text-2xl">
                  {project.subtitle}
                </p>
              )}

              <p className="mt-5 text-base leading-7 text-black/55 md:text-lg">
                {project.oneLineDescription ??
                  project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {(project.tags ?? project.technologies).map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-white/45 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
                >
                  View the Code

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>

                {project.visual === "fourier" && (
                  <a
                    href="https://link.springer.com/chapter/10.1007/978-3-032-26028-4_2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-4 rounded-full border border-black/10 bg-white/45 px-6 py-3.5 text-sm font-bold backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 hover:bg-white/70"
                  >
                    Read the Paper

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          <div className="mt-20 flex items-center justify-between border-t border-black/10 pt-5 text-[9px] font-black uppercase tracking-[0.25em] text-black/35">
            <span>
              {project.number} /{" "}
              {String(sections.length).padStart(2, "0")}
            </span>

            <span className="hidden md:block">
              Scroll · Explore
            </span>
          </div>
        </div>
      </section>

      {/* CONTENT */}

      {sections.map((section) => (
        <section
          key={`${section.number}-${section.title}`}
          className="relative border-t border-black/10 px-6 py-24 md:px-10 md:py-36"
        >
          <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[220px_1fr]">
            <div>
              <SectionMarker
                number={section.number}
                label={section.label}
                accent={project.accent}
              />
            </div>

            <div className="max-w-6xl">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-100px",
                }}
                transition={{
                  duration: 0.7,
                }}
              >
                <h2 className="max-w-5xl text-4xl font-black leading-[0.92] tracking-[-0.065em] md:text-6xl lg:text-7xl">
                  {section.title}
                </h2>
              </motion.div>

              <div className="mt-12">
                <SectionContent
                  section={section}
                  project={project}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FOOTER */}

      {footer && (
        <section className="relative overflow-hidden border-t border-black/10 px-6 py-28 md:px-10 md:py-40">
          <div
            className="absolute left-1/2 top-1/2 h-[35vw] w-[35vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl"
            style={{
              backgroundColor: project.accent,
            }}
          />

          <div className="relative mx-auto max-w-[1500px]">
            {footer.statement && (
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                className="max-w-5xl text-4xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl"
              >
                {footer.statement}
              </motion.p>
            )}

            {footer.links &&
              footer.links.length > 0 && (
                <div className="mt-16 flex flex-wrap gap-3">
                  {footer.links.map((link) => {
                    const href =
                      link.href ??
                      (link.label
                        .toLowerCase()
                        .includes("github")
                        ? githubUrl
                        : undefined);

                    if (!href) {
                      return (
                        <span
                          key={link.label}
                          className="rounded-full border border-black/10 px-6 py-3 text-sm font-bold"
                        >
                          {link.label}
                        </span>
                      );
                    }

                    return (
                      <a
                        key={link.label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="group rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
                      >
                        {link.label}

                        <span className="ml-3 transition-transform duration-300 group-hover:translate-x-1">
                          ↗
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}

            <div className="mt-24 flex flex-col justify-between gap-4 border-t border-black/10 pt-6 text-[9px] font-black uppercase tracking-[0.22em] text-black/35 md:flex-row">
              <span>{project.title}</span>
              <span>{project.category}</span>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}