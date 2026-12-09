import { movies } from "../data/movies";
import { agelimit, runningtime } from "../utils/movie";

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
        <span className="bg-green-500 rounded-full p-1">
          {agelimit(mainMovie.rating)}
        </span>
      </div>
    </section>
  );
}
