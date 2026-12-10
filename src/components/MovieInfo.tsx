import { movies } from "../data/movies";
import { agelimit, runningtime } from "../utils/movie";

// const poster = movies[0]

export default function MovieInfo() {
  const mainMovie = movies[0];

  return (
    <section>
      <div>
        {/* 영화제목 */}
        <h1 className="text-white">{mainMovie.title}</h1>

        {/* 런타임 */}
        <p className="text-amber-50">{runningtime(mainMovie)}</p>

        {/* 연령대 */}
        <span
          className={`bg-green-500 rounded-full px-3 py-1 text-sm font-semibold mr-1 text-white ${agelimit(mainMovie.rating)}`}
        >
          {agelimit(mainMovie.rating)}
        </span>
        {/* 방영상태 */}
        <span
          className={`${
            mainMovie.status === "상영중" ? "bg-amber-500" : "bg-red-900"
          } rounded-full px-3 py-1 text-sm font-semibold text-white`}
        >
          {mainMovie.status}
        </span>
        <img
          src={mainMovie.poster}
          className="mt p-4 w-50 object-cover /"
          alt="오리엔트 특급살인 포스터"
        ></img>
      </div>
    </section>
  );
}
