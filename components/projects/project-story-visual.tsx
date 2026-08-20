"use client";

import type { ReactNode } from "react";

import type { DetailSection } from "@/components/projects/visuals/types";

type ProjectStoryVisualProps = {
  visual: NonNullable<DetailSection["visual"]>;
  accent: string;
};

/* ============================================================
   SHARED FRAME
============================================================ */

function Frame({
  children,
  accent,
}: {
  children: ReactNode;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-[0.05] blur-3xl"
        style={{
          backgroundColor: accent,
        }}
      />

      {children}
    </div>
  );
}

/* ============================================================
   FOURIER / FNET
   Static architecture comparison.
   No toggle, no animation, no unnecessary interaction.
============================================================ */

function FourierStory({
  accent,
}: {
  accent: string;
}) {
  const attentionSteps = [
    "Input sequence",
    "Token representations",
    "Self-attention",
    "Feed-forward network",
    "Protein representation",
  ];

  const fourierSteps = [
    "Input sequence",
    "Token representations",
    "Fourier transform",
    "Token mixing",
    "Protein representation",
  ];

  return (
    <Frame accent={accent}>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
          Architecture comparison
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
          Replace pairwise attention with global mixing.
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
          FNet removes the learned attention operation and
          uses Fourier-based token mixing to exchange
          information across the sequence.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {/* Attention */}
        <div className="rounded-3xl border border-black/10 bg-black/[0.025] p-6">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40">
              Baseline
            </p>

            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-black/30">
              Attention
            </span>
          </div>

          <div className="mt-6 space-y-2">
            {attentionSteps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-black/10 bg-white/50 px-4 py-4"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white"
                  style={{
                    backgroundColor: accent,
                    opacity: index === 2 ? 1 : 0.65,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-semibold">
                  {step}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-5 text-black/40">
            Token interactions are learned through
            attention weights.
          </p>
        </div>

        {/* Fourier */}
        <div className="rounded-3xl bg-[#151515] p-6 text-white">
          <div className="flex items-center justify-between">
            <p
              className="text-[10px] font-black uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              FNet
            </p>

            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-white/35">
              Fourier mixing
            </span>
          </div>

          <div className="mt-6 space-y-2">
            {fourierSteps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-black"
                  style={{
                    backgroundColor: accent,
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-semibold text-white/90">
                  {step}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-5 text-white/40">
            A fixed Fourier transform mixes information
            across the sequence without learned attention
            weights.
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ============================================================
   GRAPHFNET
   ONE spectral-local visual.
   The duplicate ERF / hops visual is removed.
============================================================ */

function GraphSpectralStory({
  accent,
}: {
  accent: string;
}) {
  return (
    <Frame accent={accent}>
      <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
            Spectral mixing
          </p>

          <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
            A graph-wide signal without attention.
          </h3>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
            GraphFNet uses the graph Laplacian eigenbasis as a
            Fourier-like basis. This lets information mix across
            the whole graph without constructing an O(N²)
            attention matrix.
          </p>
        </div>

        <div className="rounded-3xl border border-black/10 bg-black/[0.025] p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/35">
            Core idea
          </p>

          <div className="mt-6 space-y-3">
            {[
              "Graph Laplacian",
              "Spectral basis",
              "Global mixing",
              "Local message passing",
              "Learned gating",
            ].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9px] font-black text-white"
                  style={{ backgroundColor: accent }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-semibold text-black/70">
                  {step}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-black/40">
            The gate then learns how much each feature should
            rely on the global spectral representation versus
            local neighbourhood information.
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ============================================================
   INSIGHTINVEST
   Financial-health analysis removed.
   Seven-day forecast removed.
   Keep the actual sentiment analysis.
============================================================ */

function SentimentStory({
  accent,
}: {
  accent: string;
}) {
  const articles = [
    {
      title:
        "Semiconductor demand continues to strengthen.",
      sentiment: "Positive",
      score: "0.82",
    },
    {
      title:
        "Competition remains a pressure point.",
      sentiment: "Neutral",
      score: "0.51",
    },
    {
      title:
        "Supply-chain risks remain under observation.",
      sentiment: "Negative",
      score: "0.34",
    },
  ];

  return (
    <Frame accent={accent}>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
          FinBERT + competitor analysis
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
          What is the market saying?
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
          News sentiment provides a qualitative signal
          alongside the quantitative financial analysis.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p
            className="text-6xl font-black tracking-[-0.07em]"
            style={{ color: accent }}
          >
            +0.XX
          </p>

          <p className="mt-3 text-[10px] font-black uppercase tracking-[0.18em] text-black/35">
            Composite sentiment
          </p>

          <p className="mt-6 max-w-sm text-sm leading-6 text-black/50">
            Company sentiment and competitive sentiment
            are combined into a broader market signal.
          </p>
        </div>

        <div className="space-y-3">
          {articles.map((article) => (
            <div
              key={article.title}
              className="rounded-2xl border border-black/10 bg-white/40 p-5"
            >
              <div className="flex items-start justify-between gap-5">
                <p className="text-sm font-bold leading-6">
                  {article.title}
                </p>

                <span
                  className="shrink-0 text-[9px] font-black uppercase tracking-[0.15em]"
                  style={{
                    color: accent,
                  }}
                >
                  {article.sentiment}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.15em]">
                <span className="text-black/30">
                  Sentiment score
                </span>

                <span className="text-black/50">
                  {article.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ============================================================
   MINI-RAFT
   Only the meaningful leader-failure simulation remains.
============================================================ */

function RaftFailure({
  accent,
}: {
  accent: string;
}) {
  const nodes = [
    {
      label: "Replica 1",
      x: 400,
      y: 75,
    },
    {
      label: "Replica 2",
      x: 275,
      y: 220,
    },
    {
      label: "Replica 3",
      x: 525,
      y: 220,
    },
  ];

  return (
    <Frame accent={accent}>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
          Raft failure handling
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
          Leader failure triggers a new election.
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
          The cluster can recover leadership without
          duplicating the complete request and replication
          pipeline as another visual.
        </p>
      </div>

      <div className="relative mt-8 h-[330px] overflow-hidden rounded-3xl bg-[#151515]">
        <svg
          viewBox="0 0 800 330"
          className="absolute inset-0 h-full w-full"
        >
          <line
            x1="400"
            y1="75"
            x2="275"
            y2="220"
            stroke={accent}
            strokeWidth="1"
            opacity=".3"
          />

          <line
            x1="400"
            y1="75"
            x2="525"
            y2="220"
            stroke={accent}
            strokeWidth="1"
            opacity=".3"
          />

          {nodes.map((node, index) => {
            const isLeader = index === 0;

            return (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isLeader ? 26 : 18}
                  fill={
                    isLeader
                      ? accent
                      : "#171717"
                  }
                  stroke={accent}
                  strokeWidth="2"
                />

                <text
                  x={node.x}
                  y={node.y + 45}
                  textAnchor="middle"
                  fill="white"
                  opacity=".55"
                  fontSize="12"
                  fontWeight="700"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-5 left-5 text-[9px] font-black uppercase tracking-[0.18em] text-white/30">
          Leader → replicas · majority-based consensus
        </div>
      </div>
    </Frame>
  );
}

/* ============================================================
   MOVIE GENRE CLASSIFIER
   No fake poster.
   No tabs.
   No unnecessary interaction.
   Show the three actual pipelines together.
============================================================ */

function MovieModels({
  accent,
}: {
  accent: string;
}) {
  const pipelines = [
    {
      name: "Custom CNN",
      steps: [
        "224 × 224 input",
        "Convolution layers",
        "Max pooling",
        "Feature extraction",
        "20 genre outputs",
      ],
    },
    {
      name: "ResNet50V2",
      steps: [
        "224 × 224 input",
        "ResNet50V2 backbone",
        "Global average pooling",
        "Dense · 128",
        "20 genre outputs",
      ],
    },
    {
      name: "KNN baseline",
      steps: [
        "Poster image",
        "64 × 64 resize",
        "Flatten features",
        "KNN classification",
        "20 genre predictions",
      ],
    },
  ];

  return (
    <Frame accent={accent}>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
          Model comparison
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
          Three classification pipelines.
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
          The models use the same genre-classification
          objective but differ in how poster features are
          extracted and classified.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {pipelines.map((pipeline, pipelineIndex) => (
          <div
            key={pipeline.name}
            className="rounded-3xl border border-black/10 bg-black/[0.025] p-6"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-[9px] font-black text-white"
                style={{
                  backgroundColor: accent,
                }}
              >
                {String(pipelineIndex + 1).padStart(
                  2,
                  "0"
                )}
              </span>

              <span
                className="text-[10px] font-black uppercase tracking-[0.18em]"
                style={{
                  color: accent,
                }}
              >
                Pipeline
              </span>
            </div>

            <h4 className="mt-6 text-xl font-black tracking-[-0.04em]">
              {pipeline.name}
            </h4>

            <div className="mt-6 space-y-2">
              {pipeline.steps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-black"
                    style={{
                      backgroundColor:
                        index ===
                        pipeline.steps.length - 1
                          ? accent
                          : `${accent}22`,
                      color:
                        index ===
                        pipeline.steps.length - 1
                          ? "white"
                          : accent,
                    }}
                  >
                    {index + 1}
                  </span>

                  <span className="text-sm font-semibold text-black/75">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ============================================================
   DATABASE
   Keep one useful relational schema visual.
   Redundant lifecycle / logic / app visuals are removed.
============================================================ */

function DatabaseSchema({
  accent,
}: {
  accent: string;
}) {
  const entities = [
    {
      name: "COURT",
      x: 15,
      y: 20,
    },
    {
      name: "JUDGE",
      x: 50,
      y: 15,
    },
    {
      name: "CASE",
      x: 50,
      y: 48,
    },
    {
      name: "LAWYER",
      x: 15,
      y: 75,
    },
    {
      name: "LITIGANT",
      x: 35,
      y: 88,
    },
    {
      name: "HEARING",
      x: 67,
      y: 72,
    },
    {
      name: "LAW",
      x: 88,
      y: 50,
    },
    {
      name: "JUDGEMENT",
      x: 84,
      y: 85,
    },
  ];

  const relationships: [string, string][] = [
    ["COURT", "CASE"],
    ["JUDGE", "CASE"],
    ["CASE", "LAWYER"],
    ["CASE", "LITIGANT"],
    ["CASE", "HEARING"],
    ["CASE", "LAW"],
    ["HEARING", "JUDGE"],
    ["CASE", "JUDGEMENT"],
  ];

  return (
    <Frame accent={accent}>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/35">
          Relational model
        </p>

        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">
          The relationships are the system.
        </h3>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-black/50">
          The judicial management system is organized
          around connected entities for cases, hearings,
          judges, lawyers, litigants and judgements.
        </p>
      </div>

      <div className="relative mt-8 h-[420px] overflow-hidden rounded-3xl bg-[#151515]">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 h-full w-full"
        >
          {relationships.map(([from, to], index) => {
            const a = entities.find(
              (entity) => entity.name === from
            );

            const b = entities.find(
              (entity) => entity.name === to
            );

            if (!a || !b) {
              return null;
            }

            return (
              <line
                key={index}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={accent}
                strokeWidth=".35"
                opacity=".3"
              />
            );
          })}

          {entities.map((entity) => {
            const isCase =
              entity.name === "CASE";

            return (
              <g key={entity.name}>
                <circle
                  cx={entity.x}
                  cy={entity.y}
                  r={isCase ? 7 : 5}
                  fill={
                    isCase
                      ? accent
                      : "#1d1d1d"
                  }
                  stroke={accent}
                  strokeWidth=".5"
                />

                <text
                  x={entity.x}
                  y={entity.y + 12}
                  textAnchor="middle"
                  fill="white"
                  fontSize="3"
                  fontWeight="700"
                  opacity={isCase ? 1 : 0.55}
                >
                  {entity.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
}

/* ============================================================
   MAIN
============================================================ */

export default function ProjectStoryVisual({
  visual,
  accent,
}: ProjectStoryVisualProps) {
  switch (visual) {
    /* ---------------- FOURIER ---------------- */

    case "fourier":
      return <FourierStory accent={accent} />;

    /* ---------------- GRAPHFNET ---------------- */

    case "spectral":
      return (
        <GraphSpectralStory
          accent={accent}
        />
      );

    /*
     * Removed intentionally.
     *
     * GraphFNet already has the global/local spectral
     * explanation above. The separate receptive-field /
     * hops visual was repeating the same idea.
     */
    case "erf":
      return null;

    case "graph-architecture":
    case "graph-results":
      return null;

    /* ---------------- INSIGHTINVEST ---------------- */

    /*
     * Financial-health bars were removed because the
     * percentages were not meaningful project analysis.
     */
    case "finance-health":
      return null;

    /*
     * Seven-day outlook removed. It was unnecessary
     * decoration rather than a useful project explanation.
     */
    case "forecast":
      return null;

    case "finance-pipeline":
      return null;

    case "sentiment":
      return (
        <SentimentStory
          accent={accent}
        />
      );

    case "synthesis":
      return null;

    /* ---------------- MINI-RAFT ---------------- */

    /*
     * The section content already explains the cluster.
     * No duplicate cluster animation.
     */
    case "raft-cluster":
      return null;

    /*
     * Flow is already represented by section.flow.
     */
    case "raft-flow":
      return null;

    /*
     * System cards already explain the architecture.
     */
    case "raft-system":
      return null;

    case "raft-failure":
      return (
        <RaftFailure
          accent={accent}
        />
      );

    /* ---------------- MOVIE CLASSIFIER ---------------- */

    /*
     * Replaced the fake poster interaction with the
     * three actual model pipelines.
     */
    case "movie-models":
      return (
        <MovieModels
          accent={accent}
        />
      );

    case "movie-training":
    case "movie-results":
    case "movie-question":
    case "movie-data":
    case "movie-takeaway":
      return null;

    /* ---------------- JUDICIAL DBMS ---------------- */

    case "database-schema":
      return (
        <DatabaseSchema
          accent={accent}
        />
      );

    /*
     * These are already represented by cards/flows
     * in the actual section content.
     */
    case "database-problem":
    case "database-lifecycle":
    case "database-logic":
    case "database-app":
    case "database-takeaway":
      return null;

    default:
      return null;
  }
}