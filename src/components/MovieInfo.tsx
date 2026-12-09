import { movies } from "../data/movies";
import { agelimit, runningtime } from "../utils/movie";
import type ShowStatus from "../types";

export default function MovieInfo() {
  const mainMovie = movies[0];

  return (
    <section>
      <div>
        {/* 영화제목 */}
        <h1>{mainMovie.title}</h1>

        {/* 런타임 */}
        <p>{runningtime(mainMovie)}</p>

        {/* 연령대 */}
        <span
          className={`bg-green-500 rounded-full px-3 py-1 text-sm font-semibold mr-1 text-white ${agelimit(mainMovie.rating)}`}
        >
          {agelimit(mainMovie.rating)}
        </span>
        {/* 방영상태 */}
        <span className="bg-amber-500 rounded-full px-3 py-1 text-sm font-semibold text-white">
          {mainMovie.status}
        </span>
      </div>
    </section>
  );
}
