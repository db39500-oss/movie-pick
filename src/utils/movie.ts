import type { Movie, Review, AgeRating } from "../types";

export function runningtime(e: Movie): string {
  return `${e.runtime}분`;
}

export function avg_rate(r: Review[]): number {
  if (r.length === 0) {
    return 0;
  }

  const plusrate = r.reduce((a, b) => a + b.rate, 0);
  const avgrate = plusrate / r.length;

  return avgrate;
}

export function agelimit(s: AgeRating): string {
  if (s === "청소년 관람불가") {
    return "청불";
  } else if (s === "15세") {
    return "15세";
  } else if (s === "12세") {
    return "12세";
  } else {
    return "ALL";
  }
}
