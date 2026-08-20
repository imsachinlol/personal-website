"use client";

import type { MotionValue } from "motion/react";

import FourierDetailVisual from "./visuals/fourier-detail-visual";
import GraphDetailVisual from "./visuals/graph-detail-visual";
import FinanceDetailVisual from "./visuals/finance-detail-visual";
import RaftDetailVisual from "./visuals/raft-detail-visual";
import MovieDetailVisual from "./visuals/movie-detail-visual";
import JudicialDetailVisual from "./visuals/judicial-detail-visual";

type ProjectDetailVisualProps = {
  type:
    | "fourier"
    | "graph"
    | "finance"
    | "raft"
    | "movie"
    | "database"
    | string;

  accent: string;

  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
};

export default function ProjectDetailVisual({
  type,
  accent,
  mouseX,
  mouseY,
}: ProjectDetailVisualProps) {
  switch (type) {
    case "fourier":
      return (
        <FourierDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    case "graph":
      return (
        <GraphDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    case "finance":
      return (
        <FinanceDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    case "raft":
      return (
        <RaftDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    case "movie":
      return (
        <MovieDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    case "database":
      return (
        <JudicialDetailVisual
          accent={accent}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      );

    default:
      return null;
  }
}