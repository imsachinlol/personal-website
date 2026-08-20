import Navbar from "@/components/navigation/navbar";
import InteractiveField from "@/components/effects/interactive-field";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/project-card";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navbar />

      {/* SITE-WIDE INTERACTIVE FIELD */}
      

      {/* HERO */}

      <section className="relative z-10 flex min-h-screen items-center overflow-hidden px-6 pt-20 md:px-10">
        <InteractiveField variant={0} />
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-5xl">
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-[#5B4BFF]">
              AI/ML · Software Engineering · Systems
            </p>

            <h1 className="max-w-5xl text-[clamp(4.5rem,10.5vw,9.5rem)] font-black leading-[0.84] tracking-[-0.075em]">
              I build
              <br />
              <span className="text-[#5B4BFF]">intelligent</span> systems.
            </h1>

            <div className="mt-10 max-w-2xl">
              <p className="text-lg leading-relaxed text-black/60 md:text-xl">
                I&apos;m Sachin, an AI/ML student at PES University interested
                in machine learning, computer vision and software engineering.
                I like turning ideas into working systems and understanding
                what happens underneath them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="relative z-10 bg-[#F7F0E3] px-6 py-28 md:px-10 md:py-36">
        <InteractiveField variant={1} />
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#5B4BFF]">
              What I do
            </p>

            <h2 className="mt-5 max-w-3xl text-5xl font-black tracking-[-0.05em] md:text-7xl">
              Building at the intersection of
              <br />
              <span className="text-[#5B4BFF]">software and AI.</span>
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 md:grid-cols-3">
            <div className="bg-[#F7F0E3] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                01
              </p>

              <h3 className="mt-8 text-3xl font-black tracking-tight">
                AI / ML
              </h3>

              <p className="mt-4 leading-relaxed text-black/55">
                Machine learning and deep learning with a focus on computer
                vision, sequence modelling and practical AI systems.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["PyTorch", "TensorFlow", "Computer Vision"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#F7F0E3] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                02
              </p>

              <h3 className="mt-8 text-3xl font-black tracking-tight">
                Software
              </h3>

              <p className="mt-4 leading-relaxed text-black/55">
                Full-stack applications, backend systems, APIs and the
                engineering needed to turn ideas into usable products.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["React", "Node.js", "Express", "REST APIs"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#F7F0E3] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
                03
              </p>

              <h3 className="mt-8 text-3xl font-black tracking-tight">
                Systems
              </h3>

              <p className="mt-4 leading-relaxed text-black/55">
                Distributed systems, model deployment, edge AI and the
                practical side of getting software and models to work in the
                real world.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["Distributed Systems", "Edge AI", "Model Deployment"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <InteractiveField variant={0} />
      <section
        id="work"
        className="relative z-10 bg-[#171717] px-6 pb-32 text-white md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD43B]">
                
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] md:text-6xl">
                Things I&apos;ve built.
              </h2>
            </div>

            <p className="hidden max-w-xs text-right text-sm leading-relaxed text-white/50 md:block">
              Research, software and AI/ML projects.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <a
              href="https://github.com/imsachinlol"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-sm font-bold text-white/60 transition-colors hover:text-white"
            >
              View everything on GitHub
              <span className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <InteractiveField variant={0} />
      <section
        id="experience"
        className="relative z-10 bg-[#F7F0E3] px-6 py-28 md:px-10 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#5B4BFF]">
              Experience
            </p>

            <h2 className="mt-6 text-5xl font-black tracking-[-0.05em] md:text-8xl">
              Where I&apos;ve
              <br />
              <span className="text-[#5B4BFF]">worked.</span>
            </h2>
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {/* RESEARCH INTERNSHIP */}
            <article className="grid gap-6 py-10 md:grid-cols-[1fr_2fr_auto] md:items-start md:gap-12">
              <div>
                <p className="text-2xl font-black tracking-tight">
                  CCBD & CDSAML
                </p>

                <p className="mt-2 text-sm font-medium text-black/45">
                  PES University
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Research Intern
                </h3>

                <p className="mt-4 max-w-2xl leading-relaxed text-black/55">
                  Worked on an AI system for detecting events such as clapping
                  and glass breaking from silent videos, combining
                  spatiotemporal analysis, CNN + LSTM architectures and
                  generative models for sound synthesis.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["CNN", "LSTM", "Computer Vision", "Generative AI"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <p className="text-sm font-bold text-black/40 md:text-right">
                06/2025 — 07/2025
              </p>
            </article>

            {/* WRAITH INTERNSHIP */}
            <article className="grid gap-6 py-10 md:grid-cols-[1fr_2fr_auto] md:items-start md:gap-12">
              <div>
                <p className="text-2xl font-black tracking-tight">
                  Wraith Int Pvt Ltd
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold">
                  Software Intern
                </h3>

                <div className="mt-4 space-y-4 text-black/55">
                  <p className="max-w-2xl leading-relaxed">
                    Worked on a visual intelligence pipeline for real-time
                    object detection and tracking, including thermal computer
                    vision work on the Luckfox Aura edge platform.
                  </p>

                  <p className="max-w-2xl leading-relaxed">
                    Built a thermal object detection pipeline using YOLOv8 and
                    YOLOv11, deploying and benchmarking v8n, v8s, v11n and v11s
                    across NVIDIA Jetson Orin NX and Orin Nano. Achieved up to
                    76.5 FPS with v11n on Orin NX and 69.6 FPS with v8n on Orin
                    Nano, helping guide model selection for real-time edge
                    deployment.
                  </p>

                  <p className="max-w-2xl leading-relaxed">
                    Implemented object tracking using CSRT and SORT-based
                    trackers on top of the detection pipeline, and collected
                    and annotated thermal data for the detection pipeline.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "YOLOv8",
                    "YOLOv11",
                    "Thermal Vision",
                    "Object Tracking",
                    "CSRT",
                    "SORT",
                    "Data Annotation",
                    "Jetson",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm font-bold text-black/40 md:text-right">
                06/2026 — 08/2026
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* WRITING */}
<section
  id="writing"
  className="relative z-10 min-h-[70vh] overflow-hidden bg-[#00C2A8] px-6 py-32 md:px-10 md:py-40"
>
  

  <div className="relative z-10 mx-auto max-w-7xl">
    <p className="text-sm font-bold uppercase tracking-[0.25em]">
      Writing
    </p>

    <h2 className="mt-6 max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] md:text-9xl">
      Things I find
      <br />
      interesting.
    </h2>

    <p className="mt-10 text-lg leading-relaxed text-black/60 md:text-xl">
      A few things I&apos;ve been meaning to write about.
    </p>

    <p className="mt-2 text-lg leading-relaxed text-black/60 md:text-xl">
      Coming soon.
    </p>
  </div>
</section>

      {/* EDUCATION */}
      <InteractiveField variant={0} />
      <section className="relative z-10 bg-[#F7F0E3] px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#5B4BFF]">
                Education
              </p>

              <h2 className="mt-5 text-5xl font-black tracking-[-0.05em] md:text-7xl">
                Still
                <br />
                <span className="text-[#5B4BFF]">learning.</span>
              </h2>
            </div>

            <div className="border-t border-black/10 pt-8">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <h3 className="text-2xl font-black">
                    PES University
                  </h3>

                  <p className="mt-2 text-black/55">
                    B.Tech — Computer Science (AI/ML)
                  </p>
                </div>

                <p className="text-sm font-bold text-black/40">
                  2023 — Present
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
<section
  id="contact"
  className="relative z-10 bg-[#171717] px-6 py-32 text-white md:px-10 md:py-40"
>
  

  <div className="relative z-10 mx-auto max-w-7xl">
    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD43B]">
      Get in touch
    </p>

    <h2 className="mt-6 text-6xl font-black leading-[0.9] tracking-[-0.06em] md:text-9xl">
      Let&apos;s talk.
    </h2>

    <p className="mt-10 text-xl text-white/60 md:text-2xl">
      rajpurohitsachin687@gmail.com
    </p>
  </div>
</section>
    </main>
  );
}