import type { Movie } from "../types";

export function runningtime(e: Movie): string {
  return `${e.runtime}분`;
}
