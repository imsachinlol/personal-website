import type { MotionValue } from "motion/react";

export type DetailVisualProps = {
  accent: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
};

export type ProjectVisualType =
  | "fourier"
  | "graph"
  | "finance"
  | "raft"
  | "movie"
  | "database";

export type DetailCard = {
  number?: string;
  title: string;
  body: string;
  eyebrow?: string;
};

export type DetailMetric = {
  label: string;
  value: string;
  note?: string;
  accent?: string;
};

export type DetailTable = {
  columns: string[];
  rows: string[][];
  numericColumn?: number;
  lowerIsBetter?: boolean;
};

export type DetailFlow = {
  items: string[];
};

export type DetailSection = {
  number: string;
  label: string;
  title: string;
  body?: string;
  statement?: string;

  cards?: DetailCard[];
  metrics?: DetailMetric[];
  table?: DetailTable;
  flow?: DetailFlow;

  visual?:
    | "question"
    | "experiment"
    | "fourier"
    | "evaluation"
    | "results"
    | "takeaway"
    | "graph-problem"
    | "spectral"
    | "graph-architecture"
    | "graph-results"
    | "erf"
    | "finance-pipeline"
    | "finance-health"
    | "sentiment"
    | "forecast"
    | "synthesis"
    | "raft-problem"
    | "raft-cluster"
    | "raft-flow"
    | "raft-failure"
    | "raft-system"
    | "movie-question"
    | "movie-data"
    | "movie-models"
    | "movie-training"
    | "movie-results"
    | "movie-takeaway"
    | "database-problem"
    | "database-schema"
    | "database-lifecycle"
    | "database-logic"
    | "database-app"
    | "database-takeaway";

  note?: string;
  quote?: string;
};

export type Project = {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  subtitle?: string;
  oneLineDescription?: string;

  technologies: string[];
  githubOwner: string;
  githubRepo: string;
  accent: string;
  visual: ProjectVisualType;

  meta?: string[];
  tags?: string[];

  detail: {
    sections: DetailSection[];

    footer?: {
      statement?: string;
      links?: {
        label: string;
        href?: string;
      }[];
    };
  };
};